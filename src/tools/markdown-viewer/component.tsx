"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import DOMPurify from "dompurify";
import type { ReactCodeMirrorRef } from "@uiw/react-codemirror";
import type { EditorView } from "@codemirror/view";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ResizableSplit } from "@/components/tool/ResizableSplit";
import { usePane } from "@/components/tool/paneContext";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { markdownToHtml } from "./logic";
import {
  insertCodeBlock,
  insertLink,
  toggleLinePrefix,
  wrapSelection,
} from "./mdCommands";
import { downloadBlob, EXPORTERS } from "./export";

interface Doc {
  id: string;
  name: string;
  content: string;
}

const STARTER = `# Untitled

Start writing **Markdown**. Use the toolbar above, manage several files on the
left, and export from the top-right.
`;

const newId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : String(Math.random());

const baseName = (name: string) => name.replace(/\.(md|markdown|txt)$/i, "");

// Small dropdown used for Copy / Export menus.
function Menu({
  label,
  disabled,
  children,
}: {
  label: string;
  disabled?: boolean;
  children: (close: () => void) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);
  return (
    <div className="relative" ref={ref}>
      <Button size="sm" variant="secondary" onClick={() => setOpen((v) => !v)} disabled={disabled}>
        {label} ▾
      </Button>
      {open && (
        <div className="absolute right-0 z-30 mt-1 w-52 overflow-hidden rounded-lg border border-border bg-surface-elevated py-1 shadow-lg">
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}

function MenuItem({
  onClick,
  disabled,
  children,
}: {
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex w-full items-center px-3 py-1.5 text-left text-sm text-foreground transition-colors hover:bg-surface-secondary disabled:opacity-40"
    >
      {children}
    </button>
  );
}

const TOOLBAR: { label: string; title: string; run: (v: EditorView) => void }[] = [
  { label: "B", title: "Bold", run: (v) => wrapSelection(v, "**") },
  { label: "I", title: "Italic", run: (v) => wrapSelection(v, "*") },
  { label: "S", title: "Strikethrough", run: (v) => wrapSelection(v, "~~") },
  { label: "‹›", title: "Inline code", run: (v) => wrapSelection(v, "`") },
  { label: "H1", title: "Heading 1", run: (v) => toggleLinePrefix(v, "# ") },
  { label: "H2", title: "Heading 2", run: (v) => toggleLinePrefix(v, "## ") },
  { label: "H3", title: "Heading 3", run: (v) => toggleLinePrefix(v, "### ") },
  { label: "•", title: "Bulleted list", run: (v) => toggleLinePrefix(v, "- ") },
  { label: "1.", title: "Numbered list", run: (v) => toggleLinePrefix(v, "1. ") },
  { label: "❝", title: "Quote", run: (v) => toggleLinePrefix(v, "> ") },
  { label: "{ }", title: "Code block", run: (v) => insertCodeBlock(v) },
  { label: "🔗", title: "Link", run: (v) => insertLink(v) },
];

function CollapseGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="m15 6-6 6 6 6" />
    </svg>
  );
}

/** Live preview pane. Consumes the pane context to expose its own collapse. */
function PreviewPanel({ html }: { html: string }) {
  const pane = usePane();
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex h-9 shrink-0 items-center gap-1 border-b border-border bg-surface-secondary px-3">
        {pane ? (
          <button
            type="button"
            onClick={pane.collapse}
            title="Collapse"
            aria-label="Collapse preview"
            className="-ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded text-foreground-subtle transition-colors hover:bg-surface hover:text-foreground"
          >
            <CollapseGlyph className="h-3.5 w-3.5" />
          </button>
        ) : null}
        <span className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
          Preview
        </span>
      </div>
      <div
        className="markdown-preview min-h-0 flex-1 overflow-auto px-4 py-3 text-sm leading-relaxed text-foreground"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

export default function MarkdownViewerTool({ initialInput }: ToolComponentProps) {
  const [docs, setDocs] = useState<Doc[]>([
    { id: newId(), name: "untitled.md", content: initialInput ?? STARTER },
  ]);
  const [activeId, setActiveId] = useState(docs[0].id);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [filesCollapsed, setFilesCollapsed] = useState(false);
  const cmRef = useRef<ReactCodeMirrorRef>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (initialInput !== undefined) {
      setDocs((prev) =>
        prev.map((d) => (d.id === activeId ? { ...d, content: initialInput } : d)),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialInput]);

  const active = docs.find((d) => d.id === activeId) ?? docs[0];
  const rawHtml = useMemo(() => markdownToHtml(active.content), [active.content]);
  const cleanHtml = useMemo(
    () => (mounted ? DOMPurify.sanitize(rawHtml) : ""),
    [rawHtml, mounted],
  );

  const updateContent = (content: string) =>
    setDocs((prev) => prev.map((d) => (d.id === activeId ? { ...d, content } : d)));

  const runCommand = (fn: (v: EditorView) => void) => {
    const view = cmRef.current?.view;
    if (view) fn(view);
  };

  const addDoc = (name: string, content: string) => {
    const doc = { id: newId(), name, content };
    setDocs((prev) => [...prev, doc]);
    setActiveId(doc.id);
  };

  const openFiles = async (files: FileList) => {
    for (const file of Array.from(files)) {
      const text = await file.text();
      addDoc(file.name, text);
    }
  };

  const deleteDoc = (id: string) => {
    setDocs((prev) => {
      const next = prev.filter((d) => d.id !== id);
      if (next.length === 0) {
        const fresh = { id: newId(), name: "untitled.md", content: STARTER };
        setActiveId(fresh.id);
        return [fresh];
      }
      if (id === activeId) setActiveId(next[0].id);
      return next;
    });
  };

  const rename = (id: string, name: string) =>
    setDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, name: name.trim() || d.name } : d)),
    );

  const copyRich = async () => {
    try {
      const item = new ClipboardItem({
        "text/html": new Blob([cleanHtml], { type: "text/html" }),
        "text/plain": new Blob([active.content], { type: "text/plain" }),
      });
      await navigator.clipboard.write([item]);
    } catch {
      await navigator.clipboard.writeText(active.content);
    }
  };

  return (
    <div className="flex flex-col gap-3 lg:flex-row">
      {/* File panel — its own collapse button folds it to a reopen strip. */}
      {filesCollapsed ? (
        <button
          type="button"
          onClick={() => setFilesCollapsed(false)}
          title="Show files"
          aria-label="Show files"
          className="group flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-surface-secondary px-3 py-2 text-foreground-muted transition-colors hover:text-foreground lg:h-auto lg:w-9 lg:flex-col lg:px-0 lg:py-3"
        >
          <CollapseGlyph className="h-4 w-4 rotate-180" />
          <span className="text-xs font-semibold uppercase tracking-wide lg:[writing-mode:vertical-rl] lg:rotate-180">
            Files
          </span>
        </button>
      ) : (
      <aside className="flex shrink-0 flex-col overflow-hidden rounded-lg border border-border bg-surface lg:w-48">
        <div className="flex h-9 shrink-0 items-center justify-between border-b border-border bg-surface-secondary px-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setFilesCollapsed(true)}
              title="Hide files"
              aria-label="Hide files"
              className="-ml-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded text-foreground-subtle transition-colors hover:bg-surface hover:text-foreground"
            >
              <CollapseGlyph className="h-3.5 w-3.5" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              Files
            </span>
          </div>
          <div className="flex items-center gap-0.5">
            <button
              onClick={() => addDoc(`untitled-${docs.length + 1}.md`, STARTER)}
              title="New file"
              className="flex h-6 w-6 items-center justify-center rounded text-foreground-muted hover:bg-surface hover:text-foreground"
            >
              ＋
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              title="Open a .md file"
              className="flex h-6 w-6 items-center justify-center rounded text-foreground-muted hover:bg-surface hover:text-foreground"
            >
              📂
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".md,.markdown,.txt,text/markdown,text/plain"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) openFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-auto py-1">
          {docs.map((d) => (
            <div
              key={d.id}
              className={cn(
                "group flex items-center gap-1 px-2 py-1 text-sm",
                d.id === activeId ? "bg-surface-secondary" : "hover:bg-surface-secondary",
              )}
            >
              {editingId === d.id ? (
                <input
                  autoFocus
                  defaultValue={d.name}
                  onBlur={(e) => {
                    rename(d.id, e.target.value);
                    setEditingId(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                    if (e.key === "Escape") setEditingId(null);
                  }}
                  className="min-w-0 flex-1 rounded border border-border bg-surface px-1 text-xs text-foreground outline-none"
                />
              ) : (
                <button
                  onClick={() => setActiveId(d.id)}
                  onDoubleClick={() => setEditingId(d.id)}
                  className="min-w-0 flex-1 truncate text-left text-foreground"
                  title={`${d.name} (double-click to rename)`}
                >
                  {d.name}
                </button>
              )}
              <button
                onClick={() => deleteDoc(d.id)}
                title="Delete"
                className="shrink-0 text-foreground-subtle opacity-0 transition-opacity hover:text-danger group-hover:opacity-100"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </aside>
      )}

      {/* Editor + preview */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-border bg-surface px-2 py-1.5">
          {TOOLBAR.map((t) => (
            <button
              key={t.title}
              title={t.title}
              onClick={() => runCommand(t.run)}
              className="flex h-7 min-w-7 items-center justify-center rounded px-1.5 font-mono text-xs text-foreground-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
            >
              {t.label}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-1">
            <Menu label="Copy">
              {(close) => (
                <>
                  <MenuItem onClick={() => { copyRich(); close(); }}>
                    Copy (formatted)
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      navigator.clipboard.writeText(cleanHtml);
                      close();
                    }}
                  >
                    Copy HTML
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      navigator.clipboard.writeText(active.content);
                      close();
                    }}
                  >
                    Copy Markdown
                  </MenuItem>
                </>
              )}
            </Menu>
            <Menu label="Export">
              {(close) => (
                <>
                  {EXPORTERS.map((ex) => (
                    <MenuItem
                      key={ex.format}
                      disabled={!ex.enabled}
                      onClick={() => {
                        const title = baseName(active.name);
                        const blob = ex.build({
                          md: active.content,
                          html: cleanHtml,
                          title,
                        });
                        downloadBlob(blob, `${title}.${ex.ext}`);
                        close();
                      }}
                    >
                      {ex.label}
                    </MenuItem>
                  ))}
                </>
              )}
            </Menu>
          </div>
        </div>

        <ResizableSplit
          className="min-h-0 flex-1"
          leftLabel={active.name}
          rightLabel="Preview"
          left={
            <ToolEditor
              label={active.name}
              value={active.content}
              onChange={updateContent}
              language="markdown"
              minRows={20}
              cmRef={cmRef}
            />
          }
          right={<PreviewPanel html={cleanHtml} />}
        />
      </div>
    </div>
  );
}

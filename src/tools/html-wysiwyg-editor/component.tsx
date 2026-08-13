"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SplitGrid } from "@/components/tool/SplitGrid";
import DOMPurify from "dompurify";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";

const INITIAL =
  "<h2>Too Much Tools</h2><p>Write <strong>rich text</strong> here and copy the <em>clean HTML</em>.</p><ul><li>Bulleted</li><li>Lists</li></ul>";

interface ToolItem {
  label: string;
  title: string;
  command: string;
  value?: string;
  /** Prompt the user for a value (e.g. a link URL). */
  prompt?: string;
}

// Static config — no refs captured here, so it's safe to build outside render.
const TOOLBAR: ToolItem[] = [
  { label: "B", title: "Bold", command: "bold" },
  { label: "I", title: "Italic", command: "italic" },
  { label: "U", title: "Underline", command: "underline" },
  { label: "H1", title: "Heading 1", command: "formatBlock", value: "H1" },
  { label: "H2", title: "Heading 2", command: "formatBlock", value: "H2" },
  { label: "P", title: "Paragraph", command: "formatBlock", value: "P" },
  { label: "• List", title: "Bulleted list", command: "insertUnorderedList" },
  { label: "1. List", title: "Numbered list", command: "insertOrderedList" },
  { label: "Link", title: "Insert link", command: "createLink", prompt: "Link URL:" },
  { label: "Clear", title: "Remove formatting", command: "removeFormat" },
];

export default function HtmlWysiwygEditorTool(_: ToolComponentProps) {
  void _;
  const editorRef = useRef<HTMLDivElement>(null);
  const [html, setHtml] = useState("");
  const definition = getDefinition("html-wysiwyg-editor")!;

  const sync = useCallback(() => {
    const el = editorRef.current;
    if (el) setHtml(DOMPurify.sanitize(el.innerHTML));
  }, []);

  useEffect(() => {
    const el = editorRef.current;
    if (el) {
      el.innerHTML = INITIAL;
      sync();
    }
  }, [sync]);

  const run = useCallback(
    (item: ToolItem) => {
      let value = item.value;
      if (item.prompt) {
        const entered = window.prompt(item.prompt);
        if (!entered) return;
        value = entered;
      }
      editorRef.current?.focus();
      document.execCommand(item.command, false, value);
      sync();
    },
    [sync],
  );

  return (
    <SplitGrid leftLabel="Editor" rightLabel="HTML">
      <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex flex-wrap items-center gap-1 border-b border-border bg-surface-secondary px-2 py-1.5">
          {TOOLBAR.map((item) => (
            <button
              key={item.title}
              type="button"
              title={item.title}
              onMouseDown={(e) => {
                e.preventDefault(); // keep the selection
                run(item);
              }}
              className="h-7 rounded px-2 text-xs font-medium text-foreground-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div
          ref={editorRef}
          contentEditable
          onInput={sync}
          suppressContentEditableWarning
          className="markdown-preview min-h-[320px] flex-1 overflow-auto px-4 py-3 text-sm text-foreground focus:outline-none"
        />
      </div>

      <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex h-9 shrink-0 items-center justify-between border-b border-border bg-surface-secondary px-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            HTML
          </span>
          <div className="flex items-center gap-1">
            <CopyButton size="sm" variant="ghost" value={html} />
            <SendToMenu source={definition} value={html} />
          </div>
        </div>
        <pre className="min-h-[320px] flex-1 overflow-auto whitespace-pre-wrap break-all px-4 py-3 font-mono text-xs text-foreground">
          {html}
        </pre>
      </div>
    </SplitGrid>
  );
}

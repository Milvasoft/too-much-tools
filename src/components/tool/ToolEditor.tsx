"use client";

import { useMemo } from "react";
import CodeMirror, { type ReactCodeMirrorRef } from "@uiw/react-codemirror";
import { EditorView } from "@codemirror/view";
import { usePreference } from "@/lib/preferences/hooks";
import { cn } from "@/components/ui/cn";
import { editorTheme } from "./editor/cmTheme";
import { languageExtension, type EditorLanguage } from "./editor/cmLanguages";

export interface ToolEditorProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  /** Toolbar rendered on the right of the panel header. */
  actions?: React.ReactNode;
  /** Show a left gutter with line numbers (good for code/data). */
  lineNumbers?: boolean;
  /** Status text shown under the editor (e.g. errors, counts). */
  footer?: React.ReactNode;
  minRows?: number;
  className?: string;
  monospace?: boolean;
  /** Syntax highlighting language. Defaults to plain text. */
  language?: EditorLanguage;
  /** Access the underlying CodeMirror instance (for toolbars/commands). */
  cmRef?: React.Ref<ReactCodeMirrorRef>;
}

/**
 * The shared editor surface for every tool — a CodeMirror 6 instance with
 * theme-adaptive syntax highlighting, line numbers, code folding and in-editor
 * search (Ctrl/⌘F). It keeps a stable, tool-agnostic API (label, value,
 * onChange, actions, footer…) so tools don't touch CodeMirror directly, and it
 * never persists its value.
 *
 * Rendered client-only (tool components are loaded with `ssr: false`), so there
 * is no SSR/hydration concern.
 */
export function ToolEditor({
  label,
  value,
  onChange,
  placeholder,
  readOnly = false,
  actions,
  lineNumbers = false,
  footer,
  minRows = 12,
  className,
  language,
  cmRef,
}: ToolEditorProps) {
  const [fontSize] = usePreference("editorFontSize");

  const extensions = useMemo(
    () => [...languageExtension(language), EditorView.lineWrapping],
    [language],
  );

  const minHeight = `${Math.round(minRows * (fontSize * 1.6 + 0.5))}px`;

  return (
    <div
      className={cn(
        "flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-surface",
        className,
      )}
    >
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-border bg-surface-secondary px-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
          {label}
        </span>
        {actions ? <div className="flex items-center gap-1">{actions}</div> : null}
      </div>

      <div className="min-h-0 flex-1 overflow-auto" style={{ fontSize }}>
        <CodeMirror
          ref={cmRef}
          value={value}
          onChange={onChange}
          readOnly={readOnly}
          editable={!readOnly}
          placeholder={placeholder}
          theme={editorTheme}
          extensions={extensions}
          basicSetup={{
            lineNumbers,
            foldGutter: lineNumbers,
            highlightActiveLine: !readOnly,
            highlightActiveLineGutter: !readOnly,
            autocompletion: false,
            searchKeymap: true,
          }}
          style={{ minHeight }}
          aria-label={label}
        />
      </div>

      {footer ? (
        <div className="shrink-0 border-t border-border bg-surface-secondary px-3 py-1.5 text-xs text-foreground-muted">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

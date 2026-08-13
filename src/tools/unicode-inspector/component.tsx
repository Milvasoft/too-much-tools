"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { inspect } from "./logic";

export default function UnicodeInspectorTool({ initialInput }: ToolComponentProps) {
  const [text, setText] = useState(initialInput ?? "Aé😀");
  useEffect(() => {
    if (initialInput !== undefined) setText(initialInput);
  }, [initialInput]);
  const chars = useMemo(() => inspect(text), [text]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.4fr]">
      <ToolEditor label="Text" value={text} onChange={setText} minRows={8} />

      <div className="self-start overflow-hidden rounded-lg border border-border bg-surface">
        <div className="grid grid-cols-[2rem_1fr_1fr_1.4fr_1fr] gap-2 border-b border-border bg-surface-secondary px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-foreground-muted">
          <span>Ch</span>
          <span>Code</span>
          <span>Dec</span>
          <span>UTF-8</span>
          <span>Entity</span>
        </div>
        <div className="max-h-[60vh] overflow-auto">
          {chars.length === 0 ? (
            <div className="px-3 py-3 text-sm text-foreground-subtle">
              Type some text to inspect.
            </div>
          ) : (
            chars.map((c, i) => (
              <div
                key={i}
                className="grid grid-cols-[2rem_1fr_1fr_1.4fr_1fr] gap-2 border-b border-border/50 px-3 py-1 font-mono text-xs last:border-0"
              >
                <span className="text-foreground">
                  {/\s/.test(c.char) ? "␣" : c.char}
                </span>
                <span className="text-[var(--syntax-key)]">{c.hex}</span>
                <span className="text-foreground-muted">{c.decimal}</span>
                <span className="text-foreground-muted">{c.utf8}</span>
                <span className="text-foreground-muted">{c.htmlEntity}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

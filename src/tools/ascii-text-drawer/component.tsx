"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { FONTS, renderAscii } from "./logic";

export default function AsciiTextDrawerTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "Too Much");
  const [font, setFont] = useState("Standard");
  const [width, setWidth] = useState(80);

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input) return { output: "", error: null as string | null };
    try {
      return { output: renderAscii(input, font, width), error: null };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Render failed." };
    }
  }, [input, font, width]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <label className="flex flex-1 flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Your text</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Font</span>
          <select
            value={font}
            onChange={(e) => setFont(e.target.value)}
            className="h-10 w-40 rounded-lg border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            {FONTS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Width</span>
          <input
            type="number"
            min={20}
            max={300}
            value={width}
            onChange={(e) =>
              setWidth(Math.max(20, Math.min(300, Number(e.target.value) || 80)))
            }
            className="h-10 w-24 rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
      </div>

      {error ? (
        <p className="text-sm text-danger">{error}</p>
      ) : (
        <div className="relative overflow-hidden rounded-lg border border-border bg-surface">
          <div className="absolute right-2 top-2 z-10">
            <CopyButton size="sm" variant="secondary" value={output} />
          </div>
          <pre className="overflow-auto px-4 py-3 font-mono text-xs leading-tight text-foreground">
            {output || " "}
          </pre>
        </div>
      )}
    </div>
  );
}

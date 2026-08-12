"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { convertColor } from "./logic";

export default function ColorConverterTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "#1f6feb");

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { forms, error } = useMemo(() => {
    if (!input.trim()) return { forms: null, error: null as string | null };
    try {
      return { forms: convertColor(input), error: null };
    } catch (e) {
      return { forms: null, error: e instanceof Error ? e.message : "Invalid color." };
    }
  }, [input]);

  const rows: [string, string][] = forms
    ? [
        ["HEX", forms.hex],
        ["RGB", forms.rgb],
        ["HSL", forms.hsl],
      ]
    : [];

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={forms ? forms.hex.slice(0, 7) : "#000000"}
          onChange={(e) => setInput(e.target.value)}
          className="h-11 w-14 shrink-0 cursor-pointer rounded-md border border-border bg-surface"
          aria-label="Color picker"
        />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          placeholder="#1f6feb, rgb(31,111,235), hsl(215,83%,52%)"
          className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </div>

      {error ? (
        <p className="text-sm text-danger">{error}</p>
      ) : forms ? (
        <div className="flex items-stretch gap-4">
          <div
            className="w-24 shrink-0 rounded-lg border border-border"
            style={{ backgroundColor: forms.hex }}
            aria-label="Color preview"
          />
          <div className="flex-1 overflow-hidden rounded-lg border border-border bg-surface">
            {rows.map(([label, value]) => (
              <div
                key={label}
                className="group flex items-center gap-3 border-b border-border/60 px-3 py-2.5 last:border-0"
              >
                <span className="w-12 shrink-0 text-xs text-foreground-subtle">
                  {label}
                </span>
                <span className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
                  {value}
                </span>
                <CopyButton
                  size="sm"
                  variant="ghost"
                  value={value}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

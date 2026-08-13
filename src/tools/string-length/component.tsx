"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { computeTextStats } from "./logic";

const EXAMPLE = "The quick brown fox jumps over the lazy dog.\nSecond line, with émojis 😀.";

const FIELDS: { key: keyof ReturnType<typeof computeTextStats>; label: string }[] = [
  { key: "characters", label: "Characters" },
  { key: "charactersNoSpaces", label: "No spaces" },
  { key: "words", label: "Words" },
  { key: "lines", label: "Lines" },
  { key: "sentences", label: "Sentences" },
  { key: "bytes", label: "UTF-8 bytes" },
  { key: "utf16", label: "UTF-16 units" },
];

export default function StringLengthTool({ initialInput }: ToolComponentProps) {
  const [text, setText] = useState(initialInput ?? "");

  // Send-To seeds `initialInput` after mount, so sync it in (like every tool).
  useEffect(() => {
    if (initialInput !== undefined) setText(initialInput);
  }, [initialInput]);

  const stats = useMemo(() => computeTextStats(text), [text]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_280px]">
      <ToolEditor
        label="Text"
        value={text}
        onChange={setText}
        placeholder="Type or paste text…"
        minRows={16}
        actions={
          <>
            <Button size="sm" variant="ghost" onClick={() => setText(EXAMPLE)}>
              Example
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setText("")}>
              Clear
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-2 self-start lg:grid-cols-1">
        {FIELDS.map((f) => (
          <div
            key={f.key}
            className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2"
          >
            <span className="text-xs text-foreground-muted">{f.label}</span>
            <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
              {stats[f.key].toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

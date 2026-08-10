"use client";

import { useCallback, useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { generateLorem, type LoremUnit } from "./logic";

export default function LoremIpsumTool(_props: ToolComponentProps) {
  const [count, setCount] = useState(3);
  const [unit, setUnit] = useState<LoremUnit>("paragraphs");
  const [startWithLorem, setStartWithLorem] = useState(true);
  const [output, setOutput] = useState("");
  const definition = getDefinition("lorem-ipsum")!;

  const regenerate = useCallback(() => {
    setOutput(generateLorem(count, unit, startWithLorem));
  }, [count, unit, startWithLorem]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr]">
      <div className="flex flex-col gap-4 self-start">
        <label className="flex items-center justify-between text-xs text-foreground-muted">
          Count
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => setCount(Math.max(1, Number(e.target.value) || 1))}
            className="h-8 w-24 rounded-md border border-border bg-surface px-2 text-right text-sm outline-none"
          />
        </label>
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["words", "sentences", "paragraphs"] as LoremUnit[]).map((u) => (
            <button
              key={u}
              onClick={() => setUnit(u)}
              className={`h-8 flex-1 px-2 text-xs font-medium capitalize transition-colors ${
                unit === u
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {u}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs text-foreground-muted">
          <input
            type="checkbox"
            checked={startWithLorem}
            onChange={(e) => setStartWithLorem(e.target.checked)}
          />
          Start with “Lorem ipsum”
        </label>
        <Button variant="primary" onClick={regenerate}>
          Generate
        </Button>
      </div>

      <ToolEditor
        label="Output"
        value={output}
        readOnly
        minRows={16}
        actions={
          <>
            <CopyButton size="sm" variant="ghost" value={output} />
            <SendToMenu source={definition} value={output} />
          </>
        }
      />
    </div>
  );
}

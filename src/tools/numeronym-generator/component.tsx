"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { numeronymText } from "./logic";

export default function NumeronymGeneratorTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "internationalization");
  const definition = getDefinition("numeronym-generator")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const output = useMemo(() => numeronymText(input), [input]);

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">Text</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </label>

      <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-3">
        <span className="min-w-0 flex-1 break-all font-mono text-lg text-foreground">
          {output || <span className="text-foreground-subtle">—</span>}
        </span>
        <CopyButton size="sm" variant="ghost" value={output} />
        <SendToMenu source={definition} value={output} />
      </div>
    </div>
  );
}

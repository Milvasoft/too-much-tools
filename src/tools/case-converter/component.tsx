"use client";

import { useEffect, useMemo, useState } from "react";
import { SplitGrid } from "@/components/tool/SplitGrid";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { CASE_MODES, convertCase } from "./logic";

export default function CaseConverterTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "helloWorld example_text");
  const definition = getDefinition("case-converter")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const results = useMemo(
    () => CASE_MODES.map((m) => ({ ...m, value: convertCase(input, m.mode) })),
    [input],
  );

  return (
    <SplitGrid leftLabel="Text" rightLabel="Result">
      <ToolEditor
        label="Text"
        value={input}
        onChange={setInput}
        minRows={8}
        actions={
          <Button size="sm" variant="ghost" onClick={() => setInput("")}>
            Clear
          </Button>
        }
      />

      <div className="self-start overflow-hidden rounded-lg border border-border bg-surface">
        {results.map((r) => (
          <div
            key={r.mode}
            className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
          >
            <span className="w-32 shrink-0 text-xs text-foreground-subtle">
              {r.label}
            </span>
            <span className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
              {r.value || "—"}
            </span>
            <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <CopyButton size="sm" variant="ghost" value={r.value} />
              <SendToMenu source={definition} value={r.value} />
            </div>
          </div>
        ))}
      </div>
    </SplitGrid>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { decodeSafelink } from "./logic";

export default function SafelinkDecoderTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "");
  const definition = getDefinition("safelink-decoder")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      return { output: decodeSafelink(input), error: null };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Could not decode." };
    }
  }, [input]);

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">Wrapped link</span>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          rows={3}
          placeholder="https://…safelinks.protection.outlook.com/?url=…"
          className="w-full resize-y rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </label>

      {error ? (
        <p className="text-sm text-danger">{error}</p>
      ) : output ? (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-3">
          <span className="w-24 shrink-0 text-xs text-foreground-subtle">Destination</span>
          <span className="min-w-0 flex-1 break-all font-mono text-sm text-foreground">
            {output}
          </span>
          <CopyButton size="sm" variant="ghost" value={output} />
          <SendToMenu source={definition} value={output} />
        </div>
      ) : null}

      <p className="text-xs text-foreground-subtle">
        Decoding only reveals where a link points — always judge whether the
        destination is trustworthy before opening it.
      </p>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { parseUserAgent } from "./logic";

export default function UserAgentParserTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "");

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const fields = useMemo(
    () => (input.trim() ? parseUserAgent(input) : []),
    [input],
  );

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex flex-col gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          rows={3}
          placeholder="Paste a User-Agent string…"
          className="w-full resize-y rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />
        <div>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setInput(navigator.userAgent)}
          >
            Use my browser&apos;s
          </Button>
        </div>
      </div>

      {fields.length > 0 && (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {fields.map((f) => (
            <div
              key={f.label}
              className="group flex items-center gap-3 border-b border-border/60 px-3 py-2.5 last:border-0"
            >
              <span className="w-36 shrink-0 text-xs text-foreground-subtle">
                {f.label}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                {f.value}
              </span>
              <CopyButton
                size="sm"
                variant="ghost"
                value={f.value}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

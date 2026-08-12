"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { normalizeEmail } from "./logic";

export default function EmailNormalizerTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "John.Doe+newsletter@gmail.com");

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { result, error } = useMemo(() => {
    if (!input.trim()) return { result: null, error: null as string | null };
    try {
      return { result: normalizeEmail(input), error: null };
    } catch (e) {
      return { result: null, error: e instanceof Error ? e.message : "Invalid email." };
    }
  }, [input]);

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">Email address</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </label>

      {error ? (
        <p className="text-sm text-danger">{error}</p>
      ) : result ? (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-3">
          <span className="w-24 shrink-0 text-xs text-foreground-subtle">Normalized</span>
          <span className="min-w-0 flex-1 break-all font-mono text-base text-foreground">
            {result.normalized}
          </span>
          <CopyButton size="sm" variant="ghost" value={result.normalized} />
        </div>
      ) : null}

      <p className="text-xs text-foreground-subtle">
        Gmail ignores dots and anything after <code>+</code>; other providers
        usually only ignore the <code>+</code> tag. Use this to detect duplicate
        signups, not to validate deliverability.
      </p>
    </div>
  );
}

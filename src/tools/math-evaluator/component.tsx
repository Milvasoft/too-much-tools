"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { evaluateExpression } from "./logic";

const EXAMPLES = [
  "sqrt(16) + 2 ^ 3",
  "sin(pi / 2)",
  "max(3, 7, 2) * 10",
  "log(1000)",
  "(1 + 5) / 2 % 2",
];

export default function MathEvaluatorTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "sqrt(16) + 2 ^ 3");

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { result, error } = useMemo(() => {
    if (!input.trim()) return { result: "", error: null as string | null };
    try {
      return { result: String(evaluateExpression(input)), error: null };
    } catch (e) {
      return { result: "", error: e instanceof Error ? e.message : "Invalid expression." };
    }
  }, [input]);

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">Expression</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          className="h-12 w-full rounded-lg border border-border bg-surface px-3 font-mono text-lg text-foreground focus:border-accent focus:outline-none"
        />
      </label>

      <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3">
        <span className="text-sm text-foreground-subtle">=</span>
        {error ? (
          <span className="text-sm text-danger">{error}</span>
        ) : (
          <>
            <span className="min-w-0 flex-1 break-all font-mono text-2xl font-semibold text-foreground">
              {result || "—"}
            </span>
            <CopyButton size="sm" variant="ghost" value={result} />
          </>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            onClick={() => setInput(ex)}
            className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground-muted transition-colors hover:border-accent hover:text-foreground"
          >
            {ex}
          </button>
        ))}
      </div>

      <p className="text-xs text-foreground-subtle">
        Functions: sqrt, cbrt, abs, round, floor, ceil, sin, cos, tan, asin,
        acos, atan, ln, log, log2, exp, min, max, pow, hypot, root. Constants:
        pi, e, tau, phi.
      </p>
    </div>
  );
}

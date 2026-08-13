"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { analyzePassword } from "./logic";

const BAR_COLORS = [
  "bg-danger",
  "bg-danger",
  "bg-warning",
  "bg-success",
  "bg-success",
];

export default function PasswordStrengthAnalyserTool({ initialInput }: ToolComponentProps) {
  const [pw, setPw] = useState(initialInput ?? "");
  useEffect(() => {
    if (initialInput !== undefined) setPw(initialInput);
  }, [initialInput]);
  const [reveal, setReveal] = useState(false);

  const result = useMemo(() => analyzePassword(pw), [pw]);

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">Password</span>
        <div className="flex gap-2">
          <input
            type={reveal ? "text" : "password"}
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            placeholder="Type or paste a password…"
            className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            className="h-10 shrink-0 rounded-lg border border-border px-3 text-xs text-foreground-muted transition-colors hover:bg-surface-secondary"
          >
            {reveal ? "Hide" : "Show"}
          </button>
        </div>
      </label>

      {/* Strength meter */}
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full ${
              pw && i <= result.score ? BAR_COLORS[result.score] : "bg-border"
            }`}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
        <span className="text-lg font-semibold text-foreground">{result.label}</span>
        <span className="text-sm text-foreground-muted">
          {result.entropyBits} bits of entropy
        </span>
        <span className="text-sm text-foreground-muted">
          Crack time: <span className="text-foreground">{result.crackTimeText}</span>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        <Stat label="Length" value={String(result.length)} />
        <Stat label="Charset pool" value={String(result.poolSize)} />
        <Stat label="Entropy" value={`${result.entropyBits} bits`} />
        <Stat label="Score" value={`${result.score} / 4`} />
      </div>

      {result.warnings.length > 0 && (
        <ul className="space-y-1 rounded-lg border border-border bg-surface-secondary p-3 text-sm text-foreground-muted">
          {result.warnings.map((w) => (
            <li key={w}>• {w}</li>
          ))}
        </ul>
      )}

      <p className="text-xs text-foreground-subtle">
        Entropy assumes random characters; a memorable phrase with dictionary
        words is weaker than its raw entropy suggests. Nothing is sent anywhere.
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2">
      <div className="text-xs text-foreground-subtle">{label}</div>
      <div className="font-mono text-foreground">{value}</div>
    </div>
  );
}

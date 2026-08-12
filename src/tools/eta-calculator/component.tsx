"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { TIME_UNITS, computeEta, formatDuration } from "./logic";

export default function EtaCalculatorTool(_: ToolComponentProps) {
  void _;
  const [total, setTotal] = useState("500");
  const [amount, setAmount] = useState("5");
  const [span, setSpan] = useState("3");
  const [unit, setUnit] = useState("minute");
  const [nowMs, setNowMs] = useState<number | null>(null);

  // Keep "now" in state (updated each second) so the render stays pure.
  useEffect(() => {
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const result = useMemo(() => {
    const unitSeconds = TIME_UNITS.find((u) => u.id === unit)?.seconds ?? 60;
    try {
      const { durationSeconds } = computeEta(
        Number(total),
        Number(amount),
        Number(span),
        unitSeconds,
        0,
      );
      return {
        duration: formatDuration(durationSeconds),
        end: nowMs !== null ? new Date(nowMs + durationSeconds * 1000) : null,
        error: null as string | null,
      };
    } catch (e) {
      return { duration: "", end: null, error: e instanceof Error ? e.message : "—" };
    }
  }, [total, amount, span, unit, nowMs]);

  const cls =
    "h-10 rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none";

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">
          Amount of items to process
        </span>
        <input
          type="number"
          value={total}
          onChange={(e) => setTotal(e.target.value)}
          className={`${cls} w-40`}
        />
      </label>

      <div className="flex flex-wrap items-end gap-2">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Processed</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={`${cls} w-28`}
          />
        </label>
        <span className="pb-2.5 text-sm text-foreground-muted">in every</span>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Span</span>
          <input
            type="number"
            value={span}
            onChange={(e) => setSpan(e.target.value)}
            className={`${cls} w-24`}
          />
        </label>
        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          className={`${cls} w-32`}
        >
          {TIME_UNITS.map((u) => (
            <option key={u.id} value={u.id}>
              {u.label}
            </option>
          ))}
        </select>
      </div>

      {result.error ? (
        <p className="text-sm text-danger">{result.error}</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface p-4">
            <div className="text-xs uppercase tracking-wide text-foreground-subtle">
              Total duration
            </div>
            <div className="mt-1 text-2xl font-semibold text-foreground">
              {result.duration}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-surface p-4">
            <div className="text-xs uppercase tracking-wide text-foreground-subtle">
              It will finish
            </div>
            <div className="mt-1 text-2xl font-semibold text-foreground">
              {result.end?.toLocaleString()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

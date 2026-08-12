"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { TEMP_UNITS, convertAllTemps, type TempUnit } from "./logic";

export default function TemperatureConverterTool(_: ToolComponentProps) {
  void _;
  const [value, setValue] = useState("100");
  const [from, setFrom] = useState<TempUnit>("c");

  const num = Number(value);
  const valid = value.trim() !== "" && Number.isFinite(num);
  const rows = useMemo(
    () => (valid ? convertAllTemps(num, from) : []),
    [num, from, valid],
  );

  return (
    <div className="max-w-xl space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Value</span>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="h-10 w-40 rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">From</span>
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value as TempUnit)}
            className="h-10 w-44 rounded-lg border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            {TEMP_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label} ({u.symbol})
              </option>
            ))}
          </select>
        </label>
      </div>

      {!valid ? (
        <p className="text-sm text-danger">Enter a number.</p>
      ) : (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {rows.map((r) => (
            <div
              key={r.unit}
              className={`group flex items-center gap-3 border-b border-border/60 px-3 py-2.5 last:border-0 ${
                r.unit === from ? "bg-accent/10" : ""
              }`}
            >
              <span className="w-28 shrink-0 text-xs text-foreground-subtle">
                {r.label}
              </span>
              <span className="min-w-0 flex-1 font-mono text-sm text-foreground">
                {r.value} {r.symbol}
              </span>
              <CopyButton
                size="sm"
                variant="ghost"
                value={String(r.value)}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

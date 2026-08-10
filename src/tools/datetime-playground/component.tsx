"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import {
  applyOffset,
  dayOfYear,
  daysInMonth,
  diff,
  isLeapYear,
  isoWeek,
  quarter,
  type Offset,
} from "./logic";

const ZERO: Offset = { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };

function toLocalInput(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function DateTimePlaygroundTool(_props: ToolComponentProps) {
  const [base, setBase] = useState(() => toLocalInput(new Date()));
  const [offset, setOffset] = useState<Offset>(ZERO);
  const [other, setOther] = useState(() => toLocalInput(new Date()));

  const baseDate = useMemo(() => new Date(base), [base]);
  const result = useMemo(
    () => (isNaN(baseDate.getTime()) ? null : applyOffset(baseDate, offset)),
    [baseDate, offset],
  );
  const otherDate = useMemo(() => new Date(other), [other]);
  const d = useMemo(
    () =>
      result && !isNaN(otherDate.getTime()) ? diff(result, otherDate) : null,
    [result, otherDate],
  );

  const setOff = (k: keyof Offset, v: number) =>
    setOffset((o) => ({ ...o, [k]: v }));

  const info: [string, string][] = result
    ? [
        ["ISO 8601", result.toISOString()],
        ["Local", result.toString()],
        ["Unix (s)", String(Math.floor(result.getTime() / 1000))],
        ["Day of week", result.toLocaleDateString(undefined, { weekday: "long" })],
        ["Day of year", String(dayOfYear(result))],
        ["ISO week", String(isoWeek(result))],
        ["Quarter", `Q${quarter(result)}`],
        ["Days in month", String(daysInMonth(result.getFullYear(), result.getMonth()))],
        ["Leap year", isLeapYear(result.getFullYear()) ? "Yes" : "No"],
      ]
    : [];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_1fr]">
      <div className="flex flex-col gap-4 self-start">
        <label className="text-xs text-foreground-muted">
          Base date
          <input
            type="datetime-local"
            value={base}
            onChange={(e) => setBase(e.target.value)}
            className="mt-1 h-9 w-full rounded-md border border-border bg-surface px-2 text-sm text-foreground outline-none focus:border-accent"
          />
        </label>

        <div>
          <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-foreground-subtle">
            Add / subtract
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(
              ["years", "months", "days", "hours", "minutes", "seconds"] as (keyof Offset)[]
            ).map((k) => (
              <label key={k} className="text-[11px] text-foreground-muted">
                {k}
                <input
                  type="number"
                  value={offset[k]}
                  onChange={(e) => setOff(k, Number(e.target.value) || 0)}
                  className="mt-0.5 h-8 w-full rounded-md border border-border bg-surface px-2 text-sm outline-none"
                />
              </label>
            ))}
          </div>
        </div>

        <label className="text-xs text-foreground-muted">
          Compare with
          <input
            type="datetime-local"
            value={other}
            onChange={(e) => setOther(e.target.value)}
            className="mt-1 h-9 w-full rounded-md border border-border bg-surface px-2 text-sm text-foreground outline-none focus:border-accent"
          />
        </label>
      </div>

      <div className="flex flex-col gap-4 self-start">
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="border-b border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            Result{" "}
            {offset !== ZERO ? "(base + offset)" : ""}
          </div>
          {info.length ? (
            info.map(([k, v]) => (
              <div key={k} className="flex items-center gap-3 border-b border-border/50 px-3 py-1.5 text-sm last:border-0">
                <span className="w-32 shrink-0 text-xs text-foreground-subtle">{k}</span>
                <span className="min-w-0 flex-1 truncate font-mono text-foreground">{v}</span>
              </div>
            ))
          ) : (
            <div className="px-3 py-3 text-sm text-danger">Invalid base date.</div>
          )}
        </div>

        {d && (
          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="border-b border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              Difference (compare − result)
            </div>
            {(
              [
                ["Days", d.days],
                ["Hours", d.hours],
                ["Minutes", d.minutes],
                ["Seconds", d.seconds],
              ] as [string, number][]
            ).map(([k, v]) => (
              <div key={k} className="flex items-center gap-3 border-b border-border/50 px-3 py-1.5 text-sm last:border-0">
                <span className="w-32 shrink-0 text-xs text-foreground-subtle">{k}</span>
                <span className="font-mono text-foreground">
                  {v.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

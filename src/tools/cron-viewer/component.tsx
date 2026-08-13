"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { usePreference } from "@/lib/preferences/hooks";
import { CopyButton } from "@/components/ui/CopyButton";
import { cronToHangfire, cronToQuartz, describeCron } from "./logic";

const PRESETS: { label: string; expr: string }[] = [
  { label: "Every 5 minutes", expr: "*/5 * * * *" },
  { label: "Hourly", expr: "0 * * * *" },
  { label: "Daily at 09:00", expr: "0 9 * * *" },
  { label: "Weekdays 08:30", expr: "30 8 * * 1-5" },
  { label: "First of month", expr: "0 0 1 * *" },
];

function fmt(d: Date): string {
  return d.toLocaleString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function CronViewerTool({ initialInput }: ToolComponentProps) {
  const [expr, setExpr] = useState(initialInput ?? "*/5 * * * *");
  useEffect(() => {
    if (initialInput !== undefined) setExpr(initialInput);
  }, [initialInput]);
  const [dialect, setDialect] = usePreference("cronDialect");

  // Tick so "next executions" stay relative to the current time.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const result = useMemo(() => describeCron(expr, new Date(now)), [expr, now]);

  const conversions = useMemo(() => {
    if (result.error || !result.description) return null;
    try {
      return { quartz: cronToQuartz(expr), hangfire: cronToHangfire(expr) };
    } catch {
      return null;
    }
  }, [expr, result]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <input
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            spellCheck={false}
            placeholder="*/5 * * * *"
            aria-label="Cron expression"
            className="h-11 flex-1 rounded-lg border border-border bg-surface px-3 font-mono text-base text-foreground outline-none focus:border-accent"
          />
          <select
            value={dialect}
            onChange={(e) => setDialect(e.target.value as "unix" | "quartz")}
            className="h-11 rounded-lg border border-border bg-surface px-2 text-sm outline-none"
            aria-label="Cron dialect"
          >
            <option value="unix">Unix</option>
            <option value="quartz">Quartz</option>
          </select>
        </div>

        <div className="rounded-lg border border-border bg-surface p-4">
          {result.description ? (
            <p className="text-lg font-medium text-foreground">
              {result.description}
            </p>
          ) : result.error ? (
            <p className="text-sm text-danger">{result.error}</p>
          ) : (
            <p className="text-sm text-foreground-subtle">
              Enter a cron expression to see its schedule.
            </p>
          )}
          <p className="mt-2 text-xs text-foreground-subtle">
            {result.fieldCount > 0 ? `${result.fieldCount} fields · ` : ""}
            {dialect === "quartz"
              ? "Quartz: leading seconds field, ? in day-of-month or day-of-week."
              : "Unix: minute, hour, day-of-month, month, day-of-week."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.expr}
              onClick={() => setExpr(p.expr)}
              className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs text-foreground-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
            >
              {p.label}
            </button>
          ))}
        </div>

        {conversions && (
          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="border-b border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              Convert
            </div>
            {(
              [
                ["Quartz", conversions.quartz],
                ["Hangfire", conversions.hangfire],
              ] as const
            ).map(([label, conv]) => (
              <div key={label} className="border-b border-border/60 px-3 py-2 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="w-16 shrink-0 text-xs text-foreground-subtle">
                    {label}
                  </span>
                  <code className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
                    {conv.value}
                  </code>
                  <CopyButton size="sm" variant="ghost" value={conv.value} />
                </div>
                {conv.note && (
                  <p className="mt-1 pl-[4.75rem] text-[11px] text-foreground-subtle">
                    {conv.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="self-start rounded-lg border border-border bg-surface">
        <div className="border-b border-border bg-surface-secondary px-3 py-2 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
          Next executions
        </div>
        {result.nextRuns.length > 0 ? (
          <ol className="divide-y divide-border">
            {result.nextRuns.map((d, i) => (
              <li
                key={i}
                className="flex items-center gap-3 px-3 py-2 font-mono text-xs text-foreground"
              >
                <span className="text-foreground-subtle">{i + 1}</span>
                {fmt(d)}
              </li>
            ))}
          </ol>
        ) : (
          <div className="px-3 py-3 text-xs text-foreground-subtle">
            Upcoming runs are unavailable for this expression
            {dialect === "quartz" ? " in Quartz dialect." : "."}
          </div>
        )}
      </div>
    </div>
  );
}

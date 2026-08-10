"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { Button } from "@/components/ui/Button";
import { COMMON_TIMEZONES, formatInZone, parseInput, toInfo } from "./logic";

export default function TimestampTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "");
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  // Tick so "current time" and relative values stay fresh.
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const date = useMemo(() => parseInput(input), [input]);
  const info = useMemo(
    () => (date ? toInfo(date, new Date(now)) : null),
    [date, now],
  );

  const localString = date
    ? date.toLocaleString(undefined, {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "";

  const rows: { label: string; value: string }[] = info
    ? [
        { label: "Unix (seconds)", value: String(info.unixSeconds) },
        { label: "Unix (milliseconds)", value: String(info.unixMillis) },
        { label: "ISO 8601", value: info.iso },
        { label: "UTC", value: info.utc },
        { label: "Local", value: localString },
        { label: "Relative", value: info.relative },
      ]
    : [];

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-3 flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          placeholder="Unix timestamp or date string…"
          aria-label="Timestamp or date"
          className="h-11 flex-1 rounded-lg border border-border bg-surface px-3 font-mono text-base text-foreground outline-none focus:border-accent"
        />
        <Button
          variant="secondary"
          onClick={() => setInput(String(Math.floor(Date.now() / 1000)))}
        >
          Now
        </Button>
      </div>

      {input && !info && (
        <p className="text-sm text-danger">Could not interpret that as a time.</p>
      )}

      {info && (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {rows.map((r) => (
            <div
              key={r.label}
              className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
            >
              <span className="w-40 shrink-0 text-xs text-foreground-subtle">
                {r.label}
              </span>
              <span className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
                {r.value}
              </span>
              <CopyButton
                size="sm"
                variant="ghost"
                value={r.value}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      )}

      {info && date && (
        <div className="mt-4 overflow-hidden rounded-lg border border-border bg-surface">
          <div className="border-b border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            Time zones
          </div>
          {COMMON_TIMEZONES.map((tz) => (
            <div
              key={tz}
              className="group flex items-center gap-3 border-b border-border/60 px-3 py-1.5 text-sm last:border-0"
            >
              <span className="w-44 shrink-0 text-xs text-foreground-subtle">{tz}</span>
              <span className="min-w-0 flex-1 truncate font-mono text-foreground">
                {formatInZone(date, tz)}
              </span>
              <CopyButton
                size="sm"
                variant="ghost"
                value={formatInZone(date, tz)}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      )}

      {!input && (
        <p className="text-sm text-foreground-subtle">
          Enter a Unix timestamp (seconds or milliseconds) or a date string, or
          press <span className="font-medium text-foreground">Now</span>.
        </p>
      )}
    </div>
  );
}

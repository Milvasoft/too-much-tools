"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { expandRange } from "./logic";

export default function Ipv4RangeExpanderTool(_: ToolComponentProps) {
  void _;
  const [start, setStart] = useState("192.168.1.5");
  const [end, setEnd] = useState("192.168.1.20");

  const { result, error } = useMemo(() => {
    if (!start.trim() || !end.trim())
      return { result: null, error: null as string | null };
    try {
      return { result: expandRange(start, end), error: null };
    } catch (e) {
      return { result: null, error: e instanceof Error ? e.message : "Invalid range." };
    }
  }, [start, end]);

  const rows: [string, string][] = result
    ? [
        ["CIDR block", result.cidr],
        ["Prefix", `/${result.prefix}`],
        ["Netmask", result.netmask],
        ["Block start", result.newStart],
        ["Block end", result.newEnd],
        ["Addresses", result.addresses.toLocaleString()],
      ]
    : [];

  return (
    <div className="max-w-2xl space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Start address</span>
          <input
            value={start}
            onChange={(e) => setStart(e.target.value)}
            spellCheck={false}
            className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">End address</span>
          <input
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            spellCheck={false}
            className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
      </div>

      {error ? (
        <p className="text-sm text-danger">{error}</p>
      ) : result ? (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
            >
              <span className="w-32 shrink-0 text-xs text-foreground-subtle">
                {label}
              </span>
              <span className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
                {value}
              </span>
              <CopyButton
                size="sm"
                variant="ghost"
                value={value}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

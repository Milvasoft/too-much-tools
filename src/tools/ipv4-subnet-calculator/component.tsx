"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { calculateSubnet } from "./logic";

export default function Ipv4SubnetCalculatorTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "192.168.1.10/24");

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { info, error } = useMemo(() => {
    if (!input.trim()) return { info: null, error: null as string | null };
    try {
      return { info: calculateSubnet(input), error: null };
    } catch (e) {
      return { info: null, error: e instanceof Error ? e.message : "Invalid input." };
    }
  }, [input]);

  const rows: [string, string][] = info
    ? [
        ["Network address", info.network],
        ["CIDR notation", info.cidr],
        ["Netmask", info.netmask],
        ["Wildcard mask", info.wildcard],
        ["Broadcast address", info.broadcast],
        ["First usable host", info.firstHost],
        ["Last usable host", info.lastHost],
        ["Total addresses", info.totalHosts.toLocaleString()],
        ["Usable hosts", info.usableHosts.toLocaleString()],
        ["IP class", info.ipClass],
        ["Private (RFC 1918)", info.isPrivate ? "Yes" : "No"],
      ]
    : [];

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">
          IPv4 address / CIDR (or `ip netmask`)
        </span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          placeholder="192.168.1.10/24"
          className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </label>

      {error ? (
        <p className="text-sm text-danger">{error}</p>
      ) : info ? (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
            >
              <span className="w-44 shrink-0 text-xs text-foreground-subtle">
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

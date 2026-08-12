"use client";

import { useCallback, useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { randomUla, type UlaResult } from "./logic";

export default function Ipv6UlaGeneratorTool(_: ToolComponentProps) {
  void _;
  const [subnet, setSubnet] = useState(0);
  const [result, setResult] = useState<UlaResult | null>(null);

  const regenerate = useCallback((s: number) => setResult(randomUla(s)), []);

  // Generate once on mount (client-only; crypto isn't available during SSR).
  useEffect(() => {
    regenerate(subnet);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rows: [string, string][] = result
    ? [
        ["/48 prefix", result.prefix48],
        ["/64 network", result.prefix64],
        ["First address", result.firstAddress],
        ["Global ID", result.globalId],
        ["Subnet ID", result.subnetId],
      ]
    : [];

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">
            Subnet ID (0–65535)
          </span>
          <input
            type="number"
            min={0}
            max={65535}
            value={subnet}
            onChange={(e) => {
              const s = Math.max(0, Math.min(65535, Number(e.target.value) || 0));
              setSubnet(s);
              if (result) regenerate(s);
            }}
            className="h-10 w-36 rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
        <Button variant="primary" onClick={() => regenerate(subnet)}>
          Generate new
        </Button>
      </div>

      {result && (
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
      )}

      <p className="text-xs text-foreground-subtle">
        ULAs are private IPv6 ranges (RFC 4193). The Global ID is random, so
        collisions between independently generated prefixes are unlikely.
      </p>
    </div>
  );
}

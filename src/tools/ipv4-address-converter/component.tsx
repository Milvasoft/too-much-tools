"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { convertAddress } from "./logic";

export default function Ipv4AddressConverterTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "192.168.1.1");

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { forms, error } = useMemo(() => {
    if (!input.trim()) return { forms: null, error: null as string | null };
    try {
      return { forms: convertAddress(input), error: null };
    } catch (e) {
      return { forms: null, error: e instanceof Error ? e.message : "Invalid address." };
    }
  }, [input]);

  const rows: [string, string][] = forms
    ? [
        ["Dotted decimal", forms.dotted],
        ["Decimal (integer)", forms.decimal],
        ["Hexadecimal", forms.hex],
        ["Octal", forms.octal],
        ["Binary", forms.binary],
        ["IPv6 (mapped)", forms.ipv6],
        ["IPv6 (hex)", forms.ipv6Hex],
      ]
    : [];

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">
          IPv4 address (dotted, integer, 0x, 0o or 0b)
        </span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          placeholder="192.168.1.1 or 3232235777 or 0xc0a80101"
          className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </label>

      {error ? (
        <p className="text-sm text-danger">{error}</p>
      ) : forms ? (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
            >
              <span className="w-40 shrink-0 text-xs text-foreground-subtle">
                {label}
              </span>
              <span className="min-w-0 flex-1 break-all font-mono text-sm text-foreground">
                {value}
              </span>
              <CopyButton
                size="sm"
                variant="ghost"
                value={value}
                className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

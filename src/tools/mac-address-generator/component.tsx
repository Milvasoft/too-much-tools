"use client";

import { useCallback, useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import type { MacSeparator } from "@/lib/net/mac";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { randomMac } from "./logic";

const SEPARATORS: { value: MacSeparator; label: string }[] = [
  { value: ":", label: "Colon" },
  { value: "-", label: "Hyphen" },
  { value: ".", label: "Dot" },
  { value: "", label: "None" },
];

export default function MacAddressGeneratorTool(_: ToolComponentProps) {
  void _;
  const [separator, setSeparator] = useState<MacSeparator>(":");
  const [uppercase, setUppercase] = useState(false);
  const [prefix, setPrefix] = useState("");
  const [count, setCount] = useState(5);
  const [macs, setMacs] = useState<string[]>([]);

  const regenerate = useCallback(() => {
    const opts = { separator, uppercase, prefix };
    setMacs(Array.from({ length: count }, () => randomMac(opts)));
  }, [separator, uppercase, prefix, count]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Separator</span>
          <select
            value={separator}
            onChange={(e) => setSeparator(e.target.value as MacSeparator)}
            className="h-9 w-28 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            {SEPARATORS.map((s) => (
              <option key={s.label} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Count</span>
          <input
            type="number"
            min={1}
            max={50}
            value={count}
            onChange={(e) =>
              setCount(Math.max(1, Math.min(50, Number(e.target.value) || 1)))
            }
            className="h-9 w-20 rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">
            OUI prefix (optional)
          </span>
          <input
            value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
            spellCheck={false}
            placeholder="00:11:22"
            className="h-9 w-32 rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>

        <label className="flex h-9 items-center gap-1.5 text-xs text-foreground-muted">
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => setUppercase(e.target.checked)}
          />
          Uppercase
        </label>

        <Button variant="primary" onClick={regenerate}>
          Generate
        </Button>
      </div>

      {macs.length > 0 && (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {macs.map((mac, i) => (
            <div
              key={i}
              className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
            >
              <span className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
                {mac}
              </span>
              <CopyButton
                size="sm"
                variant="ghost"
                value={mac}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          ))}
          <div className="flex items-center justify-end border-t border-border bg-surface-secondary px-3 py-1.5">
            <CopyButton
              size="sm"
              variant="ghost"
              label="Copy all"
              value={macs.join("\n")}
            />
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { randomPorts } from "./logic";

export default function RandomPortTool(_: ToolComponentProps) {
  void _;
  const [min, setMin] = useState(1024);
  const [max, setMax] = useState(65535);
  const [count, setCount] = useState(5);
  const [ports, setPorts] = useState<number[]>([]);

  const generate = useCallback(() => {
    setPorts(randomPorts(count, { min: Math.min(min, max), max: Math.max(min, max) }));
  }, [count, min, max]);

  useEffect(() => {
    generate();
  }, [generate]);

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Min</span>
          <input
            type="number"
            min={0}
            max={65535}
            value={min}
            onChange={(e) => setMin(Number(e.target.value) || 0)}
            className="h-9 w-28 rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Max</span>
          <input
            type="number"
            min={0}
            max={65535}
            value={max}
            onChange={(e) => setMax(Number(e.target.value) || 0)}
            className="h-9 w-28 rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Count</span>
          <input
            type="number"
            min={1}
            max={50}
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
            className="h-9 w-20 rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
        <Button variant="primary" onClick={generate}>
          Generate
        </Button>
      </div>

      {ports.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {ports.map((p) => (
            <span
              key={p}
              className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-sm text-foreground"
            >
              {p}
            </span>
          ))}
          <CopyButton
            size="sm"
            variant="ghost"
            label="Copy all"
            value={ports.join("\n")}
          />
        </div>
      )}
    </div>
  );
}

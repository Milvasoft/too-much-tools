"use client";

import { useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { percentChange, percentOf, whatPercent } from "./logic";

function safe(fn: () => number): string {
  try {
    return String(fn());
  } catch {
    return "—";
  }
}

export default function PercentageCalculatorTool(_: ToolComponentProps) {
  void _;
  const [a1, setA1] = useState("20");
  const [a2, setA2] = useState("150");
  const [b1, setB1] = useState("30");
  const [b2, setB2] = useState("150");
  const [c1, setC1] = useState("100");
  const [c2, setC2] = useState("125");

  const cls =
    "h-9 w-24 rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none";

  return (
    <div className="max-w-2xl space-y-3">
      <Card>
        <span className="text-foreground-muted">What is</span>
        <input value={a1} onChange={(e) => setA1(e.target.value)} className={cls} />
        <span className="text-foreground-muted">% of</span>
        <input value={a2} onChange={(e) => setA2(e.target.value)} className={cls} />
        <Result value={safe(() => percentOf(Number(a1), Number(a2)))} />
      </Card>

      <Card>
        <input value={b1} onChange={(e) => setB1(e.target.value)} className={cls} />
        <span className="text-foreground-muted">is what % of</span>
        <input value={b2} onChange={(e) => setB2(e.target.value)} className={cls} />
        <Result value={`${safe(() => whatPercent(Number(b1), Number(b2)))}%`} />
      </Card>

      <Card>
        <span className="text-foreground-muted">Change from</span>
        <input value={c1} onChange={(e) => setC1(e.target.value)} className={cls} />
        <span className="text-foreground-muted">to</span>
        <input value={c2} onChange={(e) => setC2(e.target.value)} className={cls} />
        <Result value={`${safe(() => percentChange(Number(c1), Number(c2)))}%`} />
      </Card>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm">
      {children}
    </div>
  );
}

function Result({ value }: { value: string }) {
  return (
    <span className="ml-auto font-mono text-lg font-semibold text-foreground">
      = {value}
    </span>
  );
}

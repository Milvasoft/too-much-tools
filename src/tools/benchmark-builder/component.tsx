"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { computeStats, toBulletList, toMarkdownTable } from "./logic";

interface EditSuite {
  name: string;
  values: string[];
}

export default function BenchmarkBuilderTool(_: ToolComponentProps) {
  void _;
  const [suites, setSuites] = useState<EditSuite[]>([
    { name: "Suite 1", values: ["5", "10"] },
    { name: "Suite 2", values: ["8", "12"] },
  ]);
  const [unit, setUnit] = useState("");

  const stats = useMemo(
    () =>
      computeStats(
        suites.map((s) => ({
          name: s.name,
          values: s.values.map(Number).filter((n) => Number.isFinite(n)),
        })),
      ),
    [suites],
  );

  const update = (i: number, patch: Partial<EditSuite>) =>
    setSuites((s) => s.map((suite, idx) => (idx === i ? { ...suite, ...patch } : suite)));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {suites.map((suite, i) => (
          <div key={i} className="space-y-2 rounded-lg border border-border bg-surface p-3">
            <input
              value={suite.name}
              onChange={(e) => update(i, { name: e.target.value })}
              className="h-9 w-full rounded-md border border-border bg-surface px-2 text-sm font-medium text-foreground focus:border-accent focus:outline-none"
            />
            {suite.values.map((v, vi) => (
              <div key={vi} className="flex items-center gap-1.5">
                <input
                  value={v}
                  inputMode="decimal"
                  onChange={(e) =>
                    update(i, {
                      values: suite.values.map((x, xi) => (xi === vi ? e.target.value : x)),
                    })
                  }
                  className="h-8 w-full rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
                />
                <button
                  onClick={() =>
                    update(i, { values: suite.values.filter((_, xi) => xi !== vi) })
                  }
                  className="text-foreground-subtle hover:text-danger"
                  aria-label="Remove measure"
                >
                  ×
                </button>
              </div>
            ))}
            <div className="flex items-center justify-between">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => update(i, { values: [...suite.values, ""] })}
              >
                + Measure
              </Button>
              {suites.length > 1 && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setSuites((s) => s.filter((_, idx) => idx !== i))}
                >
                  Delete
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="secondary"
          onClick={() =>
            setSuites((s) => [...s, { name: `Suite ${s.length + 1}`, values: [""] }])
          }
        >
          + Add suite
        </Button>
        <label className="flex items-center gap-2 text-sm text-foreground-muted">
          Unit
          <input
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            placeholder="ms"
            className="h-8 w-24 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
      </div>

      {stats.length > 0 && (
        <>
          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface-secondary text-left text-xs uppercase tracking-wide text-foreground-muted">
                  <th className="px-3 py-2">#</th>
                  <th className="px-3 py-2">Suite</th>
                  <th className="px-3 py-2">Samples</th>
                  <th className="px-3 py-2">Mean{unit ? ` (${unit})` : ""}</th>
                  <th className="px-3 py-2">Variance</th>
                </tr>
              </thead>
              <tbody>
                {stats.map((s) => (
                  <tr key={s.name} className="border-t border-border/60">
                    <td className="px-3 py-2 text-foreground-muted">{s.rank}</td>
                    <td className="px-3 py-2 text-foreground">{s.name}</td>
                    <td className="px-3 py-2 font-mono text-foreground-muted">{s.samples}</td>
                    <td className="px-3 py-2 font-mono text-foreground">
                      {s.mean}
                      {s.rank !== 1 && (
                        <span className="text-foreground-subtle">
                          {" "}
                          (+{s.deltaFromBest} ; ×{s.factor})
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2 font-mono text-foreground-muted">{s.variance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-2">
            <CopyButton
              variant="secondary"
              label="Copy markdown table"
              value={toMarkdownTable(stats, unit)}
            />
            <CopyButton
              variant="secondary"
              label="Copy bullet list"
              value={toBulletList(stats, unit)}
            />
          </div>
        </>
      )}
    </div>
  );
}

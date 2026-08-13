"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SplitGrid } from "@/components/tool/SplitGrid";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { WorkerClient } from "@/lib/worker/workerClient";
import {
  diffText,
  type DiffOptions,
  type DiffRequest,
  type DiffResult,
  type DiffRowType,
} from "./logic";
import { cn } from "@/components/ui/cn";

const WORKER_THRESHOLD = 40_000; // chars, below this, diff on the main thread

// Conventional side-by-side coloring per row type: [left cell, right cell].
const SIDE_BG: Record<DiffRowType, [string, string]> = {
  equal: ["", ""],
  added: ["diff-gap", "diff-add"], // nothing on the left, added on the right
  removed: ["diff-del", "diff-gap"], // removed on the left, nothing on the right
  modified: ["diff-del", "diff-add"], // changed: removed left, added right
};

export default function TextCompareTool({ initialInput }: ToolComponentProps) {
  const [a, setA] = useState(initialInput ?? "");
  useEffect(() => {
    if (initialInput !== undefined) setA(initialInput);
  }, [initialInput]);
  const [b, setB] = useState("");
  const [opts, setOpts] = useState<DiffOptions>({});
  const [result, setResult] = useState<DiffResult | null>(null);
  const clientRef = useRef<WorkerClient<DiffRequest, DiffResult> | null>(null);

  useEffect(() => {
    return () => clientRef.current?.terminate();
  }, []);

  useEffect(() => {
    if (!a && !b) {
      setResult(null);
      return;
    }
    let cancelled = false;
    const heavy = a.length + b.length > WORKER_THRESHOLD;

    if (heavy) {
      if (!clientRef.current) {
        const worker = new Worker(new URL("./worker.ts", import.meta.url));
        clientRef.current = new WorkerClient(worker);
      }
      clientRef.current
        .call({ a, b, options: opts })
        .then((r) => !cancelled && setResult(r))
        .catch(() => !cancelled && setResult(diffText(a, b, opts)));
    } else {
      setResult(diffText(a, b, opts));
    }
    return () => {
      cancelled = true;
    };
  }, [a, b, opts]);

  const toggle = (key: keyof DiffOptions) =>
    setOpts((o) => ({ ...o, [key]: !o[key] }));

  const summary = useMemo(() => {
    if (!result) return null;
    return `${result.added} added · ${result.removed} removed · ${result.changed} changed`;
  }, [result]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-4">
        {(
          [
            ["ignoreWhitespace", "Ignore whitespace"],
            ["ignoreCase", "Ignore case"],
            ["trim", "Trim lines"],
          ] as [keyof DiffOptions, string][]
        ).map(([key, label]) => (
          <label
            key={key}
            className="flex items-center gap-1.5 text-xs text-foreground-muted"
          >
            <input
              type="checkbox"
              checked={!!opts[key]}
              onChange={() => toggle(key)}
            />
            {label}
          </label>
        ))}
        {summary && (
          <span className="ml-auto text-xs text-foreground-subtle">{summary}</span>
        )}
      </div>

      <SplitGrid leftLabel="Original" rightLabel="Changed" className="mb-3">
        <ToolEditor label="Original" value={a} onChange={setA} minRows={10} lineNumbers />
        <ToolEditor label="Changed" value={b} onChange={setB} minRows={10} lineNumbers />
      </SplitGrid>

      {result && result.rows.length > 0 && (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="border-b border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            Diff
          </div>
          <div className="max-h-[60vh] overflow-auto font-mono text-xs">
            {result.rows.map((row, i) => {
              const [leftBg, rightBg] = SIDE_BG[row.type];
              const marker =
                row.type === "removed" || row.type === "modified"
                  ? "-"
                  : row.type === "added"
                    ? "+"
                    : "";
              return (
                <div key={i} className="grid grid-cols-2">
                  <div className={cn("flex border-b border-border/40", leftBg)}>
                    <span className="w-10 shrink-0 select-none border-r border-border/40 px-2 py-0.5 text-right text-foreground-subtle">
                      {row.leftNo ?? ""}
                    </span>
                    <span className="w-4 shrink-0 select-none text-center text-foreground-subtle">
                      {row.left !== null ? marker : ""}
                    </span>
                    <pre className="flex-1 whitespace-pre-wrap break-all px-2 py-0.5 text-foreground">
                      {row.left ?? ""}
                    </pre>
                  </div>
                  <div className={cn("flex border-b border-l border-border/40", rightBg)}>
                    <span className="w-10 shrink-0 select-none border-r border-border/40 px-2 py-0.5 text-right text-foreground-subtle">
                      {row.rightNo ?? ""}
                    </span>
                    <span className="w-4 shrink-0 select-none text-center text-foreground-subtle">
                      {row.right !== null ? (row.type === "equal" ? "" : "+") : ""}
                    </span>
                    <pre className="flex-1 whitespace-pre-wrap break-all px-2 py-0.5 text-foreground">
                      {row.right ?? ""}
                    </pre>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { SplitGrid } from "@/components/tool/SplitGrid";
import { useWorkerTransform } from "@/lib/worker/useWorkerTransform";
import { diffJson, type ChangeType, type JsonDiffResult } from "./logic";

const EMPTY: JsonDiffResult = { changes: [], added: 0, removed: 0, changed: 0 };

const BADGE: Record<ChangeType, string> = {
  added: "text-success",
  removed: "text-danger",
  changed: "text-warning",
};
const SYMBOL: Record<ChangeType, string> = { added: "+", removed: "−", changed: "~" };

function preview(v: unknown): string {
  const s = JSON.stringify(v);
  return s === undefined ? "undefined" : s.length > 120 ? s.slice(0, 117) + "…" : s;
}

export default function JsonDiffTool({ initialInput }: ToolComponentProps) {
  const [a, setA] = useState(initialInput ?? '{\n  "name": "Ada",\n  "age": 30\n}');
  const [b, setB] = useState('{\n  "name": "Ada",\n  "age": 31,\n  "active": true\n}');

  useEffect(() => {
    if (initialInput !== undefined) setA(initialInput);
  }, [initialInput]);

  const hasBoth = a.trim().length > 0 && b.trim().length > 0;
  const { result: rawResult, error: rawError } = useWorkerTransform<
    { a: string; b: string },
    JsonDiffResult
  >({
    createWorker: () => new Worker(new URL("./worker.ts", import.meta.url)),
    buildRequest: () => ({ a, b }),
    compute: (r) => (!r.a.trim() || !r.b.trim() ? EMPTY : diffJson(r.a, r.b)),
    size: a.length + b.length,
    deps: [a, b],
  });
  const result = hasBoth ? rawResult : null;
  const error = hasBoth ? rawError : null;

  return (
    <div className="flex flex-col gap-3">
      <SplitGrid leftLabel="A" rightLabel="B">
        <ToolEditor label="A" value={a} onChange={setA} language="json" lineNumbers minRows={12} />
        <ToolEditor label="B" value={b} onChange={setB} language="json" lineNumbers minRows={12} />
      </SplitGrid>

      {error && <p className="text-sm text-danger">{error}</p>}

      {result && (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            <span>Changes</span>
            <span className="text-foreground-subtle">
              <span className="text-success">+{result.added}</span>{" "}
              <span className="text-danger">−{result.removed}</span>{" "}
              <span className="text-warning">~{result.changed}</span>
            </span>
          </div>
          {result.changes.length === 0 ? (
            <div className="px-3 py-3 text-sm text-foreground-subtle">
              The two documents are structurally identical.
            </div>
          ) : (
            <div className="max-h-[50vh] overflow-auto">
              {result.changes.map((c, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 border-b border-border/50 px-3 py-1.5 font-mono text-xs last:border-0"
                >
                  <span className={`w-3 shrink-0 font-bold ${BADGE[c.type]}`}>
                    {SYMBOL[c.type]}
                  </span>
                  <span className="w-56 shrink-0 truncate text-[var(--syntax-key)]">
                    {c.path}
                  </span>
                  <span className="min-w-0 flex-1 text-foreground">
                    {c.type === "changed" ? (
                      <>
                        <span className="text-danger">{preview(c.left)}</span>
                        {" → "}
                        <span className="text-success">{preview(c.right)}</span>
                      </>
                    ) : c.type === "added" ? (
                      <span className="text-success">{preview(c.right)}</span>
                    ) : (
                      <span className="text-danger">{preview(c.left)}</span>
                    )}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { SplitGrid } from "@/components/tool/SplitGrid";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { queryJsonPath } from "./logic";

const EXAMPLE = JSON.stringify(
  {
    store: {
      book: [
        { title: "T1", author: "Ada", price: 10 },
        { title: "T2", author: "Grace", price: 20 },
      ],
      bicycle: { color: "red", price: 100 },
    },
  },
  null,
  2,
);

export default function JsonPathTool({ initialInput }: ToolComponentProps) {
  const [json, setJson] = useState(initialInput ?? EXAMPLE);
  const [path, setPath] = useState("$.store.book[*].author");
  const definition = getDefinition("jsonpath")!;

  useEffect(() => {
    if (initialInput !== undefined) setJson(initialInput);
  }, [initialInput]);

  const { result, error } = useMemo(() => {
    if (!json.trim()) return { result: null, error: null as string | null };
    try {
      return { result: queryJsonPath(json, path), error: null };
    } catch (e) {
      return { result: null, error: e instanceof Error ? e.message : "Invalid query" };
    }
  }, [json, path]);

  const outputJson = result ? JSON.stringify(result.values, null, 2) : "";

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <span className="font-mono text-sm text-foreground-subtle">JSONPath</span>
        <input
          value={path}
          onChange={(e) => setPath(e.target.value)}
          spellCheck={false}
          placeholder="$.store.book[*].author"
          aria-label="JSONPath query"
          className="h-9 flex-1 rounded-md border border-border bg-surface px-3 font-mono text-sm text-foreground outline-none focus:border-accent"
        />
        {result && (
          <span className="text-xs text-foreground-subtle">
            {result.values.length} match{result.values.length === 1 ? "" : "es"}
          </span>
        )}
      </div>

      <SplitGrid leftLabel="JSON" rightLabel="Matches">
        <ToolEditor
          label="JSON"
          value={json}
          onChange={setJson}
          language="json"
          lineNumbers
          minRows={20}
          footer={error ? <span className="text-danger">{error}</span> : undefined}
        />
        <ToolEditor
          label="Matches"
          value={outputJson}
          readOnly
          language="json"
          lineNumbers
          minRows={20}
          actions={
            <>
              <CopyButton size="sm" variant="ghost" value={outputJson} />
              <SendToMenu source={definition} value={outputJson} />
            </>
          }
        />
      </SplitGrid>

      {result && result.paths.length > 0 && (
        <div className="mt-3 overflow-hidden rounded-lg border border-border bg-surface">
          <div className="border-b border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            Paths
          </div>
          <div className="max-h-40 overflow-auto">
            {result.paths.map((p, i) => (
              <div
                key={i}
                className="border-b border-border/50 px-3 py-1 font-mono text-xs text-foreground-muted last:border-0"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

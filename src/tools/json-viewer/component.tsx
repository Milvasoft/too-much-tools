"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { SplitGrid } from "@/components/tool/SplitGrid";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { JsonTree } from "./JsonTree";
import { computeStats, formatError, formatJson, minifyJson, parseJson } from "./logic";

const EXAMPLE =
  '{"id":123,"name":"Ada","active":true,"roles":["admin","user"],"meta":{"created":"2024-01-01","tags":[]}}';

export default function JsonViewerTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "");
  const [indent, setIndent] = useState<number>(2);
  const [sortKeys, setSortKeys] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<"formatted" | "tree">("formatted");
  const definition = getDefinition("json-viewer")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const parsed = useMemo(() => parseJson(input), [input]);
  const stats = useMemo(
    () => (parsed.ok ? computeStats(parsed.value) : null),
    [parsed],
  );

  const run = (fn: () => string) => {
    try {
      setOutput(fn());
      setError(null);
    } catch (e) {
      setOutput("");
      setError(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  const beautify = () => run(() => formatJson(input, { indent, sortKeys }));
  const minify = () => run(() => minifyJson(input));

  // Auto-format valid input as the user types (cheap for typical sizes).
  useEffect(() => {
    if (!input.trim()) {
      setOutput("");
      setError(null);
      return;
    }
    const p = parseJson(input);
    if (p.ok) {
      setOutput(formatJson(input, { indent, sortKeys }));
      setError(null);
    } else {
      setError(formatError(p.error));
    }
  }, [input, indent, sortKeys]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <Button variant="primary" size="sm" onClick={beautify}>
          Beautify
        </Button>
        <Button variant="secondary" size="sm" onClick={minify}>
          Minify
        </Button>
        <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
          Indent
          <select
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="h-7 rounded-md border border-border bg-surface px-1.5 text-sm outline-none"
          >
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        </label>
        <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
          <input
            type="checkbox"
            checked={sortKeys}
            onChange={(e) => setSortKeys(e.target.checked)}
          />
          Sort keys
        </label>

        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["formatted", "tree"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`h-7 px-2.5 text-xs font-medium capitalize transition-colors ${
                view === v
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        {stats && (
          <span className="ml-auto text-xs text-foreground-subtle">
            {stats.objects} objects · {stats.arrays} arrays · {stats.keys} keys ·
            depth {stats.depth}
          </span>
        )}
      </div>

      <SplitGrid leftLabel="Input" rightLabel={view === "tree" ? "Tree" : "Formatted"}>
        <ToolEditor
          label="Input"
          value={input}
          onChange={setInput}
          placeholder="Paste JSON…"
          language="json"
          lineNumbers
          minRows={20}
          footer={error ? <span className="text-danger">{error}</span> : undefined}
          actions={
            <>
              <Button size="sm" variant="ghost" onClick={() => setInput(EXAMPLE)}>
                Example
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setInput("")}>
                Clear
              </Button>
            </>
          }
        />
        {view === "tree" && parsed.ok ? (
          <JsonTree value={parsed.value} />
        ) : view === "tree" ? (
          <div className="flex items-center justify-center rounded-lg border border-border bg-surface p-6 text-sm text-foreground-subtle">
            Enter valid JSON to see the tree.
          </div>
        ) : (
          <ToolEditor
            label="Formatted"
            value={output}
            readOnly
            language="json"
            lineNumbers
            minRows={20}
            actions={
              <>
                <CopyButton size="sm" variant="ghost" value={output} />
                <SendToMenu source={definition} value={output} />
              </>
            }
          />
        )}
      </SplitGrid>
    </div>
  );
}

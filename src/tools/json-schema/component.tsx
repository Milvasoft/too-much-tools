"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { SplitGrid } from "@/components/tool/SplitGrid";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { generateSchema, validateJson } from "./logic";

type Mode = "generate" | "validate";

const EXAMPLE = JSON.stringify(
  { id: 1, name: "Ada", active: true, tags: ["admin"] },
  null,
  2,
);

export default function JsonSchemaTool({ initialInput }: ToolComponentProps) {
  const [mode, setMode] = useState<Mode>("generate");
  const [data, setData] = useState(initialInput ?? EXAMPLE);
  const [schema, setSchema] = useState("");
  const definition = getDefinition("json-schema")!;

  useEffect(() => {
    if (initialInput !== undefined) setData(initialInput);
  }, [initialInput]);

  const generated = useMemo(() => {
    if (mode !== "generate" || !data.trim()) return { output: "", error: null as string | null };
    try {
      return { output: generateSchema(data), error: null };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Invalid JSON" };
    }
  }, [mode, data]);

  const validation = useMemo(() => {
    if (mode !== "validate" || !data.trim() || !schema.trim()) return null;
    return validateJson(data, schema);
  }, [mode, data, schema]);

  return (
    <div>
      <div className="mb-3 flex items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["generate", "validate"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`h-8 px-3 text-sm font-medium capitalize transition-colors ${
                mode === m
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        {mode === "generate" && (
          <Button size="sm" variant="ghost" onClick={() => setData(EXAMPLE)}>
            Example
          </Button>
        )}
      </div>

      {mode === "generate" ? (
        <SplitGrid leftLabel="JSON" rightLabel="JSON Schema">
          <ToolEditor
            label="JSON"
            value={data}
            onChange={setData}
            language="json"
            lineNumbers
            minRows={20}
            footer={generated.error ? <span className="text-danger">{generated.error}</span> : undefined}
          />
          <ToolEditor
            label="JSON Schema (draft-07)"
            value={generated.output}
            readOnly
            language="json"
            lineNumbers
            minRows={20}
            actions={
              <>
                <CopyButton size="sm" variant="ghost" value={generated.output} />
                <SendToMenu source={definition} value={generated.output} />
              </>
            }
          />
        </SplitGrid>
      ) : (
        <>
          <SplitGrid leftLabel="JSON data" rightLabel="JSON Schema">
            <ToolEditor label="JSON data" value={data} onChange={setData} language="json" lineNumbers minRows={18} />
            <ToolEditor label="JSON Schema" value={schema} onChange={setSchema} language="json" lineNumbers minRows={18} />
          </SplitGrid>
          {validation && (
            <div
              className={`mt-3 rounded-lg border px-3 py-2 text-sm ${
                validation.valid
                  ? "border-border bg-surface text-success"
                  : "border-border bg-surface"
              }`}
            >
              {validation.valid ? (
                <span className="font-medium text-success">✓ Valid, data matches the schema.</span>
              ) : (
                <div>
                  <p className="mb-1 font-medium text-danger">
                    ✗ {validation.errors.length} error
                    {validation.errors.length === 1 ? "" : "s"}
                  </p>
                  <ul className="space-y-0.5 font-mono text-xs text-foreground-muted">
                    {validation.errors.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

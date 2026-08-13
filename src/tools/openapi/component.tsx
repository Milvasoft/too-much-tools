"use client";

import { useEffect, useMemo, useState } from "react";
import { SplitGrid } from "@/components/tool/SplitGrid";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { overview, parseSpec, schemasToCsharp } from "./logic";

const EXAMPLE = JSON.stringify(
  {
    openapi: "3.0.0",
    info: { title: "Sample API", version: "1.0.0" },
    paths: {
      "/users": { get: { summary: "List users" }, post: { summary: "Create user" } },
      "/users/{id}": { get: { summary: "Get user" }, delete: { summary: "Delete user" } },
    },
    components: {
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "integer", format: "int64" },
            name: { type: "string" },
            email: { type: "string" },
          },
        },
      },
    },
  },
  null,
  2,
);

const METHOD_COLOR: Record<string, string> = {
  GET: "text-success",
  POST: "text-accent",
  PUT: "text-warning",
  PATCH: "text-warning",
  DELETE: "text-danger",
};

export default function OpenApiTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? EXAMPLE);
  const [tab, setTab] = useState<"overview" | "csharp">("overview");
  const definition = getDefinition("openapi")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { data, csharp, error } = useMemo(() => {
    if (!input.trim()) return { data: null, csharp: "", error: null as string | null };
    try {
      const spec = parseSpec(input);
      let cs = "";
      try {
        cs = schemasToCsharp(spec);
      } catch {
        cs = "// No component schemas to generate.";
      }
      return { data: overview(spec), csharp: cs, error: null };
    } catch (e) {
      return { data: null, csharp: "", error: e instanceof Error ? e.message : "Invalid spec" };
    }
  }, [input]);

  return (
    <SplitGrid leftLabel="Input" rightLabel="Output">
      <ToolEditor
        label="OpenAPI / Swagger (JSON or YAML)"
        value={input}
        onChange={setInput}
        language="json"
        lineNumbers
        minRows={22}
        footer={error ? <span className="text-danger">{error}</span> : undefined}
      />

      <div className="flex min-h-0 flex-col gap-2">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["overview", "csharp"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`h-8 px-3 text-sm font-medium transition-colors ${
                tab === t
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {t === "overview" ? "Overview" : "C# models"}
            </button>
          ))}
        </div>

        {tab === "overview" ? (
          data && (
            <div className="overflow-auto rounded-lg border border-border bg-surface">
              <div className="border-b border-border px-3 py-2">
                <div className="text-sm font-semibold text-foreground">
                  {data.title}{" "}
                  <span className="text-foreground-subtle">v{data.version}</span>
                </div>
                <div className="text-xs text-foreground-subtle">
                  OpenAPI {data.specVersion} · {data.operations.length} operations ·{" "}
                  {data.schemaNames.length} schemas
                </div>
              </div>
              <div className="max-h-[50vh] overflow-auto">
                {data.operations.map((op, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 border-b border-border/50 px-3 py-1.5 text-sm last:border-0"
                  >
                    <span
                      className={`w-16 shrink-0 font-mono text-xs font-semibold ${METHOD_COLOR[op.method] ?? "text-foreground-muted"}`}
                    >
                      {op.method}
                    </span>
                    <span className="shrink-0 font-mono text-xs text-foreground">
                      {op.path}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-xs text-foreground-subtle">
                      {op.summary}
                    </span>
                  </div>
                ))}
              </div>
              {data.schemaNames.length > 0 && (
                <div className="flex flex-wrap gap-1.5 border-t border-border px-3 py-2">
                  {data.schemaNames.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-foreground-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )
        ) : (
          <ToolEditor
            label="C# models"
            value={csharp}
            readOnly
            minRows={20}
            actions={
              <>
                <CopyButton size="sm" variant="ghost" value={csharp} />
                <SendToMenu source={definition} value={csharp} />
              </>
            }
          />
        )}
      </div>
    </SplitGrid>
  );
}

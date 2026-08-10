"use client";

import { useCallback, useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import {
  FAKE_TYPES,
  formatOutput,
  generateRows,
  type FakeField,
  type FakeType,
  type OutputFormat,
} from "./logic";

const DEFAULT_FIELDS: FakeField[] = [
  { name: "id", type: "uuid" },
  { name: "name", type: "fullName" },
  { name: "email", type: "email" },
  { name: "age", type: "int" },
  { name: "active", type: "boolean" },
];

export default function FakeDataTool(_props: ToolComponentProps) {
  const [fields, setFields] = useState<FakeField[]>(DEFAULT_FIELDS);
  const [count, setCount] = useState(10);
  const [format, setFormat] = useState<OutputFormat>("json");
  const [tableName, setTableName] = useState("users");
  const [output, setOutput] = useState("");
  const definition = getDefinition("fake-data")!;

  const regenerate = useCallback(() => {
    const valid = fields.filter((f) => f.name.trim());
    if (valid.length === 0) {
      setOutput("");
      return;
    }
    setOutput(formatOutput(generateRows(valid, count), format, tableName));
  }, [fields, count, format, tableName]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  const updateField = (i: number, patch: Partial<FakeField>) =>
    setFields((prev) => prev.map((f, idx) => (idx === i ? { ...f, ...patch } : f)));
  const removeField = (i: number) =>
    setFields((prev) => prev.filter((_, idx) => idx !== i));
  const addField = () =>
    setFields((prev) => [...prev, { name: `field${prev.length + 1}`, type: "word" }]);

  const outLang = format === "json" ? "json" : format === "sql" ? "sql" : "text";

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[360px_1fr]">
      <div className="flex flex-col gap-3 self-start">
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            <span>Fields</span>
            <button onClick={addField} className="text-foreground-muted hover:text-foreground">
              + Add
            </button>
          </div>
          {fields.map((f, i) => (
            <div key={i} className="flex items-center gap-2 border-b border-border/60 px-2 py-1.5 last:border-0">
              <input
                value={f.name}
                onChange={(e) => updateField(i, { name: e.target.value })}
                className="h-7 min-w-0 flex-1 rounded border border-border bg-surface px-2 text-xs text-foreground outline-none focus:border-accent"
              />
              <select
                value={f.type}
                onChange={(e) => updateField(i, { type: e.target.value as FakeType })}
                className="h-7 rounded border border-border bg-surface px-1 text-xs outline-none"
              >
                {FAKE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <button
                onClick={() => removeField(i)}
                className="shrink-0 text-foreground-subtle hover:text-danger"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            Rows
            <input
              type="number"
              min={1}
              max={5000}
              value={count}
              onChange={(e) => setCount(Math.max(1, Number(e.target.value) || 1))}
              className="h-8 w-20 rounded-md border border-border bg-surface px-2 text-right text-sm outline-none"
            />
          </label>
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            Format
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as OutputFormat)}
              className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
            >
              <option value="json">JSON</option>
              <option value="csv">CSV</option>
              <option value="sql">SQL</option>
            </select>
          </label>
          {format === "sql" && (
            <input
              value={tableName}
              onChange={(e) => setTableName(e.target.value)}
              placeholder="table"
              className="h-8 w-24 rounded-md border border-border bg-surface px-2 text-sm outline-none"
            />
          )}
        </div>

        <Button variant="primary" onClick={regenerate}>
          Generate
        </Button>
      </div>

      <ToolEditor
        label="Output"
        value={output}
        readOnly
        language={outLang}
        lineNumbers
        minRows={20}
        actions={
          <>
            <CopyButton size="sm" variant="ghost" value={output} />
            <SendToMenu source={definition} value={output} />
          </>
        }
      />
    </div>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ToolComponentProps, ToolDataType } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { usePreference } from "@/lib/preferences/hooks";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import {
  FAKE_TYPES,
  formatOutput,
  formatRows,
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

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
    </svg>
  );
}

/** Compact per-row copy button that shows a tick briefly after copying. */
function RowCopy({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1200);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <button
      type="button"
      title="Copy this row"
      aria-label="Copy this row"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="shrink-0 rounded p-1 text-foreground-subtle opacity-0 transition-opacity hover:bg-surface-secondary hover:text-foreground focus:opacity-100 group-hover:opacity-100"
    >
      {copied ? (
        <CheckIcon className="h-3.5 w-3.5 text-success" />
      ) : (
        <CopyIcon className="h-3.5 w-3.5" />
      )}
    </button>
  );
}

export default function FakeDataTool(_props: ToolComponentProps) {
  // Remembered setup (schema, count, format, table) so the tool reopens exactly
  // as the user left it, e.g. configured purely as a VKN generator. Only the
  // configuration is persisted, never the generated rows.
  const [saved, setSaved] = usePreference("fakeData");
  const [fields, setFields] = useState<FakeField[]>(() =>
    saved?.fields?.length
      ? saved.fields.map((f) => ({ name: f.name, type: f.type as FakeType }))
      : DEFAULT_FIELDS,
  );
  const [count, setCount] = useState(() => saved?.count ?? 10);
  const [format, setFormat] = useState<OutputFormat>(
    () => (saved?.format as OutputFormat) ?? "json",
  );
  const [tableName, setTableName] = useState(() => saved?.tableName ?? "users");
  const [sqlBulk, setSqlBulk] = useState(() => saved?.sqlBulk ?? false);
  const [rows, setRows] = useState<Record<string, string | number | boolean>[]>([]);
  const definition = getDefinition("fake-data")!;

  // Persist the configuration whenever it changes.
  useEffect(() => {
    setSaved({ fields, count, format, tableName, sqlBulk });
  }, [fields, count, format, tableName, sqlBulk, setSaved]);

  const regenerate = useCallback(() => {
    const valid = fields.filter((f) => f.name.trim());
    setRows(valid.length === 0 ? [] : generateRows(valid, count));
  }, [fields, count]);

  // Auto-generate on field/count changes; changing only the format re-renders
  // the existing rows without re-randomising them.
  useEffect(() => {
    regenerate();
  }, [regenerate]);

  const output = useMemo(
    () => formatOutput(rows, format, tableName, sqlBulk),
    [rows, format, tableName, sqlBulk],
  );
  const rowLines = useMemo(
    () => formatRows(rows, format, tableName, sqlBulk),
    [rows, format, tableName, sqlBulk],
  );
  const csvHeader =
    format === "csv" && rows.length > 0 ? Object.keys(rows[0]).join(",") : null;

  // The Send-To destinations should follow the chosen output format, not the
  // tool's static JSON type, so SQL/CSV targets appear when relevant.
  const sendType: ToolDataType =
    format === "sql" ? "sql" : format === "csv" ? "csv" : format === "plain" ? "text" : "json";

  const updateField = (i: number, patch: Partial<FakeField>) =>
    setFields((prev) => prev.map((f, idx) => (idx === i ? { ...f, ...patch } : f)));
  const removeField = (i: number) =>
    setFields((prev) => prev.filter((_, idx) => idx !== i));
  const addField = () =>
    setFields((prev) => [...prev, { name: `field${prev.length + 1}`, type: "word" }]);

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
              <option value="plain">Plain</option>
            </select>
          </label>
          {format === "sql" && (
            <>
              <input
                value={tableName}
                onChange={(e) => setTableName(e.target.value)}
                placeholder="table"
                className="h-8 w-24 rounded-md border border-border bg-surface px-2 text-sm outline-none"
              />
              <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
                <input
                  type="checkbox"
                  checked={sqlBulk}
                  onChange={(e) => setSqlBulk(e.target.checked)}
                />
                Multi-row insert
              </label>
            </>
          )}
        </div>

        <Button variant="primary" onClick={regenerate}>
          Generate
        </Button>
      </div>

      <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex h-9 shrink-0 items-center justify-between border-b border-border bg-surface-secondary px-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            Output{rowLines.length > 0 ? ` (${rowLines.length})` : ""}
          </span>
          <div className="flex items-center gap-1">
            <CopyButton size="sm" variant="ghost" value={output} label="Copy all" />
            <SendToMenu source={definition} value={output} outputType={sendType} />
          </div>
        </div>

        {csvHeader && (
          <div className="shrink-0 border-b border-border px-3 py-1.5 font-mono text-xs text-foreground-subtle">
            {csvHeader}
          </div>
        )}

        <div className="min-h-0 flex-1 overflow-auto">
          {rowLines.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-foreground-subtle">
              No data yet. Add at least one field, then Generate.
            </p>
          ) : (
            rowLines.map((line, i) => (
              <div
                key={i}
                className="group flex items-start gap-2 border-b border-border/50 px-3 py-1.5 font-mono text-xs last:border-0"
              >
                <span className="min-w-0 flex-1 whitespace-pre-wrap break-all text-foreground">
                  {line}
                </span>
                <RowCopy value={line} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

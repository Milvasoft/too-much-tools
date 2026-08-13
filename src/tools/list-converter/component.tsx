"use client";

import { useEffect, useMemo, useState } from "react";
import { SplitGrid } from "@/components/tool/SplitGrid";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import {
  DEFAULT_OPTIONS,
  listStats,
  transformList,
  type ListOptions,
} from "./logic";

export default function ListConverterTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(
    initialInput ?? "banana\napple\ncherry\napple\n  date  ",
  );
  const [opts, setOpts] = useState<ListOptions>(DEFAULT_OPTIONS);
  const definition = getDefinition("list-converter")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const output = useMemo(() => transformList(input, opts), [input, opts]);
  const stats = useMemo(() => listStats(input), [input]);

  const set = <K extends keyof ListOptions>(key: K, value: ListOptions[K]) =>
    setOpts((o) => ({ ...o, [key]: value }));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-x-5 gap-y-3 rounded-lg border border-border bg-surface p-3">
        <Toggle label="Trim" checked={opts.trim} onChange={(v) => set("trim", v)} />
        <Toggle
          label="Remove empty"
          checked={opts.removeEmpty}
          onChange={(v) => set("removeEmpty", v)}
        />
        <Toggle label="Dedupe" checked={opts.dedupe} onChange={(v) => set("dedupe", v)} />
        <Toggle
          label="Reverse"
          checked={opts.reverse}
          onChange={(v) => set("reverse", v)}
        />
        <Field label="Sort">
          <select
            value={opts.sort}
            onChange={(e) => set("sort", e.target.value as ListOptions["sort"])}
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            <option value="none">None</option>
            <option value="asc">A → Z</option>
            <option value="desc">Z → A</option>
            <option value="numeric">Numeric</option>
            <option value="length">By length</option>
          </select>
        </Field>
        <Field label="Case">
          <select
            value={opts.caseTransform}
            onChange={(e) =>
              set("caseTransform", e.target.value as ListOptions["caseTransform"])
            }
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            <option value="none">Keep</option>
            <option value="lower">lower</option>
            <option value="upper">UPPER</option>
          </select>
        </Field>
        <Field label="Prefix">
          <input
            value={opts.prefix}
            onChange={(e) => set("prefix", e.target.value)}
            className="h-8 w-20 rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </Field>
        <Field label="Suffix">
          <input
            value={opts.suffix}
            onChange={(e) => set("suffix", e.target.value)}
            className="h-8 w-20 rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </Field>
        <Field label="Join with">
          <select
            value={opts.separator}
            onChange={(e) => set("separator", e.target.value)}
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            <option value={"\n"}>New line</option>
            <option value={", "}>Comma</option>
            <option value={" "}>Space</option>
            <option value={" | "}>Pipe</option>
          </select>
        </Field>
      </div>

      <SplitGrid leftLabel="Input" rightLabel="Output">
        <ToolEditor
          label="Input"
          value={input}
          onChange={setInput}
          minRows={14}
          footer={`${stats.lines} lines · ${stats.unique} unique`}
        />
        <ToolEditor
          label="Output"
          value={output}
          readOnly
          minRows={14}
          actions={
            <>
              <CopyButton size="sm" variant="ghost" value={output} />
              <SendToMenu source={definition} value={output} />
            </>
          }
        />
      </SplitGrid>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-1.5 text-sm text-foreground-muted">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-medium text-foreground-muted">{label}</span>
      {children}
    </label>
  );
}

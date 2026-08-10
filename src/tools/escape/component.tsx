"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ConverterLayout } from "@/components/tool/ConverterLayout";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { escapeText, ESCAPE_TARGETS, unescapeText, type EscapeTarget } from "./logic";

type Mode = "escape" | "unescape";

export default function EscapeTool({ initialInput }: ToolComponentProps) {
  const [target, setTarget] = useState<EscapeTarget>("csharp");
  const [mode, setMode] = useState<Mode>("escape");
  const [input, setInput] = useState(initialInput ?? "");
  const definition = getDefinition("escape")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input) return { output: "", error: null as string | null };
    try {
      return {
        output:
          mode === "escape" ? escapeText(input, target) : unescapeText(input, target),
        error: null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Failed." };
    }
  }, [input, mode, target]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["escape", "unescape"] as Mode[]).map((m) => (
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
        <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
          Target
          <select
            value={target}
            onChange={(e) => setTarget(e.target.value as EscapeTarget)}
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
          >
            {ESCAPE_TARGETS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ConverterLayout
        input={
          <ToolEditor label="Input" value={input} onChange={setInput} minRows={14} />
        }
        center={
          <button
            onClick={() => {
              setMode((m) => (m === "escape" ? "unescape" : "escape"));
              setInput(output || input);
            }}
            className="my-2 flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-foreground-muted transition-colors hover:bg-surface-secondary"
            title="Swap"
            aria-label="Swap"
          >
            ⇄
          </button>
        }
        output={
          <ToolEditor
            label="Output"
            value={error ? "" : output}
            readOnly
            minRows={14}
            footer={error ? <span className="text-danger">{error}</span> : undefined}
            actions={
              <>
                <CopyButton size="sm" variant="ghost" value={output} />
                <SendToMenu source={definition} value={output} />
              </>
            }
          />
        }
      />
    </div>
  );
}

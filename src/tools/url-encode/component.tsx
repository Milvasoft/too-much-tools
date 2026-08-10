"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ConverterLayout } from "@/components/tool/ConverterLayout";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { decodeUrl, encodeUrl, type UrlEncodeScope } from "./logic";

type Mode = "encode" | "decode";

export default function UrlEncodeTool({ initialInput }: ToolComponentProps) {
  const [mode, setMode] = useState<Mode>("encode");
  const [scope, setScope] = useState<UrlEncodeScope>("component");
  const [input, setInput] = useState(initialInput ?? "");
  const definition = getDefinition("url-encode")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input) return { output: "", error: null as string | null };
    try {
      return {
        output:
          mode === "encode" ? encodeUrl(input, scope) : decodeUrl(input, scope),
        error: null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Failed." };
    }
  }, [input, mode, scope]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["encode", "decode"] as Mode[]).map((m) => (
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
          Scope
          <select
            value={scope}
            onChange={(e) => setScope(e.target.value as UrlEncodeScope)}
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
          >
            <option value="component">Component (encodeURIComponent)</option>
            <option value="full">Full URL (encodeURI)</option>
          </select>
        </label>
      </div>

      <ConverterLayout
        input={
          <ToolEditor
            label={mode === "encode" ? "Text" : "Encoded"}
            value={input}
            onChange={setInput}
            minRows={12}
            actions={
              <Button size="sm" variant="ghost" onClick={() => setInput("")}>
                Clear
              </Button>
            }
          />
        }
        output={
          <ToolEditor
            label={mode === "encode" ? "Encoded" : "Text"}
            value={error ? "" : output}
            readOnly
            minRows={12}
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

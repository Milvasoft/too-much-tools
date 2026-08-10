"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ConverterLayout } from "@/components/tool/ConverterLayout";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { decodeBase64, encodeBase64 } from "./logic";

type Mode = "encode" | "decode";

export default function Base64Tool({ initialInput }: ToolComponentProps) {
  const [mode, setMode] = useState<Mode>("encode");
  const [input, setInput] = useState(initialInput ?? "");
  const [urlSafe, setUrlSafe] = useState(false);
  const definition = getDefinition("base64")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input) return { output: "", error: null as string | null };
    try {
      return {
        output:
          mode === "encode"
            ? encodeBase64(input, { urlSafe })
            : decodeBase64(input),
        error: null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Failed." };
    }
  }, [input, mode, urlSafe]);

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

        {mode === "encode" && (
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            <input
              type="checkbox"
              checked={urlSafe}
              onChange={(e) => setUrlSafe(e.target.checked)}
            />
            URL-safe
          </label>
        )}
      </div>

      <ConverterLayout
        input={
          <ToolEditor
            label={mode === "encode" ? "Text" : "Base64"}
            value={input}
            onChange={setInput}
            placeholder={mode === "encode" ? "Text to encode…" : "Base64 to decode…"}
            minRows={14}
            actions={
              <Button size="sm" variant="ghost" onClick={() => setInput("")}>
                Clear
              </Button>
            }
          />
        }
        center={
          <button
            onClick={() => {
              setMode((m) => (m === "encode" ? "decode" : "encode"));
              setInput(output || input);
            }}
            className="my-2 flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-foreground-muted transition-colors hover:bg-surface-secondary"
            title="Swap direction"
            aria-label="Swap direction"
          >
            ⇄
          </button>
        }
        output={
          <ToolEditor
            label={mode === "encode" ? "Base64" : "Text"}
            value={error ? "" : output}
            readOnly
            minRows={14}
            footer={
              error ? <span className="text-danger">{error}</span> : undefined
            }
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

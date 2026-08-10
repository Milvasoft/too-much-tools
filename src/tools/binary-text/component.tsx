"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ConverterLayout } from "@/components/tool/ConverterLayout";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { binaryToText, textToBinary } from "./logic";

type Mode = "encode" | "decode";

export default function BinaryTextTool({ initialInput }: ToolComponentProps) {
  const [mode, setMode] = useState<Mode>("encode");
  const [input, setInput] = useState(initialInput ?? "Hi");
  const definition = getDefinition("binary-text")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      return {
        output: mode === "encode" ? textToBinary(input) : binaryToText(input),
        error: null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Failed." };
    }
  }, [input, mode]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["encode", "decode"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`h-8 px-3 text-sm font-medium transition-colors ${
                mode === m
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {m === "encode" ? "Text → Binary" : "Binary → Text"}
            </button>
          ))}
        </div>
      </div>

      <ConverterLayout
        input={
          <ToolEditor
            label={mode === "encode" ? "Text" : "Binary"}
            value={input}
            onChange={setInput}
            placeholder={
              mode === "encode" ? "Text to encode…" : "01001000 01101001…"
            }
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
            label={mode === "encode" ? "Binary" : "Text"}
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

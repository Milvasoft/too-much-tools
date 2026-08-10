"use client";

import { useEffect, useState } from "react";
import type { ToolDefinition } from "@/lib/tool-sdk";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ConverterLayout } from "@/components/tool/ConverterLayout";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { useWorkerTransform } from "@/lib/worker/useWorkerTransform";
import type { EditorLanguage } from "@/components/tool/editor/cmLanguages";

/** Request shape the optional converter worker receives. */
export interface BiConverterRequest {
  dir: "forward" | "backward";
  input: string;
}

export interface BiConverterProps {
  definition: ToolDefinition;
  leftLabel: string;
  rightLabel: string;
  leftLanguage?: EditorLanguage;
  rightLanguage?: EditorLanguage;
  /** left → right */
  forward: (text: string) => string;
  /** right → left */
  backward: (text: string) => string;
  example?: string;
  initialInput?: string;
  /**
   * Optional dedicated worker; when provided, large inputs are converted off
   * the main thread. The worker must handle a `BiConverterRequest`.
   */
  createWorker?: () => Worker;
}

/**
 * Generic two-way converter UI shared by JSON↔YAML/XML/CSV and similar tools.
 * Handles direction toggle, live conversion with error capture, swap, copy and
 * Send-To — so each converter tool only supplies its pure forward/backward
 * functions and labels.
 */
export function BiConverter({
  definition,
  leftLabel,
  rightLabel,
  leftLanguage,
  rightLanguage,
  forward,
  backward,
  example,
  initialInput,
  createWorker,
}: BiConverterProps) {
  const [dir, setDir] = useState<"forward" | "backward">("forward");
  const [input, setInput] = useState(initialInput ?? example ?? "");

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const inLabel = dir === "forward" ? leftLabel : rightLabel;
  const outLabel = dir === "forward" ? rightLabel : leftLabel;
  const inLang = dir === "forward" ? leftLanguage : rightLanguage;
  const outLang = dir === "forward" ? rightLanguage : leftLanguage;

  const { result, error } = useWorkerTransform<BiConverterRequest, string>({
    createWorker,
    buildRequest: () => ({ dir, input }),
    compute: (r) =>
      !r.input.trim() ? "" : r.dir === "forward" ? forward(r.input) : backward(r.input),
    size: input.length,
    deps: [input, dir],
  });
  const output = result ?? "";

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          <button
            onClick={() => setDir("forward")}
            className={`h-8 px-3 text-sm font-medium transition-colors ${
              dir === "forward"
                ? "bg-accent text-accent-foreground"
                : "bg-surface text-foreground-muted hover:bg-surface-secondary"
            }`}
          >
            {leftLabel} → {rightLabel}
          </button>
          <button
            onClick={() => setDir("backward")}
            className={`h-8 px-3 text-sm font-medium transition-colors ${
              dir === "backward"
                ? "bg-accent text-accent-foreground"
                : "bg-surface text-foreground-muted hover:bg-surface-secondary"
            }`}
          >
            {rightLabel} → {leftLabel}
          </button>
        </div>
        {example && (
          <Button size="sm" variant="ghost" onClick={() => setInput(example)}>
            Example
          </Button>
        )}
        <Button size="sm" variant="ghost" onClick={() => setInput("")}>
          Clear
        </Button>
      </div>

      <ConverterLayout
        input={
          <ToolEditor
            label={inLabel}
            value={input}
            onChange={setInput}
            language={inLang}
            lineNumbers
            minRows={18}
            footer={error ? <span className="text-danger">{error}</span> : undefined}
          />
        }
        center={
          <button
            onClick={() => {
              setDir((d) => (d === "forward" ? "backward" : "forward"));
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
            label={outLabel}
            value={error ? "" : output}
            readOnly
            language={outLang}
            lineNumbers
            minRows={18}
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

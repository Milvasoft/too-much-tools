"use client";

import { useEffect, useMemo, useState } from "react";
import { SplitGrid } from "@/components/tool/SplitGrid";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { validateConfig, type ValidatorMode } from "./logic";

const EXAMPLES: Record<ValidatorMode, string> = {
  yaml: "name: example\nitems:\n  - one\n  - two\n",
  "docker-compose": "services:\n  web:\n    image: nginx:latest\n    ports:\n      - '80:80'\n",
  kubernetes:
    "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 2\n",
};

const MODES: { id: ValidatorMode; label: string }[] = [
  { id: "yaml", label: "YAML" },
  { id: "docker-compose", label: "Docker Compose" },
  { id: "kubernetes", label: "Kubernetes" },
];

export default function ConfigValidatorTool({ initialInput }: ToolComponentProps) {
  const [mode, setMode] = useState<ValidatorMode>("docker-compose");
  const [input, setInput] = useState(initialInput ?? EXAMPLES["docker-compose"]);

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const report = useMemo(
    () => (input.trim() ? validateConfig(input, mode) : null),
    [input, mode],
  );

  return (
    <SplitGrid leftLabel="Input" rightLabel="Result">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <div className="inline-flex overflow-hidden rounded-md border border-border">
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setMode(m.id);
                  setInput(EXAMPLES[m.id]);
                }}
                className={`h-8 px-3 text-xs font-medium transition-colors ${
                  mode === m.id
                    ? "bg-accent text-accent-foreground"
                    : "bg-surface text-foreground-muted hover:bg-surface-secondary"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <ToolEditor label="Config" value={input} onChange={setInput} language="yaml" lineNumbers minRows={20} />
      </div>

      <div className="self-start">
        {report && (
          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <div
              className={`border-b border-border px-3 py-2 text-sm font-semibold ${
                report.valid ? "text-success" : "text-danger"
              }`}
            >
              {report.valid ? "✓ Valid" : `✗ ${report.errors.length} error(s)`}
            </div>
            <div className="max-h-[60vh] overflow-auto p-3 text-sm">
              {report.errors.map((e, i) => (
                <div key={`e${i}`} className="flex gap-2 py-0.5">
                  <span className="text-danger">✗</span>
                  <span className="text-foreground">{e}</span>
                </div>
              ))}
              {report.warnings.map((w, i) => (
                <div key={`w${i}`} className="flex gap-2 py-0.5">
                  <span className="text-warning">⚠</span>
                  <span className="text-foreground-muted">{w}</span>
                </div>
              ))}
              {report.valid && report.warnings.length === 0 && (
                <p className="text-foreground-muted">No issues found.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </SplitGrid>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ConverterLayout } from "@/components/tool/ConverterLayout";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { envToJson, jsonToEnv, type OutputFormat } from "./logic";

type Direction = "json-to-env" | "env-to-json";

const FORMATS: { id: OutputFormat; label: string }[] = [
  { id: "double-underscore", label: "Double underscore (__)" },
  { id: "colon", label: ".NET config (:)" },
  { id: "dotenv", label: ".env" },
  { id: "bash", label: "Bash export" },
  { id: "powershell", label: "PowerShell" },
  { id: "docker-compose", label: "Docker Compose" },
  { id: "k8s-configmap", label: "Kubernetes ConfigMap" },
];

const EXAMPLE = JSON.stringify(
  {
    ConnectionStrings: { Default: "Server=localhost;Database=test" },
    Jwt: { Issuer: "example", ExpirationMinutes: 60 },
    Features: { EnableCache: true },
    Cors: { Origins: ["https://a.com", "https://b.com"] },
  },
  null,
  2,
);

export default function AppsettingsEnvTool({ initialInput }: ToolComponentProps) {
  const [direction, setDirection] = useState<Direction>("json-to-env");
  const [format, setFormat] = useState<OutputFormat>("double-underscore");
  const [input, setInput] = useState(initialInput ?? EXAMPLE);
  const definition = getDefinition("appsettings-env")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      return {
        output:
          direction === "json-to-env"
            ? jsonToEnv(input, format)
            : envToJson(input),
        error: null,
      };
    } catch (e) {
      return {
        output: "",
        error: e instanceof Error ? e.message : "Conversion failed.",
      };
    }
  }, [input, direction, format]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          <button
            onClick={() => setDirection("json-to-env")}
            className={`h-8 px-3 text-sm font-medium transition-colors ${
              direction === "json-to-env"
                ? "bg-accent text-accent-foreground"
                : "bg-surface text-foreground-muted hover:bg-surface-secondary"
            }`}
          >
            JSON → Env
          </button>
          <button
            onClick={() => setDirection("env-to-json")}
            className={`h-8 px-3 text-sm font-medium transition-colors ${
              direction === "env-to-json"
                ? "bg-accent text-accent-foreground"
                : "bg-surface text-foreground-muted hover:bg-surface-secondary"
            }`}
          >
            Env → JSON
          </button>
        </div>

        {direction === "json-to-env" && (
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            Format
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as OutputFormat)}
              className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
            >
              {FORMATS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <ConverterLayout
        input={
          <ToolEditor
            label={direction === "json-to-env" ? "appsettings.json" : "Environment variables"}
            value={input}
            onChange={setInput}
            language={direction === "json-to-env" ? "json" : "text"}
            lineNumbers
            minRows={18}
            placeholder={
              direction === "json-to-env"
                ? "Paste appsettings.json…"
                : "Paste KEY__SUBKEY=value lines…"
            }
            actions={
              <>
                {direction === "json-to-env" && (
                  <Button size="sm" variant="ghost" onClick={() => setInput(EXAMPLE)}>
                    Example
                  </Button>
                )}
                <Button size="sm" variant="ghost" onClick={() => setInput("")}>
                  Clear
                </Button>
              </>
            }
          />
        }
        output={
          <ToolEditor
            label={direction === "json-to-env" ? "Environment variables" : "JSON"}
            value={error ? "" : output}
            readOnly
            language={direction === "env-to-json" ? "json" : "text"}
            lineNumbers
            minRows={18}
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

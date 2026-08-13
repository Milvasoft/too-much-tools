"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { SplitGrid } from "@/components/tool/SplitGrid";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { formatYaml, yamlToJson } from "./logic";

const EXAMPLE = `name:    Ada Lovelace
roles: [admin, user]
active: true
meta:
    since: 2024
    tags:
        - pioneer
        - mathematician
`;

type View = "formatted" | "json";

export default function YamlViewerTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? EXAMPLE);
  const [view, setView] = useState<View>("formatted");
  const [sortKeys, setSortKeys] = useState(false);
  const definition = getDefinition("yaml-viewer")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      return {
        output: view === "json" ? yamlToJson(input) : formatYaml(input, sortKeys),
        error: null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Invalid YAML" };
    }
  }, [input, view, sortKeys]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["formatted", "json"] as View[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`h-8 px-3 text-sm font-medium capitalize transition-colors ${
                view === v
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {v === "json" ? "As JSON" : "Formatted"}
            </button>
          ))}
        </div>
        {view === "formatted" && (
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => setSortKeys(e.target.checked)}
            />
            Sort keys
          </label>
        )}
        <Button size="sm" variant="ghost" onClick={() => setInput(EXAMPLE)}>
          Example
        </Button>
      </div>

      <SplitGrid leftLabel="YAML" rightLabel={view === "json" ? "JSON" : "Formatted YAML"}>
        <ToolEditor
          label="YAML"
          value={input}
          onChange={setInput}
          language="yaml"
          lineNumbers
          minRows={18}
          footer={error ? <span className="text-danger">{error}</span> : undefined}
        />
        <ToolEditor
          label={view === "json" ? "JSON" : "Formatted YAML"}
          value={error ? "" : output}
          readOnly
          language={view === "json" ? "json" : "yaml"}
          lineNumbers
          minRows={18}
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

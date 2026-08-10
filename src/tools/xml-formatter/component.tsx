"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { formatXml, minifyXml } from "./logic";

const EXAMPLE =
  '<note id="1"><to>Ada</to><from>Grace</from><body>Hello there</body></note>';

export default function XmlFormatterTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? EXAMPLE);
  const [mode, setMode] = useState<"format" | "minify">("format");
  const definition = getDefinition("xml-formatter")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      return { output: mode === "format" ? formatXml(input) : minifyXml(input), error: null };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Invalid XML" };
    }
  }, [input, mode]);

  return (
    <div>
      <div className="mb-3 flex items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["format", "minify"] as const).map((m) => (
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
        <Button size="sm" variant="ghost" onClick={() => setInput(EXAMPLE)}>
          Example
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <ToolEditor
          label="XML"
          value={input}
          onChange={setInput}
          language="xml"
          lineNumbers
          minRows={20}
          footer={error ? <span className="text-danger">{error}</span> : undefined}
        />
        <ToolEditor
          label="Output"
          value={error ? "" : output}
          readOnly
          language="xml"
          lineNumbers
          minRows={20}
          actions={
            <>
              <CopyButton size="sm" variant="ghost" value={output} />
              <SendToMenu source={definition} value={output} />
            </>
          }
        />
      </div>
    </div>
  );
}

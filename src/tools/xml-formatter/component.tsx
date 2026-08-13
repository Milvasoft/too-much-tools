"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { SplitGrid } from "@/components/tool/SplitGrid";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { formatXml, minifyXml, parseXmlTree, type XmlNode } from "./logic";
import { XmlTree } from "./XmlTree";

const EXAMPLE =
  '<note id="1"><to>Ada</to><from>Grace</from><body>Hello there</body></note>';

type View = "format" | "minify" | "tree";

export default function XmlFormatterTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? EXAMPLE);
  const [view, setView] = useState<View>("format");
  const definition = getDefinition("xml-formatter")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, tree, error } = useMemo(() => {
    if (!input.trim())
      return { output: "", tree: [] as XmlNode[], error: null as string | null };
    try {
      if (view === "tree") {
        return { output: "", tree: parseXmlTree(input), error: null };
      }
      return {
        output: view === "format" ? formatXml(input) : minifyXml(input),
        tree: [] as XmlNode[],
        error: null,
      };
    } catch (e) {
      return {
        output: "",
        tree: [] as XmlNode[],
        error: e instanceof Error ? e.message : "Invalid XML",
      };
    }
  }, [input, view]);

  return (
    <div>
      <div className="mb-3 flex items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["format", "minify", "tree"] as View[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`h-8 px-3 text-sm font-medium capitalize transition-colors ${
                view === v
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
        <Button size="sm" variant="ghost" onClick={() => setInput(EXAMPLE)}>
          Example
        </Button>
      </div>

      <SplitGrid leftLabel="XML" rightLabel={view === "tree" ? "Tree" : "Output"}>
        <ToolEditor
          label="XML"
          value={input}
          onChange={setInput}
          language="xml"
          lineNumbers
          minRows={20}
          footer={error ? <span className="text-danger">{error}</span> : undefined}
        />

        {view === "tree" ? (
          <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-surface">
            <div className="flex h-9 shrink-0 items-center border-b border-border bg-surface-secondary px-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
                Tree
              </span>
            </div>
            <div className="min-h-0 flex-1 overflow-auto p-2">
              {error ? (
                <p className="px-2 py-1 text-sm text-danger">{error}</p>
              ) : tree.length === 0 ? (
                <p className="px-2 py-1 text-sm text-foreground-muted">No elements.</p>
              ) : (
                <XmlTree nodes={tree} />
              )}
            </div>
          </div>
        ) : (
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
        )}
      </SplitGrid>
    </div>
  );
}

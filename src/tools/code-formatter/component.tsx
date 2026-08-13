"use client";

import { useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { SplitGrid } from "@/components/tool/SplitGrid";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { formatCode, FORMATTER_LANGS, type FormatterLang } from "./logic";

const EXAMPLES: Partial<Record<FormatterLang, string>> = {
  javascript: "const x={a:1,b:[1,2,3]};function f(y){return y*2}",
  css: "body{margin:0;color:red;font-size:14px}.a,.b{display:flex}",
  json: '{"a":1,"b":[1,2,3],"c":{"d":true}}',
};

export default function CodeFormatterTool({ initialInput }: ToolComponentProps) {
  const [lang, setLang] = useState<FormatterLang>("javascript");
  const [input, setInput] = useState(initialInput ?? EXAMPLES.javascript ?? "");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const definition = getDefinition("code-formatter")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  useEffect(() => {
    let cancelled = false;
    if (!input.trim()) {
      setOutput("");
      setError(null);
      return;
    }
    formatCode(input, lang)
      .then((r) => {
        if (!cancelled) {
          setOutput(r);
          setError(null);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setOutput("");
          setError(e instanceof Error ? e.message : "Could not format.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [input, lang]);

  const editorLang = FORMATTER_LANGS[lang].editor;

  return (
    <div>
      <div className="mb-3 flex items-center gap-3">
        <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
          Language
          <select
            value={lang}
            onChange={(e) => {
              const l = e.target.value as FormatterLang;
              setLang(l);
              if (EXAMPLES[l]) setInput(EXAMPLES[l]!);
            }}
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
          >
            {(Object.keys(FORMATTER_LANGS) as FormatterLang[]).map((l) => (
              <option key={l} value={l}>
                {FORMATTER_LANGS[l].label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <SplitGrid leftLabel="Input" rightLabel="Formatted">
        <ToolEditor
          label="Input"
          value={input}
          onChange={setInput}
          language={editorLang}
          lineNumbers
          minRows={20}
          footer={error ? <span className="text-danger">{error}</span> : undefined}
        />
        <ToolEditor
          label="Formatted"
          value={error ? "" : output}
          readOnly
          language={editorLang}
          lineNumbers
          minRows={20}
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

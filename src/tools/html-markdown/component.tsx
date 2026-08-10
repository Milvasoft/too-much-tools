"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ConverterLayout } from "@/components/tool/ConverterLayout";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { htmlToMarkdown } from "./logic";

const EXAMPLE =
  '<h1>Title</h1>\n<p>Some <strong>bold</strong> and <a href="https://toomuch.tools">a link</a>.</p>\n<ul><li>one</li><li>two</li></ul>';

export default function HtmlMarkdownTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? EXAMPLE);
  const definition = getDefinition("html-markdown")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      return { output: htmlToMarkdown(input), error: null };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Failed." };
    }
  }, [input]);

  return (
    <ConverterLayout
      input={
        <ToolEditor
          label="HTML"
          value={input}
          onChange={setInput}
          language="xml"
          lineNumbers
          minRows={18}
          footer={error ? <span className="text-danger">{error}</span> : undefined}
          actions={
            <Button size="sm" variant="ghost" onClick={() => setInput(EXAMPLE)}>
              Example
            </Button>
          }
        />
      }
      output={
        <ToolEditor
          label="Markdown"
          value={output}
          readOnly
          language="markdown"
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
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ConverterLayout } from "@/components/tool/ConverterLayout";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { sqlToJson } from "./logic";

const EXAMPLE =
  "INSERT INTO users (id, name, active) VALUES\n  (1, 'Ada', true),\n  (2, 'Grace', false);";

export default function SqlToJsonTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? EXAMPLE);
  const definition = getDefinition("sql-to-json")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      return { output: sqlToJson(input), error: null };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Failed." };
    }
  }, [input]);

  return (
    <ConverterLayout
      input={
        <ToolEditor
          label="SQL (INSERT statements)"
          value={input}
          onChange={setInput}
          language="sql"
          lineNumbers
          minRows={20}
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
          label="JSON"
          value={error ? "" : output}
          readOnly
          language="json"
          lineNumbers
          minRows={20}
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

"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { textToNato } from "./logic";

export default function TextToNatoTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "Too Much Tools");
  const [newline, setNewline] = useState(false);
  const definition = getDefinition("text-to-nato")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const output = useMemo(
    () => textToNato(input, newline ? "\n" : " "),
    [input, newline],
  );

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <ToolEditor
        label="Text"
        value={input}
        onChange={setInput}
        minRows={12}
        actions={
          <Button size="sm" variant="ghost" onClick={() => setInput("")}>
            Clear
          </Button>
        }
      />
      <ToolEditor
        label="NATO"
        value={output}
        readOnly
        minRows={12}
        actions={
          <>
            <label className="mr-1 flex items-center gap-1 text-xs text-foreground-muted">
              <input
                type="checkbox"
                checked={newline}
                onChange={(e) => setNewline(e.target.checked)}
              />
              One per line
            </label>
            <CopyButton size="sm" variant="ghost" value={output} />
            <SendToMenu source={definition} value={output} />
          </>
        }
      />
    </div>
  );
}

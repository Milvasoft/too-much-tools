"use client";

import { useEffect, useMemo, useState } from "react";
import { SplitGrid } from "@/components/tool/SplitGrid";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { dockerRunToCompose } from "./logic";

const EXAMPLE =
  "docker run -d --name web -p 8080:80 -e NODE_ENV=production -v ./data:/app/data --restart unless-stopped nginx:alpine";

export default function DockerRunToComposeTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? EXAMPLE);
  const definition = getDefinition("docker-run-to-compose")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      return { output: dockerRunToCompose(input), error: null };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Could not parse." };
    }
  }, [input]);

  return (
    <SplitGrid leftLabel="docker run" rightLabel="compose">
      <ToolEditor
        label="docker run command"
        value={input}
        onChange={setInput}
        minRows={16}
        actions={
          <Button size="sm" variant="ghost" onClick={() => setInput(EXAMPLE)}>
            Example
          </Button>
        }
        footer={error ? <span className="text-danger">{error}</span> : undefined}
      />
      <ToolEditor
        label="docker-compose.yml"
        value={error ? "" : output}
        readOnly
        language="yaml"
        lineNumbers
        minRows={16}
        actions={
          <>
            <CopyButton size="sm" variant="ghost" value={output} />
            <SendToMenu source={definition} value={output} />
          </>
        }
      />
    </SplitGrid>
  );
}

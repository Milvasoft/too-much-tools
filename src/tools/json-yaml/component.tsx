"use client";

import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { BiConverter } from "@/components/tool/BiConverter";
import { jsonToYaml, yamlToJson } from "./logic";

const EXAMPLE = JSON.stringify(
  { name: "Ada", roles: ["admin", "user"], active: true, meta: { since: 2024 } },
  null,
  2,
);

export default function JsonYamlTool({ initialInput }: ToolComponentProps) {
  return (
    <BiConverter
      definition={getDefinition("json-yaml")!}
      leftLabel="JSON"
      rightLabel="YAML"
      leftLanguage="json"
      rightLanguage="yaml"
      forward={jsonToYaml}
      backward={yamlToJson}
      example={EXAMPLE}
      initialInput={initialInput}
      createWorker={() => new Worker(new URL("./worker.ts", import.meta.url))}
    />
  );
}

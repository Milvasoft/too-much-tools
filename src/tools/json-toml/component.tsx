"use client";

import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { BiConverter } from "@/components/tool/BiConverter";
import { jsonToToml, tomlToJson } from "./logic";

const EXAMPLE = JSON.stringify(
  {
    title: "Too Much Tools",
    owner: { name: "Ada", roles: ["admin", "user"] },
    server: { host: "localhost", ports: [80, 443], enabled: true },
  },
  null,
  2,
);

export default function JsonTomlTool({ initialInput }: ToolComponentProps) {
  return (
    <BiConverter
      definition={getDefinition("json-toml")!}
      leftLabel="JSON"
      rightLabel="TOML"
      leftLanguage="json"
      forward={jsonToToml}
      backward={tomlToJson}
      example={EXAMPLE}
      initialInput={initialInput}
    />
  );
}

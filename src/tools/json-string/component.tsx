"use client";

import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { BiConverter } from "@/components/tool/BiConverter";
import { jsonToString, stringToJson } from "./logic";

const EXAMPLE = JSON.stringify({ name: "Ada", roles: ["admin"], active: true }, null, 2);

export default function JsonStringTool({ initialInput }: ToolComponentProps) {
  return (
    <BiConverter
      definition={getDefinition("json-string")!}
      leftLabel="JSON"
      rightLabel="String"
      leftLanguage="json"
      forward={jsonToString}
      backward={(s) => stringToJson(s)}
      example={EXAMPLE}
      initialInput={initialInput}
    />
  );
}

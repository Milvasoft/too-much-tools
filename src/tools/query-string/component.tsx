"use client";

import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { BiConverter } from "@/components/tool/BiConverter";
import { buildQueryString, parseQueryString } from "./logic";

const EXAMPLE = JSON.stringify(
  { q: "hello world", page: 2, tags: ["new", "featured"] },
  null,
  2,
);

export default function QueryStringTool({ initialInput }: ToolComponentProps) {
  return (
    <BiConverter
      definition={getDefinition("query-string")!}
      leftLabel="JSON"
      rightLabel="Query String"
      leftLanguage="json"
      forward={buildQueryString}
      backward={(s) => parseQueryString(s)}
      example={EXAMPLE}
      initialInput={initialInput}
    />
  );
}

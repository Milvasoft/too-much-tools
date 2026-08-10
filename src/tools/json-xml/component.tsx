"use client";

import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { BiConverter } from "@/components/tool/BiConverter";
import { jsonToXml, xmlToJson } from "./logic";

const EXAMPLE = JSON.stringify(
  { note: { "@_id": 1, to: "Ada", from: "Grace", body: "Hello" } },
  null,
  2,
);

export default function JsonXmlTool({ initialInput }: ToolComponentProps) {
  return (
    <BiConverter
      definition={getDefinition("json-xml")!}
      leftLabel="JSON"
      rightLabel="XML"
      leftLanguage="json"
      rightLanguage="xml"
      forward={jsonToXml}
      backward={xmlToJson}
      example={EXAMPLE}
      initialInput={initialInput}
      createWorker={() => new Worker(new URL("./worker.ts", import.meta.url))}
    />
  );
}

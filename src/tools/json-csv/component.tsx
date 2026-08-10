"use client";

import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { BiConverter } from "@/components/tool/BiConverter";
import { csvToJson, jsonToCsv } from "./logic";

const EXAMPLE = JSON.stringify(
  [
    { id: 1, name: "Ada", active: true },
    { id: 2, name: "Grace", active: false },
  ],
  null,
  2,
);

export default function JsonCsvTool({ initialInput }: ToolComponentProps) {
  return (
    <BiConverter
      definition={getDefinition("json-csv")!}
      leftLabel="JSON"
      rightLabel="CSV"
      leftLanguage="json"
      forward={jsonToCsv}
      backward={csvToJson}
      example={EXAMPLE}
      initialInput={initialInput}
      createWorker={() => new Worker(new URL("./worker.ts", import.meta.url))}
    />
  );
}

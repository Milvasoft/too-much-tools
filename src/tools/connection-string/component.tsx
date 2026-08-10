"use client";

import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { BiConverter } from "@/components/tool/BiConverter";
import { connectionStringToJson, jsonToConnectionString } from "./logic";

const EXAMPLE =
  "Server=localhost;Database=AppDb;User Id=sa;Password=Str0ng!;TrustServerCertificate=True";

export default function ConnectionStringTool({ initialInput }: ToolComponentProps) {
  return (
    <BiConverter
      definition={getDefinition("connection-string")!}
      leftLabel="Connection String"
      rightLabel="JSON"
      rightLanguage="json"
      forward={(s) => connectionStringToJson(s)}
      backward={jsonToConnectionString}
      example={EXAMPLE}
      initialInput={initialInput}
    />
  );
}

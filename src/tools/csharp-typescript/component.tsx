"use client";

import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { BiConverter } from "@/components/tool/BiConverter";
import { csharpToTypeScript, typeScriptToCsharp } from "./logic";

const EXAMPLE_CS = `public class User
{
    public string Name { get; set; }
    public int Age { get; set; }
    public List<string> Roles { get; set; }
    public DateTime CreatedAt { get; set; }
}`;

export default function CsharpTypeScriptTool({ initialInput }: ToolComponentProps) {
  return (
    <BiConverter
      definition={getDefinition("csharp-typescript")!}
      leftLabel="C#"
      rightLabel="TypeScript"
      forward={csharpToTypeScript}
      backward={typeScriptToCsharp}
      example={EXAMPLE_CS}
      initialInput={initialInput}
    />
  );
}

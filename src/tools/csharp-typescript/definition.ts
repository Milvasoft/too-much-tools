import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "csharp-typescript",
  name: "C# ↔ TypeScript",
  description:
    "Generate TypeScript interfaces from C# models and C# classes from TypeScript — locally.",
  category: "dotnet",
  keywords: [
    "csharp",
    "c#",
    "typescript",
    "ts",
    "interface",
    "model",
    "dto",
    "convert",
    "frontend",
  ],
  tags: ["converter", "dotnet"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

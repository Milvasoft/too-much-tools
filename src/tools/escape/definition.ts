import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "escape",
  name: "Escape / Unescape",
  description:
    "Escape or unescape text for C# strings, JSON, regex, URLs and HTML — locally.",
  category: "dotnet",
  keywords: [
    "escape",
    "unescape",
    "csharp",
    "c#",
    "json",
    "regex",
    "url",
    "html",
    "entities",
    "backslash",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "text-to-unicode",
  name: "Text to Unicode",
  description:
    "Convert text to Unicode escapes (\\uXXXX, U+, HTML entities) and back, locally.",
  category: "text",
  keywords: [
    "unicode",
    "escape",
    "codepoint",
    "\\u",
    "u+",
    "entity",
    "html",
    "encode",
    "decode",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

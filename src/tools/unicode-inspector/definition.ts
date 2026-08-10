import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "unicode-inspector",
  name: "ASCII / Unicode Inspector",
  description:
    "Inspect each character: code point, UTF-8/UTF-16 bytes and HTML entity — locally.",
  category: "devutils",
  keywords: [
    "unicode",
    "ascii",
    "codepoint",
    "utf-8",
    "utf-16",
    "character",
    "entity",
    "hex",
    "inspect",
  ],
  tags: ["reference"],
  execution: "local",
  inputType: "text",
});

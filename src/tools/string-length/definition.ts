import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "string-length",
  name: "String Length & Stats",
  description:
    "Count characters, words, lines and UTF-8 bytes in text — computed locally.",
  category: "text",
  keywords: ["length", "count", "characters", "words", "bytes", "size", "lines"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

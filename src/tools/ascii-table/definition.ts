import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "ascii-table",
  name: "ASCII Table",
  description:
    "Browse the full ASCII table with decimal, hex, octal and binary codes — locally.",
  category: "devutils",
  keywords: [
    "ascii",
    "table",
    "chart",
    "character",
    "code",
    "dec",
    "hex",
    "octal",
    "binary",
    "control",
    "reference",
    "charcode",
  ],
  tags: ["reference"],
  execution: "local",
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "number-base",
  name: "Number Base Converter",
  description:
    "Convert integers between hex, decimal, binary, octal and any base (2–36) — locally.",
  category: "devutils",
  keywords: [
    "base",
    "radix",
    "hex",
    "hexadecimal",
    "decimal",
    "binary",
    "octal",
    "number",
    "convert",
    "converter",
    "0x",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

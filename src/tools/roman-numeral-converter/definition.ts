import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "roman-numeral-converter",
  name: "Roman Numeral Converter",
  description: "Convert between integers (1–3999) and Roman numerals, locally.",
  category: "devutils",
  keywords: ["roman", "numeral", "number", "convert", "converter", "latin", "arabic"],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

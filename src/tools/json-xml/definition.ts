import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "json-xml",
  name: "JSON ↔ XML",
  description: "Convert JSON to XML and XML back to JSON — locally, both ways.",
  category: "json",
  keywords: ["json", "xml", "convert", "soap", "parse"],
  tags: ["converter", "formatter"],
  execution: "local",
  inputType: "json",
  outputType: "xml",
});

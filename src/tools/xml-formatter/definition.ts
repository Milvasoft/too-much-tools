import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "xml-formatter",
  name: "XML Formatter",
  description: "Pretty-print or minify XML, with validation — all local.",
  category: "data",
  keywords: ["xml", "format", "beautify", "prettify", "minify", "viewer", "soap"],
  tags: ["formatter"],
  execution: "local",
  inputType: "xml",
  outputType: "xml",
});

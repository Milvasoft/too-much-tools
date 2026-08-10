import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "json-yaml",
  name: "JSON ↔ YAML",
  description: "Convert JSON to YAML and YAML back to JSON — locally, both ways.",
  category: "json",
  keywords: ["json", "yaml", "yml", "convert", "config"],
  tags: ["converter", "formatter"],
  execution: "local",
  inputType: "json",
  outputType: "yaml",
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "yaml-toml",
  name: "YAML ↔ TOML",
  description: "Convert YAML to TOML and TOML back to YAML, locally.",
  category: "data",
  keywords: ["yaml", "toml", "convert", "converter", "config"],
  tags: ["converter"],
  execution: "local",
  inputType: "yaml",
  outputType: "toml",
});

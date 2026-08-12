import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "json-toml",
  name: "JSON ↔ TOML",
  description: "Convert JSON to TOML and TOML back to JSON, locally.",
  category: "data",
  keywords: ["json", "toml", "convert", "converter", "config", "cargo"],
  tags: ["converter"],
  execution: "local",
  inputType: "json",
  outputType: "toml",
});

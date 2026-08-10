import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "json-schema",
  name: "JSON Schema",
  description:
    "Generate a JSON Schema from sample JSON, or validate JSON against a schema — locally.",
  category: "json",
  keywords: ["json", "schema", "generate", "validate", "ajv", "draft-07", "validator"],
  tags: ["generator", "validator"],
  execution: "local",
  inputType: "json",
  outputType: "json",
});

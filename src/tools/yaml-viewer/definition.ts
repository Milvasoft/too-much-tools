import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "yaml-viewer",
  name: "YAML Viewer & Formatter",
  description:
    "Validate and pretty-print YAML, optionally sort keys, or view it as JSON, locally.",
  category: "data",
  keywords: [
    "yaml",
    "viewer",
    "format",
    "prettify",
    "validate",
    "lint",
    "beautify",
    "sort",
    "json",
  ],
  tags: ["formatter"],
  execution: "local",
  inputType: "yaml",
  outputType: "yaml",
});

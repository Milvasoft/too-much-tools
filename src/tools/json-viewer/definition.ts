import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "json-viewer",
  name: "JSON Viewer & Beautifier",
  description:
    "Format, minify, sort and validate JSON locally, with precise error locations.",
  category: "json",
  keywords: [
    "json",
    "beautify",
    "format",
    "pretty",
    "minify",
    "validate",
    "viewer",
    "prettify",
  ],
  execution: "local",
  inputType: "json",
  outputType: "json",
  popular: true,
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "query-string",
  name: "Query String Builder",
  description:
    "Build a URL query string from JSON parameters and parse one back to JSON — locally.",
  category: "web",
  keywords: ["query", "querystring", "url", "params", "parameters", "build", "parse"],
  tags: ["converter"],
  execution: "local",
  inputType: "json",
  outputType: "text",
});

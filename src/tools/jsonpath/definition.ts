import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "jsonpath",
  name: "JSONPath Tester",
  description:
    "Run JSONPath queries against a JSON document and inspect the matches — locally.",
  category: "json",
  keywords: ["json", "jsonpath", "query", "path", "filter", "xpath", "select"],
  tags: ["query"],
  execution: "local",
  inputType: "json",
  outputType: "json",
});

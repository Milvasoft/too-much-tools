import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "url-parser",
  name: "URL Parser",
  description:
    "Break a URL into protocol, host, path, query parameters and fragment — locally.",
  category: "web",
  keywords: ["url", "uri", "parse", "query", "params", "querystring", "host", "path"],
  tags: ["parser"],
  execution: "local",
  inputType: "url",
  outputType: "json",
});

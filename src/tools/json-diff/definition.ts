import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "json-diff",
  name: "JSON Diff",
  description:
    "Structurally compare two JSON documents and see added, removed and changed values — locally.",
  category: "json",
  keywords: ["json", "diff", "compare", "difference", "changes", "patch"],
  tags: ["converter"],
  execution: "local",
  inputType: "json",
  outputType: "json",
});

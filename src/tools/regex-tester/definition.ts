import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "regex-tester",
  name: "Regex Tester",
  description:
    "Test JavaScript regular expressions against sample text with live matches, groups and replace.",
  category: "devutils",
  keywords: ["regex", "regexp", "regular expression", "match", "pattern", "replace"],
  execution: "local",
  inputType: "text",
  outputType: "text",
  popular: true,
});

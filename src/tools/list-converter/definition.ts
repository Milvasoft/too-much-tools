import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "list-converter",
  name: "List Converter",
  description:
    "Sort, dedupe, trim, re-case and wrap a list of lines, then join them, locally.",
  category: "text",
  keywords: [
    "list",
    "lines",
    "sort",
    "dedupe",
    "unique",
    "prefix",
    "suffix",
    "trim",
    "reverse",
    "join",
    "column",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

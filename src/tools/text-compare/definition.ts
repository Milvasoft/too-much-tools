import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "text-compare",
  name: "Text Compare",
  description:
    "Diff two blocks of text side by side, locally — with whitespace and case options.",
  category: "text",
  keywords: ["diff", "compare", "difference", "text", "merge", "changes"],
  execution: "local",
  inputType: "text",
  outputType: "text",
  popular: true,
});

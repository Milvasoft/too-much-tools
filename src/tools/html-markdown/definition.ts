import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "html-markdown",
  name: "HTML → Markdown",
  description: "Convert HTML into clean Markdown — locally in your browser.",
  category: "text",
  keywords: ["html", "markdown", "convert", "turndown", "md"],
  tags: ["converter"],
  execution: "local",
  inputType: "html",
  outputType: "markdown",
});

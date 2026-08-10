import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "markdown-viewer",
  name: "Markdown Viewer",
  description:
    "Write Markdown and preview sanitized HTML side by side — rendered locally and safely.",
  category: "text",
  keywords: ["markdown", "md", "preview", "html", "render", "readme", "gfm"],
  execution: "local",
  inputType: "markdown",
  outputType: "html",
});

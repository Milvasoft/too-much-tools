import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "code-formatter",
  name: "Code Formatter",
  description:
    "Format JavaScript, TypeScript, CSS, SCSS, HTML, JSON, YAML and Markdown with Prettier — locally.",
  category: "web",
  keywords: [
    "prettier",
    "format",
    "beautify",
    "css",
    "html",
    "javascript",
    "typescript",
    "scss",
    "less",
    "code",
  ],
  tags: ["formatter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
  popular: true,
});

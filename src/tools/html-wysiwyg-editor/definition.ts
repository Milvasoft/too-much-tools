import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "html-wysiwyg-editor",
  name: "HTML WYSIWYG Editor",
  description:
    "Write rich text with a toolbar and get clean HTML out, locally.",
  category: "web",
  keywords: [
    "html",
    "wysiwyg",
    "editor",
    "rich text",
    "contenteditable",
    "formatting",
    "generate",
  ],
  tags: ["editor"],
  execution: "local",
  outputType: "html",
});

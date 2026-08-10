import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "lorem-ipsum",
  name: "Lorem Ipsum Generator",
  description: "Generate placeholder text — words, sentences or paragraphs — locally.",
  category: "text",
  keywords: ["lorem", "ipsum", "placeholder", "dummy", "filler", "text", "generator"],
  tags: ["generator"],
  execution: "local",
  outputType: "text",
});

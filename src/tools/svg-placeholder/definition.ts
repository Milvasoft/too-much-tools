import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "svg-placeholder",
  name: "SVG Placeholder Generator",
  description:
    "Generate lightweight placeholder images as inline SVG or a data URI, locally.",
  category: "images",
  keywords: [
    "svg",
    "placeholder",
    "image",
    "mock",
    "dummy",
    "data uri",
    "generator",
  ],
  tags: ["generator"],
  execution: "local",
  outputType: "image",
});

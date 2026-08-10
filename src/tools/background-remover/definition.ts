import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "background-remover",
  name: "Background Remover (color)",
  description:
    "Make a solid/near-solid background transparent by color, with tolerance and soft edges — locally.",
  category: "images",
  keywords: [
    "background",
    "remove",
    "transparent",
    "chroma",
    "chroma key",
    "cutout",
    "png",
    "color key",
  ],
  tags: ["image"],
  execution: "local",
  inputType: "image",
  outputType: "image",
  popular: true,
});

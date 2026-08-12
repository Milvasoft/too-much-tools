import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "color-converter",
  name: "Color Converter",
  description:
    "Convert colors between hex, rgb(a) and hsl(a), with a live swatch, locally.",
  category: "web",
  keywords: [
    "color",
    "colour",
    "hex",
    "rgb",
    "rgba",
    "hsl",
    "hsla",
    "convert",
    "converter",
    "css",
    "swatch",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "image-compressor",
  name: "Image Compressor",
  description:
    "Resize and compress images to JPEG/WebP/PNG in your browser — nothing is uploaded.",
  category: "images",
  keywords: ["image", "compress", "resize", "optimize", "jpeg", "webp", "png", "shrink"],
  tags: ["image"],
  execution: "local",
  inputType: "image",
  outputType: "image",
  popular: true,
});

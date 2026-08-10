import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "qr-generator",
  name: "QR Code Generator",
  description:
    "Generate a QR code from text or a URL, with color and error-correction options — locally.",
  category: "images",
  keywords: ["qr", "qr code", "generator", "url", "barcode", "encode", "png", "svg"],
  tags: ["image", "generator"],
  execution: "local",
  inputType: "text",
  outputType: "image",
  popular: true,
});

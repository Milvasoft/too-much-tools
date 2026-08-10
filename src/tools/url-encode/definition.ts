import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "url-encode",
  name: "URL Encode / Decode",
  description:
    "Percent-encode or decode text and URLs, component-wise or whole — all local.",
  category: "web",
  keywords: ["url", "uri", "encode", "decode", "percent", "escape", "querystring"],
  tags: ["converter", "encoding"],
  execution: "local",
  inputType: "text",
  outputType: "url",
});

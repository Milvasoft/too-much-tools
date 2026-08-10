import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "base64",
  name: "Base64 Encode / Decode",
  description:
    "Encode text to Base64 or decode Base64 back to text, with URL-safe support — all local.",
  category: "encoding",
  keywords: ["base64", "encode", "decode", "b64", "url-safe", "atob", "btoa"],
  execution: "local",
  inputType: "text",
  outputType: "base64",
  popular: true,
});

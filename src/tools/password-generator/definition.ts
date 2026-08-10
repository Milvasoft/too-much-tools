import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "password-generator",
  name: "Password & Key Generator",
  description:
    "Generate strong random passwords and encryption keys (hex/base64) in your browser.",
  category: "security",
  keywords: [
    "password",
    "key",
    "generator",
    "random",
    "secret",
    "encryption key",
    "token",
    "entropy",
  ],
  tags: ["generator", "security"],
  execution: "local",
  outputType: "text",
  popular: true,
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "rsa-keygen",
  name: "RSA Key Generator",
  description:
    "Generate an RSA public/private key pair in PEM format, in your browser via Web Crypto.",
  category: "security",
  keywords: ["rsa", "key", "keypair", "pem", "public key", "private key", "generate"],
  tags: ["generator", "security"],
  execution: "local",
  outputType: "text",
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "aes",
  name: "AES Encrypt / Decrypt",
  description:
    "Encrypt or decrypt text with AES-256-GCM and a passphrase (PBKDF2) — all local.",
  category: "security",
  keywords: ["aes", "encrypt", "decrypt", "gcm", "pbkdf2", "cipher", "symmetric"],
  tags: ["security"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

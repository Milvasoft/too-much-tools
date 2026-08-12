import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "bcrypt-tool",
  name: "Bcrypt Hash & Verify",
  description:
    "Hash a password with bcrypt at a chosen cost, or verify one against a hash, locally.",
  category: "security",
  keywords: [
    "bcrypt",
    "hash",
    "password",
    "verify",
    "salt",
    "cost",
    "rounds",
    "compare",
  ],
  tags: ["security"],
  execution: "local",
});

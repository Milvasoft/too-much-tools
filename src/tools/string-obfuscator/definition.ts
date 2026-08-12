import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "string-obfuscator",
  name: "String Obfuscator",
  description:
    "Mask the middle of a string (secrets, emails, tokens) keeping a few visible chars, locally.",
  category: "text",
  keywords: [
    "obfuscate",
    "mask",
    "redact",
    "hide",
    "secret",
    "censor",
    "star",
    "asterisk",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

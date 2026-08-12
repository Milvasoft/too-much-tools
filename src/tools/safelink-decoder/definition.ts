import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "safelink-decoder",
  name: "SafeLink Decoder",
  description:
    "Unwrap Outlook SafeLinks and similar redirect URLs to reveal the real destination, locally.",
  category: "web",
  keywords: [
    "safelink",
    "safe link",
    "outlook",
    "atp",
    "redirect",
    "unwrap",
    "decode",
    "url",
    "phishing",
  ],
  tags: ["parser"],
  execution: "local",
  inputType: "url",
  outputType: "url",
});

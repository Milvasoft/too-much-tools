import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "smart-paste",
  name: "Smart Paste",
  description:
    "Paste anything — it detects the format (JWT, JSON, SQL, XML…) and sends it to the right tool.",
  category: "devutils",
  keywords: [
    "smart",
    "paste",
    "detect",
    "identify",
    "auto",
    "recognize",
    "what is this",
    "format",
  ],
  tags: ["reference"],
  execution: "local",
  inputType: "text",
  popular: true,
});

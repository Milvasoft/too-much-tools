import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "emoji-picker",
  name: "Emoji Picker",
  description:
    "Search emojis by name and copy the character, or its code points, locally.",
  category: "text",
  keywords: [
    "emoji",
    "picker",
    "search",
    "unicode",
    "smiley",
    "symbol",
    "copy",
  ],
  tags: ["reference"],
  execution: "local",
});

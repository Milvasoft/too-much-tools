import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "ascii-text-drawer",
  name: "ASCII Art Text",
  description:
    "Turn text into ASCII-art banners with a choice of figlet fonts, locally.",
  category: "text",
  keywords: [
    "ascii",
    "art",
    "figlet",
    "banner",
    "text",
    "font",
    "big text",
    "drawer",
  ],
  tags: ["generator"],
  execution: "local",
  inputType: "text",
});

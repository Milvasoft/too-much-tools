import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "slugify-string",
  name: "Slugify String",
  description:
    "Turn text into a clean, URL-safe slug, stripping accents and punctuation, locally.",
  category: "web",
  keywords: ["slug", "slugify", "url", "permalink", "kebab", "seo", "diacritics"],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

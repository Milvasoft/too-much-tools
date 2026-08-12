import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "meta-tag-generator",
  name: "Meta Tag Generator",
  description:
    "Generate SEO, OpenGraph and Twitter meta tags from a few fields, locally.",
  category: "web",
  keywords: [
    "meta",
    "tag",
    "seo",
    "opengraph",
    "og",
    "twitter",
    "social",
    "head",
    "generator",
  ],
  tags: ["generator"],
  execution: "local",
  outputType: "html",
});

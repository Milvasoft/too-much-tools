import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "Meta Tag Generator (SEO, OG, Twitter)",
  metaDescription:
    "Fill in title, description, URL and image once and get copy-paste HTML for SEO, OpenGraph and Twitter Card meta tags, generated locally as you type.",
  heading: "Generate the meta tags for your page head in one pass",
  intro:
    "This tool takes title, description, URL, image, site name, OG type, theme color and Twitter handle from a form and renders the matching <title>, <meta name>, og: and twitter: tags as HTML you paste into your document head. It saves you from re-typing the same values across three tag families and getting one out of sync. Because it only assembles strings you typed, nothing is fetched or validated against a live page.",
  steps: [
    "Fill in Title and Description first, both feed the SEO tags, OpenGraph and Twitter Card fields at once.",
    "Add the canonical URL and an absolute Image URL so og:url and og:image resolve correctly when a page is shared.",
    "Set Site name, OG type and Theme color if they differ from the defaults shown in the placeholders.",
    "Add a Twitter @site handle if you want twitter:site populated alongside the auto-selected card type.",
    "Copy the generated HTML block or use Send To to move it into another tool.",
  ],
  notes: [
    "The Twitter card type defaults to summary_large_image automatically once you fill in an image URL, and is left out entirely if you leave both twitter card and image blank, matching how Twitter falls back to OpenGraph tags.",
    "Values are HTML-escaped before insertion (ampersands, quotes and angle brackets), but the tool does not check title or description length against Google's typical truncation points, so keep titles under roughly 60 characters and descriptions under roughly 160 if you care about how they render in search results.",
  ],
  faq: [
    {
      question: "What image size should I use for og:image?",
      answer:
        "1200x630 pixels is the common recommendation for OpenGraph images so they crop well on Facebook, LinkedIn and Slack previews; this tool accepts any URL you paste but does not resize or validate the image itself.",
    },
    {
      question: "Do meta tags actually improve my search ranking?",
      answer:
        "No, title and description tags influence how a link is displayed and clicked in results, not your ranking position directly; ranking depends on many other signals this tool has no involvement in.",
    },
    {
      question: "Why is my twitter:card missing from the output?",
      answer:
        "The tag only appears if you set an explicit Twitter Card value or provide an image URL, since the tool defaults an image-bearing page to summary_large_image and otherwise leaves the card type unset.",
    },
    {
      question: "Can I generate tags without an image?",
      answer:
        "Yes, every field is optional and the generator only emits a line for fields you filled in, so leaving Image URL blank simply omits og:image and twitter:image from the output.",
    },
  ],
  related: ["openapi", "url-parser", "svg-placeholder", "qr-generator"],
});

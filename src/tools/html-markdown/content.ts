import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "HTML to Markdown Converter",
  metaDescription:
    "Convert HTML into clean, ATX-style Markdown with fenced code blocks, using the Turndown library, running fully client-side with no upload.",
  heading: "Clean Markdown from pasted or scraped HTML",
  intro:
    "This tool converts HTML markup into Markdown using the Turndown library, turning headings, links, lists, bold and inline code into the equivalent Markdown syntax. It's useful when you've copied formatted content from a web page or CMS and need it as Markdown for a README, wiki page or static-site post, without hand-editing every tag. Conversion happens in your browser as you type, so pasted page content, including anything internal, never leaves the tab.",
  steps: [
    "Paste HTML into the left editor, or start from the built-in example.",
    "Read the converted Markdown in the right panel as it updates automatically.",
    "Copy the result with the copy button, or send it to another tool.",
    "Adjust the source HTML and re-check the output if a tag didn't convert as expected.",
  ],
  notes: [
    "Headings become ATX-style `#` headings, code blocks are fenced with triple backticks, bulleted lists use `-`, and emphasis uses `*` for italics, matching Turndown's default configuration rather than a customizable style.",
  ],
  faq: [
    {
      question: "What Markdown flavor does the converted output use?",
      answer:
        "ATX headings (`#`, `##`), fenced code blocks, `-` for bullet lists, and `*` for italic emphasis, which is Turndown's default style and matches common Markdown flavors like GitHub-flavored Markdown.",
    },
    {
      question: "Will it convert HTML tables and images?",
      answer:
        "Turndown converts standard block and inline elements, including tables and images, into their Markdown equivalents, though very unusual or deeply nested HTML structures may not map to a clean Markdown form.",
    },
    {
      question: "Can I paste HTML copied from a webpage or CMS editor?",
      answer:
        "Yes, that's the main use case. Paste the copied markup into the input panel and the tool strips it down to Markdown, which is often cleaner than what a CMS export produces directly.",
    },
    {
      question: "Is the HTML I paste uploaded anywhere?",
      answer:
        "No, the conversion runs locally using the Turndown library loaded into the page, so HTML from an internal page or draft document stays in your browser tab.",
    },
  ],
  related: ["markdown-viewer", "html-wysiwyg-editor", "code-formatter", "xml-formatter"],
});

import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "JSON Formatter & Validator",
  metaDescription:
    "Format, minify, sort keys and validate JSON in the browser, with exact line and column numbers for syntax errors and a collapsible tree view.",
  heading: "Format, minify, and inspect JSON with exact error locations",
  intro:
    "This is a JSON formatter, minifier and validator in one: paste JSON and it beautifies automatically as you type, reports the exact line and column of a syntax error, and can minify or sort keys alphabetically on demand. A tree view lets you collapse and explore nested structures instead of scrolling raw text. Formatting runs entirely in your browser, so pasted API responses or config never reach a server.",
  steps: [
    "Paste or type JSON into the input panel; valid input formats automatically.",
    "Click Beautify to pretty-print with the chosen indent, or Minify to collapse it.",
    "Choose 2 or 4 spaces from the Indent dropdown to match your style.",
    "Toggle Sort keys to reorder every object's keys alphabetically at every depth.",
    "Switch to the Tree view to expand and collapse nested objects and arrays.",
  ],
  notes: [
    "A syntax error is reported with its line and column when the underlying parser exposes a position, so you can jump straight to the broken character instead of scanning the whole document. The stats bar above the editor also counts objects, arrays, keys and maximum nesting depth for valid input.",
  ],
  faq: [
    {
      question: "Does this JSON formatter validate before it formats?",
      answer:
        "Yes. Parsing happens on every keystroke, and invalid JSON shows the exact line and column of the syntax error underneath the input instead of silently failing to format.",
    },
    {
      question: "Can I sort JSON keys alphabetically?",
      answer:
        "Yes, the Sort keys checkbox reorders every object's keys alphabetically at every level of nesting before formatting; arrays keep their original element order since sorting them would change their meaning.",
    },
    {
      question: "What's the difference between the formatted view and the tree view?",
      answer:
        "The formatted view is the indented JSON text you'd copy into a file; the tree view renders the same data as a collapsible structure so you can expand only the branches you need to inspect.",
    },
    {
      question: "Is large or sensitive JSON safe to paste into this formatter?",
      answer:
        "Yes. Parsing and formatting happen locally in your browser tab; nothing you paste, including tokens or internal API responses, is sent to a server at any point.",
    },
  ],
  related: ["jsonpath", "json-diff", "json-schema", "json-yaml"],
});

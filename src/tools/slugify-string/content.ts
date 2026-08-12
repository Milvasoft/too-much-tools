import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "Slugify String to URL-Safe Slug",
  metaDescription:
    "Convert any text into a lowercase, URL-safe slug, stripping accents and punctuation and collapsing repeats, with a choice of hyphen, underscore or dot separator.",
  heading: "Turn a title into a clean, URL-safe slug",
  intro:
    "This tool normalizes text with Unicode NFKD decomposition to strip accents, replaces every run of non-alphanumeric characters with a separator, and collapses or trims repeated separators so the result is safe to drop straight into a URL path or filename. It's the kind of conversion you reach for when generating blog post slugs, route segments or file names from a user-entered title. The whole conversion is a handful of regular expressions running on text you type, nothing is sent anywhere.",
  steps: [
    "Type or paste the text you want to slugify into the input field.",
    "Choose a separator from hyphen, underscore or dot, this replaces spaces and other punctuation.",
    "Toggle Lowercase off if you want to keep the original letter casing in the slug.",
    "Copy the result or use Send To to push it into another tool.",
  ],
  notes: [
    'Accented and diacritic characters are stripped via Unicode NFKD normalization, so "Café" becomes "cafe" rather than being dropped or left with a stray accent mark; characters outside the Latin alphabet that don\'t decompose this way are removed as non-alphanumeric.',
    'Leading and trailing separators are trimmed and consecutive separators are collapsed to one, so punctuation-heavy input like "Hello --- World!!" produces "hello-world", not a slug full of doubled hyphens.',
  ],
  faq: [
    {
      question: "How does slugify handle accented letters like é or ü?",
      answer:
        'It runs the text through Unicode NFKD normalization and strips the resulting combining diacritic marks, so "café" becomes "cafe" and "Müller" becomes "muller" rather than keeping the accent or dropping the letter.',
    },
    {
      question: "Can I use an underscore instead of a hyphen in my slugs?",
      answer:
        "Yes, the separator dropdown offers hyphen, underscore or dot, and whichever you pick is used both to replace punctuation and spaces and to collapse repeated separators in the result.",
    },
    {
      question: "Does slugifying my text send it to a server?",
      answer:
        "No, the normalization, character replacement and separator collapsing all run as plain JavaScript string operations in your browser tab, so titles or slugs you haven't published yet stay local.",
    },
    {
      question: "Will emoji or non-Latin scripts survive slugification?",
      answer:
        "No, anything that isn't a plain ASCII letter or digit after normalization, including emoji, CJK characters and symbols that don't decompose into a base Latin letter, is treated as punctuation and replaced with the separator.",
    },
  ],
  related: ["case-converter", "string-length", "unicode-inspector", "url-encode"],
});

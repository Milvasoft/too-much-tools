import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "ASCII Art Text Generator (Figlet Fonts)",
  metaDescription:
    "Turn a line of text into an ASCII-art banner using ten bundled figlet fonts, with an adjustable output width, rendered entirely in your browser.",
  heading: "Figlet banners from ten bundled fonts",
  intro:
    "This tool renders a line of text as an ASCII-art banner using the figlet typesetting format, the kind of large block lettering you see in terminal splash screens, README headers and commit-message art. It bundles ten fonts and runs the figlet renderer directly in the page, so you can try a phrase against every font and copy the result without installing the figlet CLI or a font pack.",
  steps: [
    "Type your text into the input field; it renders as you type.",
    "Pick a font from the dropdown: Standard, Big, Small, Slant, Banner, Shadow, Mini, Doom, Ghost or Block.",
    "Adjust the width field (20 to 300 characters) to control line wrapping on longer phrases.",
    "Copy the rendered banner with the copy button, or select it directly from the preview.",
  ],
  notes: [
    "Each font has its own letterforms and character widths, so the same text can wrap or scale very differently between, say, Mini and Big. If a line breaks unexpectedly, raise the width value rather than shortening the text.",
    "If a font can't render a character in your input, the tool shows an error instead of silently dropping it, so garbled banners don't slip through unnoticed.",
  ],
  faq: [
    {
      question: "What fonts does this ASCII art generator support?",
      answer:
        "Ten bundled figlet fonts: Standard, Big, Small, Slant, Banner, Shadow, Mini, Doom, Ghost and Block. Each is packaged with the tool, so no font file needs to load separately.",
    },
    {
      question: "Is this the same output as the figlet command-line tool?",
      answer:
        "Yes, it uses the figlet.js rendering engine with the same font data format as the classic figlet program, so output matches what you'd get running figlet locally with these fonts.",
    },
    {
      question: "Can I use ASCII art text in code comments or READMEs?",
      answer:
        "Yes, the output is plain monospaced text, so it pastes cleanly into a code comment block, a terminal banner, or a Markdown fenced code block without extra formatting.",
    },
    {
      question: "Does the text I type get sent anywhere?",
      answer:
        "No. The figlet rendering runs in your browser using the bundled font data, so the phrase you type never leaves the page or reaches a server.",
    },
    {
      question: "Why does my banner wrap onto extra lines?",
      answer:
        "Each font renders characters at a fixed width, and the output wraps once a line exceeds the width setting. Increase the width field, up to 300 characters, to fit longer phrases on one line.",
    },
  ],
  related: ["lorem-ipsum", "text-to-unicode", "case-converter", "string-length"],
});

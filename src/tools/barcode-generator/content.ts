import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "Barcode Generator, CODE128 to EAN-13",
  metaDescription:
    "Generate a CODE128, CODE39, EAN-13, EAN-8, UPC, ITF-14, MSI or codabar barcode from text, and download it as PNG or SVG, entirely in your browser.",
  heading: "Produce a real, scannable barcode from a value",
  intro:
    "This tool renders a barcode from whatever value you type, in one of eight symbologies: CODE128, CODE39, EAN-13, EAN-8, UPC, ITF-14, MSI or codabar. Retail and inventory codes each expect a specific digit count, so the tool validates the value against the chosen format and reports what's wrong instead of drawing an invalid pattern. Rendering happens with a JavaScript barcode library running in the page itself, so the value you're encoding, which might be an internal SKU, never reaches a server.",
  steps: [
    "Type the value you want encoded into the text field.",
    "Choose a symbology from the format dropdown, such as CODE128, EAN-13 or CODE39.",
    "Toggle 'Show text' to display or hide the human-readable value beneath the bars.",
    "Watch the inline error if the value doesn't fit the format, such as too few digits for EAN-13.",
    "Download the barcode as a PNG for documents or an SVG for print and packaging artwork.",
  ],
  notes: [
    "EAN-13 needs 12–13 digits, UPC needs 11–12 digits, and EAN-8 needs 7–8 digits, since those formats include a fixed checksum digit; CODE128 and CODE39 accept arbitrary text instead of a fixed digit count.",
    "SVG output stays crisp at any print size because it's vector markup, while the PNG is rendered at a fixed pixel width and height, which matters if the barcode is going straight into packaging artwork.",
  ],
  faq: [
    {
      question: "Which barcode formats does this generator support?",
      answer:
        "CODE128, CODE39, EAN-13, EAN-8, UPC, ITF-14, MSI and codabar, selected from a dropdown next to the value field, with the resulting barcode redrawn immediately for whichever format is active.",
    },
    {
      question: "Why does it say my value is invalid for EAN-13 or UPC?",
      answer:
        "Those retail formats are fixed-length and include a checksum digit, so EAN-13 needs 12 or 13 digits, UPC needs 11 or 12, and EAN-8 needs 7 or 8; anything else, or non-digit characters, is rejected before drawing.",
    },
    {
      question: "Should I download the barcode as PNG or SVG?",
      answer:
        "Use SVG for print, labels or packaging artwork where the barcode needs to scale without blurring, and PNG when you just need a fixed-size image for a document, spreadsheet or web page.",
    },
    {
      question: "Is the value I'm encoding sent to a server to generate the barcode?",
      answer:
        "No, the barcode is drawn onto an SVG or canvas element by a JavaScript library running in your browser tab, so the encoded value, including any product code or serial number, stays on your device.",
    },
  ],
  related: ["qr-generator", "svg-placeholder", "base64-image", "wifi-qr"],
});

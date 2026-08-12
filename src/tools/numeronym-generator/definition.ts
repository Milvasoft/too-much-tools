import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "numeronym-generator",
  name: "Numeronym Generator",
  description:
    'Shorten words like "internationalization" to numeronyms like "i18n", locally.',
  category: "text",
  keywords: [
    "numeronym",
    "i18n",
    "a11y",
    "l10n",
    "abbreviation",
    "shorten",
    "acronym",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

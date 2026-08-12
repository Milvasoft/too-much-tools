import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "Lorem Ipsum Generator: Words to Paragraphs",
  metaDescription:
    "Generate placeholder Lorem Ipsum text as words, sentences or paragraphs, with an adjustable count and an option to start with the classic opener.",
  heading: "Placeholder text by word, sentence or paragraph",
  intro:
    'This tool generates classic Lorem Ipsum filler text for mocking up layouts, populating a CMS field before real copy exists, or padding a design comp. Choose whether you want words, sentences or paragraphs, set how many of that unit you need, and optionally force the output to open with the traditional "Lorem ipsum dolor sit amet" line. Generation is random and runs in your browser, so you can hit regenerate as many times as you like.',
  steps: [
    "Set the Count field to how many units you want, up to 100.",
    "Choose the unit: Words, Sentences or Paragraphs.",
    'Toggle "Start with Lorem ipsum" on or off depending on whether you want the classic opener.',
    "Click Generate to produce a new random block, or copy the current output.",
  ],
  notes: [
    "Each generation draws random words from the standard Lorem Ipsum word list, so paragraph and sentence lengths vary between clicks; there's no seed for reproducing an exact previous result.",
  ],
  faq: [
    {
      question: "Can I generate just a few words instead of full paragraphs?",
      answer:
        "Yes, set the unit to Words and enter a count, and the tool outputs that many random Lorem Ipsum words instead of building sentences or paragraphs.",
    },
    {
      question: 'Does the text always start with "Lorem ipsum dolor sit amet"?',
      answer:
        'Only if the "Start with Lorem ipsum" checkbox is on, which is the default. Turn it off to get a fully randomized block from the first word.',
    },
    {
      question: "What's the maximum amount of text I can generate at once?",
      answer:
        "The Count field is capped at 100 units, so up to 100 words, 100 sentences, or 100 paragraphs depending on which unit is selected.",
    },
    {
      question: "Is this real Latin, or does it mean something?",
      answer:
        "It's the traditional Lorem Ipsum filler text derived from a scrambled passage of Cicero, used purely as visual placeholder copy, it isn't meaningful or translatable Latin.",
    },
  ],
  related: ["fake-data", "ascii-text-drawer", "string-length", "markdown-viewer"],
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "text-to-nato",
  name: "Text to NATO Alphabet",
  description:
    "Spell text using the NATO phonetic alphabet (Alfa, Bravo, Charlie…), locally.",
  category: "text",
  keywords: [
    "nato",
    "phonetic",
    "alphabet",
    "spell",
    "alfa",
    "bravo",
    "charlie",
    "military",
    "radio",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

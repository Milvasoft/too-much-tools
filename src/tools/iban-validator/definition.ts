import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "iban-validator",
  name: "IBAN Validator & Parser",
  description:
    "Validate an IBAN's checksum and break it into country, check digits and BBAN, locally.",
  category: "data",
  keywords: [
    "iban",
    "bank",
    "account",
    "validate",
    "parser",
    "checksum",
    "mod97",
    "bban",
    "sepa",
  ],
  tags: ["parser"],
  execution: "local",
  inputType: "text",
});

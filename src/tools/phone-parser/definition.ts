import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "phone-parser",
  name: "Phone Parser & Formatter",
  description:
    "Parse a phone number into country, type and E.164, and format it, locally.",
  category: "data",
  keywords: [
    "phone",
    "number",
    "parse",
    "format",
    "e164",
    "international",
    "country",
    "msisdn",
    "telephone",
  ],
  tags: ["parser"],
  execution: "local",
  inputType: "text",
});

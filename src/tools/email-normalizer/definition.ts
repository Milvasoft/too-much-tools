import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "email-normalizer",
  name: "Email Normalizer",
  description:
    "Reduce emails to a canonical form (Gmail dots and +tags) to spot duplicates, locally.",
  category: "web",
  keywords: [
    "email",
    "normalize",
    "canonical",
    "gmail",
    "dedupe",
    "plus",
    "subaddress",
    "dots",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "json-csv",
  name: "JSON ↔ CSV",
  description:
    "Convert an array of JSON objects to CSV and parse CSV back to JSON — locally.",
  category: "json",
  keywords: ["json", "csv", "convert", "table", "spreadsheet", "excel"],
  tags: ["converter", "formatter"],
  execution: "local",
  inputType: "json",
  outputType: "csv",
});

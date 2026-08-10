import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "csv-viewer",
  name: "CSV Viewer",
  description: "View and sort CSV data as a table — parsed locally in your browser.",
  category: "data",
  keywords: ["csv", "viewer", "table", "spreadsheet", "tsv", "delimited"],
  tags: ["viewer"],
  execution: "local",
  inputType: "csv",
});

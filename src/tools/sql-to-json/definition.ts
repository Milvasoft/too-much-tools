import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "sql-to-json",
  name: "SQL → JSON",
  description:
    "Turn SQL INSERT statements into JSON rows — parsed locally in your browser.",
  category: "sql",
  keywords: ["sql", "json", "insert", "convert", "rows", "seed", "dump"],
  tags: ["converter"],
  execution: "local",
  inputType: "sql",
  outputType: "json",
});

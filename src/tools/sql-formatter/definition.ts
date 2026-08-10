import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "sql-formatter",
  name: "SQL Formatter",
  description:
    "Format and beautify SQL for many dialects, with keyword casing — all local.",
  category: "sql",
  keywords: ["sql", "format", "beautify", "prettify", "query", "postgres", "mysql", "tsql"],
  tags: ["formatter"],
  execution: "local",
  inputType: "sql",
  outputType: "sql",
  popular: true,
});

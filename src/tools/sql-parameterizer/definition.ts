import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "sql-parameterizer",
  name: "SQL Parameterizer",
  description:
    "Replace inline literals in a SQL query with parameters and extract their values — locally.",
  category: "sql",
  keywords: ["sql", "parameter", "parameterize", "prepared", "placeholder", "injection"],
  tags: ["converter"],
  execution: "local",
  inputType: "sql",
  outputType: "sql",
});

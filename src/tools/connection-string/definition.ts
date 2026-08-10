import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "connection-string",
  name: "Connection String Parser",
  description:
    "Parse an ADO.NET/database connection string into key-values (and back) — locally.",
  category: "dotnet",
  keywords: [
    "connection string",
    "connectionstring",
    "ado.net",
    "sql",
    "database",
    "parse",
    "dotnet",
  ],
  tags: ["parser", "dotnet"],
  execution: "local",
  inputType: "text",
  outputType: "json",
});

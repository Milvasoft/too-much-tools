import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "fake-data",
  name: "Fake Data Generator",
  description:
    "Generate realistic fake data from a field schema and export as JSON, CSV or SQL — locally.",
  category: "data",
  keywords: [
    "fake",
    "mock",
    "test data",
    "seed",
    "generator",
    "json",
    "csv",
    "sql",
    "faker",
    "dummy",
  ],
  tags: ["generator"],
  execution: "local",
  outputType: "json",
  popular: true,
});

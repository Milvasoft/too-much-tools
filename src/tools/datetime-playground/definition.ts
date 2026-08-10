import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "datetime-playground",
  name: "DateTime Playground",
  description:
    "Explore dates: add/subtract, ISO week, day-of-year, leap year and diffs — locally.",
  category: "datetime",
  keywords: [
    "datetime",
    "date",
    "time",
    "add",
    "subtract",
    "diff",
    "iso week",
    "day of year",
    "leap year",
  ],
  tags: ["reference"],
  execution: "local",
  outputType: "text",
});

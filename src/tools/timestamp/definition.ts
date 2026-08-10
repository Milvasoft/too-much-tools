import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "timestamp",
  name: "Timestamp & Time Zone Converter",
  description:
    "Convert Unix timestamps and dates across UTC, local and world time zones — locally.",
  category: "datetime",
  keywords: [
    "timestamp",
    "unix",
    "epoch",
    "date",
    "time",
    "iso",
    "utc",
    "milliseconds",
    "seconds",
    "timezone",
    "time zone",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});

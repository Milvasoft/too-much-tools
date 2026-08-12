import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "percentage-calculator",
  name: "Percentage Calculator",
  description:
    "Percent of a value, what-percent-of, and percentage change — all in one, locally.",
  category: "devutils",
  keywords: [
    "percentage",
    "percent",
    "calculator",
    "increase",
    "decrease",
    "change",
    "ratio",
    "math",
  ],
  tags: ["converter"],
  execution: "local",
});

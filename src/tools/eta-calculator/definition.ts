import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "eta-calculator",
  name: "ETA Calculator",
  description:
    "Estimate how long a task takes and when it finishes from a measured rate, locally.",
  category: "devutils",
  keywords: [
    "eta",
    "estimate",
    "time",
    "arrival",
    "duration",
    "rate",
    "progress",
    "download",
    "finish",
  ],
  tags: ["converter"],
  execution: "local",
});

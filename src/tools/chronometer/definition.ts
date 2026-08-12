import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "chronometer",
  name: "Chronometer",
  description: "A simple stopwatch with laps, running locally in your browser.",
  category: "devutils",
  keywords: ["chronometer", "stopwatch", "timer", "lap", "time", "clock"],
  tags: ["reference"],
  execution: "local",
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "cron-viewer",
  name: "Cron Viewer",
  description:
    "Explain cron expressions in plain English and preview upcoming run times locally.",
  category: "datetime",
  keywords: [
    "cron",
    "crontab",
    "schedule",
    "quartz",
    "hangfire",
    "expression",
    "next run",
  ],
  execution: "local",
  inputType: "text",
  outputType: "text",
  popular: true,
});

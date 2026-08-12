import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "user-agent-parser",
  name: "User-Agent Parser",
  description:
    "Break a User-Agent string into browser, engine, OS and device, locally.",
  category: "web",
  keywords: [
    "user agent",
    "user-agent",
    "ua",
    "browser",
    "os",
    "device",
    "engine",
    "parse",
    "parser",
  ],
  tags: ["parser"],
  execution: "local",
  inputType: "text",
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "device-information",
  name: "Device Information",
  description:
    "See what your browser exposes: screen, viewport, platform, languages and more, locally.",
  category: "web",
  keywords: [
    "device",
    "browser",
    "screen",
    "viewport",
    "platform",
    "info",
    "resolution",
    "user agent",
  ],
  tags: ["reference"],
  execution: "local",
});

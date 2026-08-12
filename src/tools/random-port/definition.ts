import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "random-port",
  name: "Random Port Generator",
  description:
    "Pick random, unused-range TCP/UDP port numbers for local services, locally.",
  category: "network",
  keywords: ["port", "random", "tcp", "udp", "generator", "ephemeral", "dev server"],
  tags: ["network", "generator"],
  execution: "local",
});

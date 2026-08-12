import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "ipv4-range-expander",
  name: "IPv4 Range Expander",
  description:
    "Find the smallest CIDR block that fully contains a start and end IPv4 address, locally.",
  category: "network",
  keywords: [
    "ipv4",
    "range",
    "cidr",
    "expand",
    "block",
    "supernet",
    "aggregate",
    "start",
    "end",
  ],
  tags: ["network"],
  execution: "local",
});

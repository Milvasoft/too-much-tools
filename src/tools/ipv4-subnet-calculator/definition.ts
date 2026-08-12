import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "ipv4-subnet-calculator",
  name: "IPv4 Subnet Calculator",
  description:
    "Compute network, broadcast, netmask, host range and host count from a CIDR, locally.",
  category: "network",
  keywords: [
    "ipv4",
    "subnet",
    "cidr",
    "netmask",
    "network",
    "broadcast",
    "wildcard",
    "hosts",
    "calculator",
    "vlsm",
  ],
  tags: ["network"],
  execution: "local",
});

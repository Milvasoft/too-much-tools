import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "ipv6-ula-generator",
  name: "IPv6 ULA Generator",
  description:
    "Generate a random RFC 4193 Unique Local Address prefix (fd00::/8) with subnet, locally.",
  category: "network",
  keywords: [
    "ipv6",
    "ula",
    "unique local",
    "rfc4193",
    "fd00",
    "prefix",
    "subnet",
    "generator",
    "private",
  ],
  tags: ["network", "generator"],
  execution: "local",
});

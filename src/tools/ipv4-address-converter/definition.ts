import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "ipv4-address-converter",
  name: "IPv4 Address Converter",
  description:
    "Convert an IPv4 address between dotted-decimal, integer, hex, octal, binary and IPv6-mapped, locally.",
  category: "network",
  keywords: [
    "ipv4",
    "ip",
    "address",
    "convert",
    "decimal",
    "integer",
    "hex",
    "octal",
    "binary",
    "ipv6",
    "mapped",
  ],
  tags: ["network", "converter"],
  execution: "local",
});

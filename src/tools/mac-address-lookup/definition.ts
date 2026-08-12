import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "mac-address-lookup",
  name: "MAC Address Lookup",
  description:
    "Find the vendor of a MAC address from a bundled set of common OUI prefixes, locally.",
  category: "network",
  keywords: [
    "mac",
    "address",
    "lookup",
    "oui",
    "vendor",
    "manufacturer",
    "ethernet",
    "hardware",
  ],
  tags: ["network", "reference"],
  execution: "local",
});

import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "mac-address-generator",
  name: "MAC Address Generator",
  description:
    "Generate random MAC addresses with a chosen separator, case and optional OUI prefix, locally.",
  category: "network",
  keywords: [
    "mac",
    "address",
    "generator",
    "random",
    "oui",
    "ethernet",
    "hardware",
    "hwaddr",
  ],
  tags: ["network", "generator"],
  execution: "local",
});

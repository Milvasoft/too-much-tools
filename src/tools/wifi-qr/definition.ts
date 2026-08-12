import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "wifi-qr",
  name: "WiFi QR Code Generator",
  description:
    "Create a QR code that connects devices to a Wi-Fi network, locally.",
  category: "images",
  keywords: [
    "wifi",
    "qr",
    "code",
    "network",
    "password",
    "ssid",
    "connect",
    "generator",
  ],
  tags: ["generator"],
  execution: "local",
});

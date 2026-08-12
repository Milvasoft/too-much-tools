import { UAParser } from "ua-parser-js";

export interface UaField {
  label: string;
  value: string;
}

const j = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join(" ").trim();

/** Parse a User-Agent string into labeled, display-ready fields. */
export function parseUserAgent(ua: string): UaField[] {
  const r = new UAParser(ua).getResult();
  return [
    { label: "Browser", value: j(r.browser.name, r.browser.version) || "Unknown" },
    { label: "Engine", value: j(r.engine.name, r.engine.version) || "Unknown" },
    { label: "Operating system", value: j(r.os.name, r.os.version) || "Unknown" },
    {
      label: "Device",
      value:
        j(r.device.vendor, r.device.model) ||
        (r.device.type ? r.device.type : "Desktop / unknown"),
    },
    { label: "Device type", value: r.device.type || "desktop" },
    { label: "CPU architecture", value: r.cpu.architecture || "Unknown" },
  ];
}

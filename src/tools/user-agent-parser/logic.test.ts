import { describe, expect, it } from "vitest";
import { parseUserAgent } from "./logic";

const CHROME =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

describe("user-agent-parser", () => {
  it("extracts browser and OS", () => {
    const fields = parseUserAgent(CHROME);
    const get = (label: string) => fields.find((f) => f.label === label)?.value ?? "";
    expect(get("Browser")).toContain("Chrome");
    expect(get("Operating system")).toContain("Windows");
    expect(get("Engine")).toContain("Blink");
  });

  it("always returns the full field set", () => {
    expect(parseUserAgent("").map((f) => f.label)).toEqual([
      "Browser",
      "Engine",
      "Operating system",
      "Device",
      "Device type",
      "CPU architecture",
    ]);
  });
});

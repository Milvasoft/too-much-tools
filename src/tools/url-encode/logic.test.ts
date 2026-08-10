import { describe, expect, it } from "vitest";
import { decodeUrl, encodeUrl } from "./logic";

describe("url-encode", () => {
  it("component-encodes reserved characters", () => {
    expect(encodeUrl("a b&c=d", "component")).toBe("a%20b%26c%3Dd");
  });

  it("full-encoding preserves URL structure", () => {
    expect(encodeUrl("https://x.com/a b?q=1", "full")).toBe(
      "https://x.com/a%20b?q=1",
    );
  });

  it("round-trips component encoding for Unicode", () => {
    const s = "héllo/世界?x=1";
    expect(decodeUrl(encodeUrl(s, "component"), "component")).toBe(s);
  });
});

import { describe, expect, it } from "vitest";
import { decodeSafelink } from "./logic";

describe("safelink-decoder", () => {
  it("decodes an Outlook SafeLink", () => {
    const link =
      "https://na01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fpath%3Fa%3D1&data=abc&reserved=0";
    expect(decodeSafelink(link)).toBe("https://example.com/path?a=1");
  });

  it("decodes a generic ?u= wrapper", () => {
    expect(
      decodeSafelink("https://click.example.net/redirect?u=https%3A%2F%2Ffoo.dev"),
    ).toBe("https://foo.dev");
  });

  it("throws when no wrapped URL is present", () => {
    expect(() => decodeSafelink("https://example.com/plain")).toThrow();
    expect(() => decodeSafelink("not a url")).toThrow();
  });
});

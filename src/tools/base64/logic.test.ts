import { describe, expect, it } from "vitest";
import { decodeBase64, encodeBase64 } from "./logic";

describe("base64", () => {
  it("encodes ASCII", () => {
    expect(encodeBase64("hello")).toBe("aGVsbG8=");
  });

  it("round-trips Unicode", () => {
    const s = "héllo 😀 世界";
    expect(decodeBase64(encodeBase64(s))).toBe(s);
  });

  it("supports URL-safe alphabet without padding", () => {
    const out = encodeBase64("<<???>>", { urlSafe: true, noPadding: true });
    expect(out).not.toMatch(/[+/=]/);
    expect(decodeBase64(out)).toBe("<<???>>");
  });

  it("decodes URL-safe input and restores padding", () => {
    const url = encodeBase64("any carnal pleasure", { urlSafe: true, noPadding: true });
    expect(decodeBase64(url)).toBe("any carnal pleasure");
  });

  it("throws on invalid characters", () => {
    expect(() => decodeBase64("not*base*64")).toThrow();
  });
});

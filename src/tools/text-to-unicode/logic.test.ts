import { describe, expect, it } from "vitest";
import { decodeUnicode, encodeUnicode } from "./logic";

describe("text-to-unicode", () => {
  it("encodes in each format", () => {
    expect(encodeUnicode("AB", "js")).toBe("\\u0041\\u0042");
    expect(encodeUnicode("A", "es6")).toBe("\\u{41}");
    expect(encodeUnicode("A", "u+")).toBe("U+0041");
    expect(encodeUnicode("A", "html")).toBe("&#x41;");
  });

  it("decodes each format", () => {
    expect(decodeUnicode("\\u0041\\u0042")).toBe("AB");
    expect(decodeUnicode("\\u{1f600}")).toBe("😀");
    expect(decodeUnicode("U+0041 U+0042")).toBe("AB");
    expect(decodeUnicode("&#x41;&#66;")).toBe("AB");
  });

  it("round-trips text including astral characters", () => {
    const s = "Héllo 😀 世界";
    expect(decodeUnicode(encodeUnicode(s, "js"))).toBe(s);
    expect(decodeUnicode(encodeUnicode(s, "es6"))).toBe(s);
  });
});

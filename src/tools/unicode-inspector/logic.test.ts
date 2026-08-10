import { describe, expect, it } from "vitest";
import { inspect } from "./logic";

describe("unicode-inspector", () => {
  it("inspects ASCII", () => {
    const [a] = inspect("A");
    expect(a.codePoint).toBe(65);
    expect(a.hex).toBe("U+0041");
    expect(a.utf8).toBe("41");
    expect(a.htmlEntity).toBe("&#65;");
  });

  it("handles astral (emoji) code points", () => {
    const chars = inspect("😀");
    expect(chars).toHaveLength(1); // one code point, not two UTF-16 units
    expect(chars[0].codePoint).toBe(128512);
    expect(chars[0].hex).toBe("U+1F600");
    expect(chars[0].utf8).toBe("F0 9F 98 80");
    expect(chars[0].utf16.split(" ")).toHaveLength(2); // surrogate pair
  });

  it("computes multibyte UTF-8", () => {
    expect(inspect("é")[0].utf8).toBe("C3 A9");
  });
});

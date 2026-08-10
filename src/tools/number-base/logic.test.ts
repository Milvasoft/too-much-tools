import { describe, expect, it } from "vitest";
import { convertBases, parseInBase, toBase } from "./logic";

describe("number-base", () => {
  it("parses hex to a BigInt value", () => {
    expect(parseInBase("ff", 16)).toBe(255n);
    expect(parseInBase("0xFF", 16)).toBe(255n);
  });

  it("converts decimal to all common bases", () => {
    const rows = convertBases("255", 10);
    expect(rows.find((r) => r.base === 16)?.value).toBe("ff");
    expect(rows.find((r) => r.base === 2)?.value).toBe("11111111");
    expect(rows.find((r) => r.base === 8)?.value).toBe("377");
  });

  it("handles negatives and separators", () => {
    expect(parseInBase("-1010", 2)).toBe(-10n);
    expect(parseInBase("1111_1111", 2)).toBe(255n);
  });

  it("is exact for very large numbers", () => {
    const big = "123456789012345678901234567890";
    expect(toBase(parseInBase(big, 10), 10)).toBe(big);
  });

  it("rejects invalid digits and bases", () => {
    expect(() => parseInBase("2", 2)).toThrow();
    expect(() => parseInBase("1", 99)).toThrow();
    expect(() => parseInBase("g", 16)).toThrow();
  });
});

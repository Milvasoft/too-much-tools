import { describe, expect, it } from "vitest";
import { intToRoman, romanToInt } from "./logic";

describe("roman-numeral-converter", () => {
  it("converts integers to roman", () => {
    expect(intToRoman(4)).toBe("IV");
    expect(intToRoman(1994)).toBe("MCMXCIV");
    expect(intToRoman(3999)).toBe("MMMCMXCIX");
  });

  it("converts roman to integers", () => {
    expect(romanToInt("IV")).toBe(4);
    expect(romanToInt("mcmxciv")).toBe(1994);
  });

  it("rejects out-of-range integers", () => {
    expect(() => intToRoman(0)).toThrow();
    expect(() => intToRoman(4000)).toThrow();
  });

  it("rejects malformed numerals", () => {
    expect(() => romanToInt("IIII")).toThrow();
    expect(() => romanToInt("VX")).toThrow();
    expect(() => romanToInt("ABC")).toThrow();
  });
});

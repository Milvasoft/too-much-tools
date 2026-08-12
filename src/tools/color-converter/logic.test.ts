import { describe, expect, it } from "vitest";
import { convertColor, parseColor, rgbToHsl } from "./logic";

describe("color-converter", () => {
  it("parses hex shorthand and full", () => {
    expect(parseColor("#fff")).toEqual({ r: 255, g: 255, b: 255, a: 1 });
    expect(parseColor("#1f6feb")).toEqual({ r: 31, g: 111, b: 235, a: 1 });
  });

  it("converts red to every form", () => {
    const c = convertColor("#ff0000");
    expect(c.rgb).toBe("rgb(255, 0, 0)");
    expect(c.hsl).toBe("hsl(0, 100%, 50%)");
  });

  it("round-trips rgb → hsl → rgb-ish", () => {
    const hsl = rgbToHsl({ r: 31, g: 111, b: 235, a: 1 });
    expect(hsl.h).toBeGreaterThan(210);
    expect(hsl.h).toBeLessThan(220);
  });

  it("handles alpha", () => {
    const c = convertColor("rgba(0, 0, 0, 0.5)");
    expect(c.hex).toBe("#00000080");
    expect(c.rgb).toBe("rgba(0, 0, 0, 0.5)");
  });

  it("parses hsl input", () => {
    const c = convertColor("hsl(120, 100%, 50%)");
    expect(c.hex).toBe("#00ff00");
  });

  it("rejects garbage", () => {
    expect(() => parseColor("not a color")).toThrow();
  });
});

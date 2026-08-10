import { describe, expect, it } from "vitest";
import {
  alphaForDistance,
  autoDetectBackground,
  colorDistance,
  removeBackground,
} from "./logic";

describe("background-remover", () => {
  it("computes color distance", () => {
    expect(colorDistance({ r: 0, g: 0, b: 0 }, { r: 0, g: 0, b: 0 })).toBe(0);
    expect(
      colorDistance({ r: 255, g: 255, b: 255 }, { r: 0, g: 0, b: 0 }),
    ).toBeCloseTo(441.67, 1);
  });

  it("ramps alpha across the feather range", () => {
    expect(alphaForDistance(5, 10, 20)).toBe(0); // within tolerance
    expect(alphaForDistance(40, 10, 20)).toBe(255); // beyond tolerance+feather
    expect(alphaForDistance(20, 10, 20)).toBe(128); // halfway
  });

  it("auto-detects background from corners", () => {
    // 2×2 image, all white corners.
    const data = new Uint8ClampedArray(2 * 2 * 4).fill(255);
    expect(autoDetectBackground(data, 2, 2)).toEqual({ r: 255, g: 255, b: 255 });
  });

  it("makes matching pixels transparent and leaves others opaque", () => {
    // Two pixels: white (bg) and black (subject).
    const data = new Uint8ClampedArray([255, 255, 255, 255, 0, 0, 0, 255]);
    removeBackground(data, { r: 255, g: 255, b: 255 }, 10, 0);
    expect(data[3]).toBe(0); // white → transparent
    expect(data[7]).toBe(255); // black → untouched
  });
});

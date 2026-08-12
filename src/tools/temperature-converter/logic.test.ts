import { describe, expect, it } from "vitest";
import { convertTemp } from "./logic";

describe("temperature-converter", () => {
  it("converts C to F", () => {
    expect(convertTemp(100, "c", "f")).toBeCloseTo(212);
    expect(convertTemp(0, "c", "f")).toBeCloseTo(32);
    expect(convertTemp(-40, "c", "f")).toBeCloseTo(-40);
  });

  it("converts C to K", () => {
    expect(convertTemp(0, "c", "k")).toBeCloseTo(273.15);
  });

  it("converts F to C", () => {
    expect(convertTemp(98.6, "f", "c")).toBeCloseTo(37);
  });

  it("handles Rankine", () => {
    expect(convertTemp(0, "c", "r")).toBeCloseTo(491.67);
    expect(convertTemp(491.67, "r", "c")).toBeCloseTo(0);
  });

  it("is identity for same unit", () => {
    expect(convertTemp(25, "c", "c")).toBe(25);
  });
});

import { describe, expect, it } from "vitest";
import { applyOffset, dayOfYear, diff, isLeapYear, isoWeek, quarter } from "./logic";

describe("datetime-playground", () => {
  it("detects leap years", () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2100)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
  });

  it("computes day of year", () => {
    expect(dayOfYear(new Date("2024-01-01T00:00:00Z"))).toBe(1);
    expect(dayOfYear(new Date("2024-12-31T00:00:00Z"))).toBe(366); // leap year
  });

  it("computes ISO week", () => {
    expect(isoWeek(new Date("2024-01-01T00:00:00Z"))).toBe(1);
    expect(isoWeek(new Date("2026-01-01T00:00:00Z"))).toBe(1);
  });

  it("computes quarter", () => {
    expect(quarter(new Date(2024, 0, 1))).toBe(1);
    expect(quarter(new Date(2024, 11, 1))).toBe(4);
  });

  it("adds an offset", () => {
    const r = applyOffset(new Date("2024-01-31T00:00:00Z"), {
      years: 1,
      months: 0,
      days: 1,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
    expect(r.getFullYear()).toBe(2025);
  });

  it("computes diffs", () => {
    const d = diff(new Date("2024-01-01T00:00:00Z"), new Date("2024-01-02T00:00:00Z"));
    expect(d.days).toBe(1);
    expect(d.hours).toBe(24);
  });
});

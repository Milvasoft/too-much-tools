import { describe, expect, it } from "vitest";
import { parseInput, relativeTime, toInfo } from "./logic";

describe("timestamp", () => {
  it("parses Unix seconds", () => {
    const d = parseInput("1700000000");
    expect(d?.toISOString()).toBe("2023-11-14T22:13:20.000Z");
  });

  it("auto-detects milliseconds by magnitude", () => {
    const d = parseInput("1700000000000");
    expect(d?.toISOString()).toBe("2023-11-14T22:13:20.000Z");
  });

  it("parses ISO strings", () => {
    const d = parseInput("2024-01-01T00:00:00Z");
    expect(d?.getTime()).toBe(Date.UTC(2024, 0, 1));
  });

  it("returns null for garbage", () => {
    expect(parseInput("not a date")).toBeNull();
    expect(parseInput("")).toBeNull();
  });

  it("computes seconds and millis", () => {
    const info = toInfo(new Date("2024-01-01T00:00:00Z"));
    expect(info.unixSeconds).toBe(1704067200);
    expect(info.unixMillis).toBe(1704067200000);
  });

  it("formats relative time", () => {
    const now = new Date("2024-01-01T00:00:00Z");
    expect(relativeTime(new Date("2024-01-02T00:00:00Z"), now)).toMatch(/tomorrow|day/);
  });
});

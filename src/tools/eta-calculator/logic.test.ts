import { describe, expect, it } from "vitest";
import { computeEta, formatDuration } from "./logic";

describe("eta-calculator", () => {
  it("matches the plates example (500 items, 5 per 3 min → 5 hours)", () => {
    const start = 0;
    const { durationSeconds, endMs } = computeEta(500, 5, 3, 60, start);
    expect(durationSeconds).toBe(18000); // 5 hours
    expect(endMs).toBe(18000 * 1000);
  });

  it("formats durations", () => {
    expect(formatDuration(18000)).toBe("5 hours");
    expect(formatDuration(18600)).toBe("5 hours 10 minutes");
    expect(formatDuration(90)).toBe("1 minute 30 seconds");
    expect(formatDuration(0)).toBe("0 seconds");
  });

  it("rejects a zero rate", () => {
    expect(() => computeEta(100, 0, 5, 60, 0)).toThrow();
  });
});

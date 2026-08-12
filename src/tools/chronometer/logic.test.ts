import { describe, expect, it } from "vitest";
import { formatStopwatch } from "./logic";

describe("chronometer", () => {
  it("formats durations", () => {
    expect(formatStopwatch(0)).toBe("00:00:00.00");
    expect(formatStopwatch(1234)).toBe("00:00:01.23");
    expect(formatStopwatch(65_432)).toBe("00:01:05.43");
    expect(formatStopwatch(3_661_000)).toBe("01:01:01.00");
  });

  it("clamps negatives", () => {
    expect(formatStopwatch(-50)).toBe("00:00:00.00");
  });
});

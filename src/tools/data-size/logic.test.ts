import { describe, expect, it } from "vitest";
import { convertAll, fromBytes, humanize, toBytes } from "./logic";

describe("data-size", () => {
  it("converts to bytes", () => {
    expect(toBytes(1, "kb")).toBe(1000);
    expect(toBytes(1, "kib")).toBe(1024);
    expect(toBytes(1, "mib")).toBe(1024 * 1024);
    expect(toBytes(8, "bit")).toBe(1);
  });

  it("round-trips through bytes", () => {
    expect(fromBytes(toBytes(2.5, "gb"), "gb")).toBeCloseTo(2.5);
    expect(fromBytes(toBytes(1, "gib"), "mib")).toBe(1024);
  });

  it("convertAll produces one row per unit including the source", () => {
    const rows = convertAll(1, "mib");
    const kib = rows.find((r) => r.unit.id === "kib");
    const mb = rows.find((r) => r.unit.id === "mb");
    expect(kib?.value).toBe(1024);
    expect(mb?.value).toBeCloseTo(1.048576);
  });

  it("throws on unknown units", () => {
    expect(() => toBytes(1, "nope")).toThrow();
  });

  it("humanizes byte counts", () => {
    expect(humanize(0)).toBe("0 B");
    expect(humanize(1536, true)).toBe("1.5 KiB");
    expect(humanize(1_500_000, false)).toBe("1.5 MB");
  });
});

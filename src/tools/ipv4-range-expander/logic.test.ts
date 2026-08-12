import { describe, expect, it } from "vitest";
import { expandRange } from "./logic";

describe("ipv4-range-expander", () => {
  it("finds the smallest enclosing CIDR", () => {
    const r = expandRange("192.168.1.5", "192.168.1.20");
    expect(r.cidr).toBe("192.168.1.0/27");
    expect(r.newStart).toBe("192.168.1.0");
    expect(r.newEnd).toBe("192.168.1.31");
    expect(r.addresses).toBe(32);
  });

  it("collapses an exact /24 range", () => {
    const r = expandRange("10.0.0.0", "10.0.0.255");
    expect(r.cidr).toBe("10.0.0.0/24");
    expect(r.addresses).toBe(256);
  });

  it("handles a single address (/32)", () => {
    const r = expandRange("1.2.3.4", "1.2.3.4");
    expect(r.prefix).toBe(32);
    expect(r.addresses).toBe(1);
  });

  it("normalizes reversed input", () => {
    const r = expandRange("192.168.1.20", "192.168.1.5");
    expect(r.inputStart).toBe("192.168.1.5");
    expect(r.inputEnd).toBe("192.168.1.20");
  });
});

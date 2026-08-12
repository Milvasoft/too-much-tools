import { describe, expect, it } from "vitest";
import { calculateSubnet } from "./logic";

describe("ipv4-subnet-calculator", () => {
  it("computes a /24", () => {
    const s = calculateSubnet("192.168.1.10/24");
    expect(s.network).toBe("192.168.1.0");
    expect(s.broadcast).toBe("192.168.1.255");
    expect(s.netmask).toBe("255.255.255.0");
    expect(s.wildcard).toBe("0.0.0.255");
    expect(s.firstHost).toBe("192.168.1.1");
    expect(s.lastHost).toBe("192.168.1.254");
    expect(s.totalHosts).toBe(256);
    expect(s.usableHosts).toBe(254);
    expect(s.isPrivate).toBe(true);
    expect(s.ipClass).toBe("C");
  });

  it("handles /31 and /32 edge cases", () => {
    const p2p = calculateSubnet("10.0.0.0/31");
    expect(p2p.usableHosts).toBe(2);
    expect(p2p.firstHost).toBe("10.0.0.0");
    expect(p2p.lastHost).toBe("10.0.0.1");

    const host = calculateSubnet("10.0.0.5/32");
    expect(host.usableHosts).toBe(1);
    expect(host.network).toBe("10.0.0.5");
  });

  it("accepts an explicit netmask", () => {
    const s = calculateSubnet("172.16.5.4 255.255.0.0");
    expect(s.prefix).toBe(16);
    expect(s.network).toBe("172.16.0.0");
    expect(s.isPrivate).toBe(true);
  });

  it("flags public addresses", () => {
    expect(calculateSubnet("8.8.8.8/24").isPrivate).toBe(false);
  });
});

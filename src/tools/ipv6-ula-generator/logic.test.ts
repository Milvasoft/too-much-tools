import { describe, expect, it } from "vitest";
import { generateUla } from "./logic";

describe("ipv6-ula-generator", () => {
  const bytes = new Uint8Array([0x12, 0x34, 0x56, 0x78, 0x9a]);

  it("builds an fd00::/8 ULA from a global id", () => {
    const u = generateUla(bytes, 0);
    expect(u.globalId).toBe("123456789a");
    expect(u.prefix48).toBe("fd12:3456:789a::/48");
    expect(u.prefix64).toBe("fd12:3456:789a:0000::/64");
    expect(u.firstAddress).toBe("fd12:3456:789a:0000::1");
  });

  it("applies the subnet id", () => {
    const u = generateUla(bytes, 0x2a);
    expect(u.subnetId).toBe("002a");
    expect(u.prefix64).toBe("fd12:3456:789a:002a::/64");
  });

  it("always starts with fd (locally assigned)", () => {
    const u = generateUla(new Uint8Array([0, 0, 0, 0, 0]));
    expect(u.prefix48.startsWith("fd00:")).toBe(true);
  });

  it("rejects short global ids", () => {
    expect(() => generateUla(new Uint8Array([1, 2, 3]))).toThrow();
  });
});

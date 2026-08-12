import { describe, expect, it } from "vitest";
import { convertAddress, parseFlexible } from "./logic";

describe("ipv4-address-converter", () => {
  it("parses several input formats to the same value", () => {
    const v = parseFlexible("192.168.1.1");
    expect(parseFlexible("3232235777")).toBe(v);
    expect(parseFlexible("0xc0a80101")).toBe(v);
    expect(parseFlexible("0b11000000101010000000000100000001")).toBe(v);
  });

  it("produces every representation", () => {
    const f = convertAddress("192.168.1.1");
    expect(f.decimal).toBe("3232235777");
    expect(f.hex).toBe("0xc0a80101");
    expect(f.binary).toBe("11000000.10101000.00000001.00000001");
    expect(f.ipv6).toBe("::ffff:192.168.1.1");
    expect(f.ipv6Hex).toBe("::ffff:c0a8:0101");
  });

  it("round-trips integer back to dotted", () => {
    expect(convertAddress("0").dotted).toBe("0.0.0.0");
    expect(convertAddress("4294967295").dotted).toBe("255.255.255.255");
  });

  it("rejects out-of-range and garbage", () => {
    expect(() => parseFlexible("4294967296")).toThrow();
    expect(() => parseFlexible("hello")).toThrow();
  });
});

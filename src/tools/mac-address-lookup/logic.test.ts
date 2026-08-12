import { describe, expect, it } from "vitest";
import { lookupMac } from "./logic";

describe("mac-address-lookup", () => {
  it("resolves a known vendor from a full MAC", () => {
    const r = lookupMac("20:37:06:12:34:56");
    expect(r.vendor).toBe("Cisco Systems, Inc");
    expect(r.ouiFormatted).toBe("20:37:06");
  });

  it("accepts different separators and a bare OUI", () => {
    expect(lookupMac("000C29").vendor).toBe("VMware, Inc.");
    expect(lookupMac("08-00-27-aa-bb-cc").vendor).toBe("VirtualBox (virtual)");
    expect(lookupMac("b827.eb00.0000").vendor).toBe("Raspberry Pi Foundation");
  });

  it("returns null vendor for unknown prefixes", () => {
    expect(lookupMac("123456").vendor).toBeNull();
  });

  it("detects locally-administered and multicast bits", () => {
    // 02:... has the locally-administered bit set.
    expect(lookupMac("020000").locallyAdministered).toBe(true);
    // 01:... has the multicast bit set.
    expect(lookupMac("010000").multicast).toBe(true);
  });

  it("rejects too-short input", () => {
    expect(() => lookupMac("00:11")).toThrow();
  });
});

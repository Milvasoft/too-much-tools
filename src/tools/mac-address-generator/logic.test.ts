import { describe, expect, it } from "vitest";
import { generateMac } from "./logic";

const bytes = new Uint8Array([0xde, 0xad, 0xbe, 0xef, 0x01, 0x02]);

describe("mac-address-generator", () => {
  it("formats with separators and case", () => {
    expect(generateMac(bytes, { separator: ":", uppercase: false })).toBe(
      "de:ad:be:ef:01:02",
    );
    expect(generateMac(bytes, { separator: "-", uppercase: true })).toBe(
      "DE-AD-BE-EF-01-02",
    );
    expect(generateMac(bytes, { separator: ".", uppercase: false })).toBe(
      "dead.beef.0102",
    );
    expect(generateMac(bytes, { separator: "", uppercase: true })).toBe(
      "DEADBEEF0102",
    );
  });

  it("honors a fixed OUI prefix", () => {
    expect(
      generateMac(bytes, { separator: ":", uppercase: false, prefix: "00:11:22" }),
    ).toBe("00:11:22:ef:01:02");
  });
});

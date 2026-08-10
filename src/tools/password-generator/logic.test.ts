import { describe, expect, it } from "vitest";
import { estimateEntropyBits, generateKey, generatePassword } from "./logic";

const base = {
  length: 20,
  lowercase: true,
  uppercase: true,
  digits: true,
  symbols: false,
  avoidAmbiguous: false,
};

describe("password-generator", () => {
  it("produces a password of the requested length", () => {
    expect(generatePassword(base)).toHaveLength(20);
  });

  it("respects the selected character sets", () => {
    const pw = generatePassword({ ...base, uppercase: false, digits: false, symbols: false });
    expect(pw).toMatch(/^[a-z]+$/);
  });

  it("throws when no set is selected", () => {
    expect(() =>
      generatePassword({ ...base, lowercase: false, uppercase: false, digits: false, symbols: false }),
    ).toThrow();
  });

  it("generates hex/base64 keys of the right size", () => {
    expect(generateKey(256, "hex")).toHaveLength(64); // 32 bytes → 64 hex chars
    expect(generateKey(128, "base64")).toMatch(/^[A-Za-z0-9+/]+=*$/);
    expect(generateKey(128, "base64url")).not.toMatch(/[+/=]/);
  });

  it("estimates entropy bits", () => {
    expect(estimateEntropyBits(base)).toBeGreaterThan(100);
  });
});

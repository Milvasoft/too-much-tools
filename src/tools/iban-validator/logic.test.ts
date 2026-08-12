import { describe, expect, it } from "vitest";
import { isValidIban, parseIban } from "./logic";

describe("iban-validator", () => {
  it("validates real IBANs", () => {
    expect(isValidIban("GB82 WEST 1234 5698 7654 32")).toBe(true);
    expect(isValidIban("DE89 3704 0044 0532 0130 00")).toBe(true);
    expect(isValidIban("FR14 2004 1010 0505 0001 3M02 606")).toBe(true);
  });

  it("parses components and formats", () => {
    const r = parseIban("de89370400440532013000");
    expect(r.countryCode).toBe("DE");
    expect(r.checkDigits).toBe("89");
    expect(r.formatted).toBe("DE89 3704 0044 0532 0130 00");
    expect(r.valid).toBe(true);
  });

  it("rejects bad checksums and lengths", () => {
    expect(isValidIban("GB82 WEST 1234 5698 7654 33")).toBe(false);
    expect(parseIban("DE00 1234").error).toBeTruthy();
  });

  it("rejects malformed input", () => {
    expect(parseIban("hello").error).toBeTruthy();
  });
});

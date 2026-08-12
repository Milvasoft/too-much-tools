import { describe, expect, it } from "vitest";
import { base32Decode, base32Encode, hotp, totp } from "./logic";

// RFC 4226/6238 test secret: ASCII "12345678901234567890".
const SECRET = new TextEncoder().encode("12345678901234567890");

describe("totp-generator", () => {
  it("round-trips base32", () => {
    expect(base32Encode(SECRET)).toBe("GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ");
    expect(new TextDecoder().decode(base32Decode("GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ"))).toBe(
      "12345678901234567890",
    );
  });

  it("matches RFC 4226 HOTP vectors", async () => {
    expect(await hotp(SECRET, 0)).toBe("755224");
    expect(await hotp(SECRET, 1)).toBe("287082");
    expect(await hotp(SECRET, 9)).toBe("520489");
  });

  it("matches the RFC 6238 TOTP vector at T=59", async () => {
    const r = await totp(SECRET, { now: 59, digits: 8, algorithm: "SHA-1" });
    expect(r.code).toBe("94287082");
  });

  it("reports seconds remaining in the period", async () => {
    const r = await totp(SECRET, { now: 45, period: 30 });
    expect(r.secondsRemaining).toBe(15);
  });

  it("rejects invalid base32", () => {
    expect(() => base32Decode("1!")).toThrow();
  });
});

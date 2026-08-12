import { describe, expect, it } from "vitest";
import { analyzePassword } from "./logic";

describe("password-strength-analyser", () => {
  it("scores an empty password as very weak", () => {
    const r = analyzePassword("");
    expect(r.score).toBe(0);
    expect(r.entropyBits).toBe(0);
  });

  it("rates a short numeric PIN weak", () => {
    const r = analyzePassword("1234");
    expect(r.poolSize).toBe(10);
    expect(r.score).toBeLessThanOrEqual(1);
    expect(r.warnings).toContain("Digits only.");
  });

  it("rates a long mixed password strong", () => {
    const r = analyzePassword("Tr0ub4dour&3xtraLongPhrase!");
    expect(r.poolSize).toBe(26 + 26 + 10 + 33);
    expect(r.score).toBe(4);
    expect(r.crackTimeText).toBe("centuries");
  });

  it("computes entropy as length × log2(pool)", () => {
    // 8 lowercase letters → 8 * log2(26) ≈ 37.6 bits.
    const r = analyzePassword("abcdefgh");
    expect(r.entropyBits).toBeCloseTo(37.6, 1);
  });
});

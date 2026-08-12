import { describe, expect, it } from "vitest";
import { normalizeEmail } from "./logic";

describe("email-normalizer", () => {
  it("normalizes gmail (dots + tags)", () => {
    expect(normalizeEmail("John.Doe+news@gmail.com").normalized).toBe(
      "johndoe@gmail.com",
    );
    expect(normalizeEmail("a.b.c@googlemail.com").normalized).toBe("abc@gmail.com");
  });

  it("keeps dots for non-gmail but strips tags", () => {
    expect(normalizeEmail("a.b+promo@outlook.com").normalized).toBe(
      "a.b@outlook.com",
    );
  });

  it("reports whether it changed", () => {
    expect(normalizeEmail("plain@example.com").changed).toBe(false);
    expect(normalizeEmail("Plain@example.com").changed).toBe(true);
  });

  it("rejects invalid addresses", () => {
    expect(() => normalizeEmail("not-an-email")).toThrow();
    expect(() => normalizeEmail("@example.com")).toThrow();
  });
});

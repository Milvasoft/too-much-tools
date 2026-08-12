import { describe, expect, it } from "vitest";
import { DEFAULT_OBFUSCATE, obfuscate, type ObfuscateOptions } from "./logic";

const o = (p: Partial<ObfuscateOptions>): ObfuscateOptions => ({
  ...DEFAULT_OBFUSCATE,
  ...p,
});

describe("string-obfuscator", () => {
  it("masks the middle", () => {
    expect(obfuscate("password", o({ keepFirst: 2, keepLast: 2 }))).toBe("pa****rd");
  });

  it("can hide the whole start", () => {
    expect(obfuscate("1234567890", o({ keepFirst: 0, keepLast: 4 }))).toBe(
      "******7890",
    );
  });

  it("keeps spaces when asked", () => {
    expect(obfuscate("ab cd", o({ keepFirst: 1, keepLast: 1, keepSpaces: true }))).toBe(
      "a* *d",
    );
  });

  it("uses a custom mask char", () => {
    expect(obfuscate("secret", o({ keepFirst: 1, keepLast: 1, maskChar: "•" }))).toBe(
      "s••••t",
    );
  });
});

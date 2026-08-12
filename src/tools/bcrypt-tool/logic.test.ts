import { describe, expect, it } from "vitest";
import { detectCost, hashPassword, verifyPassword } from "./logic";

describe("bcrypt-tool", () => {
  it("hashes and verifies a password", async () => {
    const hash = await hashPassword("correct horse", 6);
    expect(hash.startsWith("$2")).toBe(true);
    expect(await verifyPassword("correct horse", hash)).toBe(true);
    expect(await verifyPassword("wrong horse", hash)).toBe(false);
  });

  it("verifies against a known hash", async () => {
    // bcrypt hash of "password" at cost 10.
    const hash = "$2a$10$V6fjV.e7wcxmTa4IhE8acuUn0p1UkKFxgZLwCSHrdaIsH8EPlWiOC";
    expect(await verifyPassword("password", hash)).toBe(true);
    expect(await verifyPassword("Password", hash)).toBe(false);
  });

  it("detects the cost factor", () => {
    expect(detectCost("$2b$12$abcdefghijklmnopqrstuv")).toBe(12);
    expect(detectCost("not-a-hash")).toBeNull();
  });
});

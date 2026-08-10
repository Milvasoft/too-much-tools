import { describe, expect, it } from "vitest";
import { hash, hmac } from "./logic";

describe("hash-generator", () => {
  it("computes known SHA-256 of 'abc'", async () => {
    expect(await hash("abc", "SHA-256")).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
  });

  it("computes known SHA-1 of 'abc'", async () => {
    expect(await hash("abc", "SHA-1")).toBe(
      "a9993e364706816aba3e25717850c26c9cd0d89d",
    );
  });

  it("computes a known HMAC-SHA256", async () => {
    // HMAC-SHA256(key="key", msg="The quick brown fox jumps over the lazy dog")
    expect(
      await hmac("The quick brown fox jumps over the lazy dog", "key", "SHA-256"),
    ).toBe("f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8");
  });

  it("produces different digests per algorithm", async () => {
    const a = await hash("x", "SHA-256");
    const b = await hash("x", "SHA-512");
    expect(a).not.toBe(b);
    expect(b).toHaveLength(128);
  });
});

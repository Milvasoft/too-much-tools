import { describe, expect, it } from "vitest";
import { aesDecrypt, aesEncrypt } from "./logic";

describe("aes", () => {
  it("round-trips text", async () => {
    const secret = "the quick brown fox — 世界 😀";
    const blob = await aesEncrypt(secret, "hunter2");
    expect(blob).not.toContain(secret);
    expect(await aesDecrypt(blob, "hunter2")).toBe(secret);
  });

  it("produces different ciphertext each time (random salt/iv)", async () => {
    const a = await aesEncrypt("x", "pw");
    const b = await aesEncrypt("x", "pw");
    expect(a).not.toBe(b);
  });

  it("fails with the wrong passphrase", async () => {
    const blob = await aesEncrypt("secret", "right");
    await expect(aesDecrypt(blob, "wrong")).rejects.toThrow();
  });

  it("requires a passphrase", async () => {
    await expect(aesEncrypt("x", "")).rejects.toThrow();
  });
});

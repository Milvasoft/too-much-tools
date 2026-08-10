import { describe, expect, it } from "vitest";
import { generateRsaKeyPair } from "./logic";

describe("rsa-keygen", () => {
  it("generates a PEM key pair", async () => {
    const { publicKey, privateKey } = await generateRsaKeyPair(2048);
    expect(publicKey.startsWith("-----BEGIN PUBLIC KEY-----")).toBe(true);
    expect(publicKey.trimEnd().endsWith("-----END PUBLIC KEY-----")).toBe(true);
    expect(privateKey.startsWith("-----BEGIN PRIVATE KEY-----")).toBe(true);
    // Lines are wrapped at 64 chars.
    const body = publicKey.split("\n").slice(1, -1);
    expect(body.every((l) => l.length <= 64)).toBe(true);
  });

  it("produces distinct pairs", async () => {
    const a = await generateRsaKeyPair(2048);
    const b = await generateRsaKeyPair(2048);
    expect(a.privateKey).not.toBe(b.privateKey);
  });
});

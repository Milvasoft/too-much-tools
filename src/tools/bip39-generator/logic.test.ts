import { describe, expect, it } from "vitest";
import {
  bytesToHex,
  entropyToMnemonic,
  mnemonicToEntropy,
  mnemonicToSeed,
  validateMnemonic,
} from "./logic";

const ALL_ABANDON =
  "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about";

describe("bip39-generator", () => {
  it("matches the canonical zero-entropy vector", async () => {
    const entropy = new Uint8Array(16); // all zeros
    expect(await entropyToMnemonic(entropy)).toBe(ALL_ABANDON);
  });

  it("recovers entropy from a mnemonic", async () => {
    const entropy = await mnemonicToEntropy(ALL_ABANDON);
    expect(bytesToHex(entropy)).toBe("00000000000000000000000000000000");
  });

  it("derives the Trezor seed vector (passphrase TREZOR)", async () => {
    const seed = await mnemonicToSeed(ALL_ABANDON, "TREZOR");
    expect(bytesToHex(seed)).toBe(
      "c55257c360c07c72029aebc1b53c05ed0362ada38ead3e3e9efa3708e53495531f09a6987599d18264c1e1c92f2cf141630c7a3c4ab7c81b2f001698e7463b04",
    );
  });

  it("rejects a bad checksum and unknown words", async () => {
    const bad =
      "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon";
    expect(await validateMnemonic(bad)).toBe(false);
    expect(await validateMnemonic("not a real bip39 phrase here at all now")).toBe(
      false,
    );
  });

  it("round-trips random 24-word entropy", async () => {
    const entropy = new Uint8Array(32).map((_, i) => (i * 37 + 11) & 0xff);
    const mnemonic = await entropyToMnemonic(entropy);
    expect(mnemonic.split(" ")).toHaveLength(24);
    expect(bytesToHex(await mnemonicToEntropy(mnemonic))).toBe(bytesToHex(entropy));
  });
});

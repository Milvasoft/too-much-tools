import { describe, expect, it } from "vitest";
import { binaryToText, textToBinary } from "./logic";

describe("binary-text", () => {
  it("encodes ASCII to 8-bit binary", () => {
    expect(textToBinary("A")).toBe("01000001");
    expect(textToBinary("Hi")).toBe("01001000 01101001");
  });

  it("round-trips text through binary", () => {
    const s = "Hello, world!";
    expect(binaryToText(textToBinary(s))).toBe(s);
  });

  it("handles multi-byte UTF-8 characters", () => {
    const s = "é😀ü";
    expect(binaryToText(textToBinary(s))).toBe(s);
  });

  it("decodes an unbroken bit run", () => {
    expect(binaryToText("0100100001101001")).toBe("Hi");
  });

  it("rejects invalid characters and bad lengths", () => {
    expect(() => binaryToText("0101 2")).toThrow();
    expect(() => binaryToText("0101")).toThrow();
  });

  it("returns empty for empty input", () => {
    expect(textToBinary("")).toBe("");
    expect(binaryToText("   ")).toBe("");
  });
});

import { describe, expect, it } from "vitest";
import { computeTextStats } from "./logic";

describe("computeTextStats", () => {
  it("counts an empty string as all zeros", () => {
    const s = computeTextStats("");
    expect(s.characters).toBe(0);
    expect(s.words).toBe(0);
    expect(s.lines).toBe(0);
    expect(s.bytes).toBe(0);
  });

  it("counts words and lines", () => {
    const s = computeTextStats("hello world\nsecond line");
    expect(s.words).toBe(4);
    expect(s.lines).toBe(2);
  });

  it("counts UTF-8 bytes vs code points for multibyte chars", () => {
    const s = computeTextStats("é😀");
    // 'é' = 2 bytes, '😀' = 4 bytes
    expect(s.bytes).toBe(6);
    // Two code points, but UTF-16 length is 3 (emoji is a surrogate pair).
    expect(s.characters).toBe(2);
    expect(s.utf16).toBe(3);
  });

  it("excludes whitespace from charactersNoSpaces", () => {
    const s = computeTextStats("a b\tc\n");
    expect(s.charactersNoSpaces).toBe(3);
  });

  it("counts sentences", () => {
    expect(computeTextStats("One. Two! Three?").sentences).toBe(3);
  });
});

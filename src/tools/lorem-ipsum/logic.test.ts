import { describe, expect, it } from "vitest";
import { generateLorem } from "./logic";

describe("lorem-ipsum", () => {
  it("generates the requested number of paragraphs", () => {
    expect(generateLorem(3, "paragraphs").split("\n\n")).toHaveLength(3);
  });

  it("can start with 'Lorem ipsum'", () => {
    expect(generateLorem(2, "sentences", true).startsWith("Lorem ipsum")).toBe(true);
  });

  it("generates a word count", () => {
    expect(generateLorem(10, "words").split(" ")).toHaveLength(10);
  });
});

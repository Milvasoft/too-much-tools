import { describe, expect, it } from "vitest";
import { textToNato } from "./logic";

describe("text-to-nato", () => {
  it("spells letters and digits", () => {
    expect(textToNato("abc")).toBe("Alfa Bravo Charlie");
    expect(textToNato("A1")).toBe("Alfa One");
  });

  it("handles spaces and punctuation", () => {
    expect(textToNato("hi.")).toBe("Hotel India Stop");
  });

  it("brackets unknown characters", () => {
    expect(textToNato("é")).toBe("[é]");
  });

  it("supports a custom separator", () => {
    expect(textToNato("ab", " / ")).toBe("Alfa / Bravo");
  });
});

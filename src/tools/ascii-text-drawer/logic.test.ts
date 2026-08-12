import { describe, expect, it } from "vitest";
import { FONTS, renderAscii } from "./logic";

describe("ascii-text-drawer", () => {
  it("renders multi-line ASCII art", () => {
    const art = renderAscii("Hi", "Standard", 80);
    expect(art.split("\n").length).toBeGreaterThan(1);
    expect(art.trim().length).toBeGreaterThan(0);
  });

  it("supports every bundled font", () => {
    for (const font of FONTS) {
      expect(renderAscii("A", font, 80).length).toBeGreaterThan(0);
    }
  });

  it("rejects an unknown font", () => {
    expect(() => renderAscii("A", "Nope", 80)).toThrow();
  });
});

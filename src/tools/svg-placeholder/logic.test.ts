import { describe, expect, it } from "vitest";
import { generateSvg, svgToDataUri } from "./logic";

describe("svg-placeholder", () => {
  it("builds an SVG with the given size and colors", () => {
    const svg = generateSvg({ width: 300, height: 150, bg: "#333", fg: "#fff" });
    expect(svg).toContain('width="300"');
    expect(svg).toContain('height="150"');
    expect(svg).toContain('fill="#333"');
    expect(svg).toContain("300×150");
  });

  it("uses custom text and escapes it", () => {
    const svg = generateSvg({ width: 100, height: 100, bg: "#000", fg: "#fff", text: "<a>" });
    expect(svg).toContain("&lt;a&gt;");
  });

  it("produces a usable data URI", () => {
    const uri = svgToDataUri(generateSvg({ width: 10, height: 10, bg: "#000", fg: "#fff" }));
    expect(uri.startsWith("data:image/svg+xml")).toBe(true);
  });
});

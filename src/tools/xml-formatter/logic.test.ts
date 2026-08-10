import { describe, expect, it } from "vitest";
import { formatXml, minifyXml } from "./logic";

describe("xml-formatter", () => {
  it("pretty-prints XML with indentation", () => {
    const out = formatXml("<root><a>1</a><b>2</b></root>");
    expect(out).toContain("\n");
    expect(out).toContain("<a>1</a>");
    expect(out.split("\n").length).toBeGreaterThan(1);
  });

  it("preserves attributes", () => {
    expect(formatXml('<a id="5"><b>x</b></a>')).toContain('id="5"');
  });

  it("minifies XML", () => {
    const out = minifyXml("<root>\n  <a>1</a>\n</root>");
    expect(out).toBe("<root><a>1</a></root>");
  });

  it("throws on non-XML", () => {
    expect(() => formatXml("not xml at all")).toThrow();
  });
});

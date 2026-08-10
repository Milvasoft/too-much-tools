import { describe, expect, it } from "vitest";
import { formatXml, minifyXml, parseXmlTree } from "./logic";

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

  it("parses XML into a tree with attributes and text", () => {
    const tree = parseXmlTree('<note id="1"><to>Ada</to></note>');
    expect(tree).toHaveLength(1);
    const note = tree[0];
    expect(note.type).toBe("element");
    if (note.type !== "element") return;
    expect(note.name).toBe("note");
    expect(note.attributes).toEqual([{ name: "id", value: "1" }]);
    const to = note.children[0];
    expect(to.type).toBe("element");
    if (to.type !== "element") return;
    expect(to.name).toBe("to");
    expect(to.children[0]).toEqual({ type: "text", text: "Ada" });
  });
});

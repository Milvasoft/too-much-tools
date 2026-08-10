import { describe, expect, it } from "vitest";
import { jsonToXml, xmlToJson } from "./logic";

describe("json-xml", () => {
  it("converts XML to JSON with typed values", () => {
    const json = JSON.parse(xmlToJson("<r><a>1</a><b>text</b></r>"));
    expect(json).toEqual({ r: { a: 1, b: "text" } });
  });

  it("converts JSON to XML", () => {
    const xml = jsonToXml('{"note":{"to":"A","from":"B"}}');
    expect(xml).toContain("<note>");
    expect(xml).toContain("<to>A</to>");
    expect(xml).toContain("<from>B</from>");
  });

  it("round-trips element structure", () => {
    const xml = jsonToXml('{"root":{"item":["x","y"]}}');
    const back = JSON.parse(xmlToJson(xml));
    expect(back.root.item).toEqual(["x", "y"]);
  });

  it("preserves attributes", () => {
    const json = JSON.parse(xmlToJson('<a id="5">hi</a>'));
    expect(json.a["@_id"]).toBe(5);
  });
});

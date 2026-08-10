import { describe, expect, it } from "vitest";
import { jsonToString, stringToJson } from "./logic";

describe("json-string", () => {
  it("stringifies JSON into an escaped literal", () => {
    expect(jsonToString('{ "a": 1 }')).toBe('"{\\"a\\":1}"');
  });

  it("parses a quoted string literal back to pretty JSON", () => {
    expect(stringToJson('"{\\"a\\":1}"')).toBe('{\n  "a": 1\n}');
  });

  it("accepts a bare escaped body", () => {
    expect(JSON.parse(stringToJson('{\\"a\\":1}'))).toEqual({ a: 1 });
  });

  it("accepts raw JSON too", () => {
    expect(JSON.parse(stringToJson('{"a":1}'))).toEqual({ a: 1 });
  });

  it("round-trips", () => {
    const original = { name: "Ada", nested: { x: [1, 2] }, active: true };
    const literal = jsonToString(JSON.stringify(original));
    expect(JSON.parse(stringToJson(literal))).toEqual(original);
  });

  it("throws on invalid JSON", () => {
    expect(() => jsonToString("{not json}")).toThrow();
  });
});

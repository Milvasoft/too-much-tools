import { describe, expect, it } from "vitest";
import { jsonToYaml, yamlToJson } from "./logic";

describe("json-yaml", () => {
  it("converts JSON to YAML", () => {
    const yaml = jsonToYaml('{"name":"Ada","tags":["a","b"],"nested":{"x":1}}');
    expect(yaml).toContain("name: Ada");
    expect(yaml).toContain("- a");
    expect(yaml).toContain("x: 1");
  });

  it("converts YAML to JSON", () => {
    const json = JSON.parse(yamlToJson("name: Ada\nage: 30\nlist:\n  - 1\n  - 2\n"));
    expect(json).toEqual({ name: "Ada", age: 30, list: [1, 2] });
  });

  it("round-trips", () => {
    const original = { a: 1, b: [true, null, "x"], c: { d: "e" } };
    const back = JSON.parse(yamlToJson(jsonToYaml(JSON.stringify(original))));
    expect(back).toEqual(original);
  });

  it("throws on invalid JSON", () => {
    expect(() => jsonToYaml("{not json}")).toThrow();
  });
});

import { describe, expect, it } from "vitest";
import { jsonToToml, tomlToJson } from "./logic";

describe("json-toml", () => {
  it("round-trips a JSON object through TOML", () => {
    const json = JSON.stringify({
      title: "TOML",
      owner: { name: "Ada" },
      ports: [80, 443],
      enabled: true,
    });
    const toml = jsonToToml(json);
    expect(JSON.parse(tomlToJson(toml))).toEqual(JSON.parse(json));
  });

  it("parses TOML to JSON", () => {
    expect(JSON.parse(tomlToJson('a = 1\nb = "x"'))).toEqual({ a: 1, b: "x" });
  });

  it("throws on invalid TOML", () => {
    expect(() => tomlToJson("= nope")).toThrow();
  });
});

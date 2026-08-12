import { describe, expect, it } from "vitest";
import { formatYaml, yamlToJson } from "./logic";

describe("yaml-viewer", () => {
  it("normalizes messy YAML", () => {
    const out = formatYaml("name:    Ada\nroles: [admin, user]\n");
    expect(out).toContain("name: Ada");
    expect(out).toContain("- admin");
  });

  it("can sort keys", () => {
    const out = formatYaml("b: 2\na: 1\n", true);
    expect(out.indexOf("a: 1")).toBeLessThan(out.indexOf("b: 2"));
  });

  it("converts YAML to JSON", () => {
    expect(JSON.parse(yamlToJson("a: 1\nb: two\n"))).toEqual({ a: 1, b: "two" });
  });

  it("throws on invalid YAML", () => {
    expect(() => formatYaml("a: [1, 2\n")).toThrow();
  });
});

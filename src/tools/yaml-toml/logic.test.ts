import { describe, expect, it } from "vitest";
import { load } from "js-yaml";
import { tomlToYaml, yamlToToml } from "./logic";

describe("yaml-toml", () => {
  it("converts YAML to TOML", () => {
    const toml = yamlToToml("name: Ada\nports:\n  - 80\n  - 443\n");
    expect(toml).toContain('name = "Ada"');
    expect(toml).toContain("ports = [");
  });

  it("round-trips through TOML back to an equivalent object", () => {
    const yaml = "title: T\nowner:\n  name: Ada\nenabled: true\n";
    const toml = yamlToToml(yaml);
    expect(load(tomlToYaml(toml))).toEqual(load(yaml));
  });

  it("rejects a non-mapping YAML root", () => {
    expect(() => yamlToToml("- 1\n- 2\n")).toThrow();
  });
});

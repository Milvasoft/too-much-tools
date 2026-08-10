import { describe, expect, it } from "vitest";
import { validateConfig } from "./logic";

describe("config-validator", () => {
  it("flags invalid YAML", () => {
    const r = validateConfig("a: [1, 2", "yaml");
    expect(r.valid).toBe(false);
    expect(r.errors[0]).toContain("Invalid YAML");
  });

  it("validates docker-compose services", () => {
    const ok = validateConfig("services:\n  web:\n    image: nginx", "docker-compose");
    expect(ok.valid).toBe(true);
    const missing = validateConfig("version: '3'\n", "docker-compose");
    expect(missing.valid).toBe(false);
    expect(missing.errors.some((e) => e.includes("services"))).toBe(true);
  });

  it("warns about service without image/build", () => {
    const r = validateConfig("services:\n  web:\n    ports: ['80:80']", "docker-compose");
    expect(r.warnings.some((w) => w.includes("image"))).toBe(true);
  });

  it("validates kubernetes required fields across docs", () => {
    const ok = validateConfig(
      "apiVersion: v1\nkind: Pod\nmetadata:\n  name: p\n---\napiVersion: v1\nkind: Service\nmetadata:\n  name: s",
      "kubernetes",
    );
    expect(ok.valid).toBe(true);
    const bad = validateConfig("kind: Pod\n", "kubernetes");
    expect(bad.valid).toBe(false);
    expect(bad.errors.some((e) => e.includes("apiVersion"))).toBe(true);
  });
});

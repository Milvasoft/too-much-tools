import { describe, expect, it } from "vitest";
import { generateSchema, validateJson } from "./logic";

describe("json-schema generate", () => {
  it("infers types, properties and required", () => {
    const schema = JSON.parse(
      generateSchema('{"id":1,"name":"Ada","active":true,"tags":["x"]}'),
    );
    expect(schema.type).toBe("object");
    expect(schema.properties.id).toEqual({ type: "integer" });
    expect(schema.properties.name).toEqual({ type: "string" });
    expect(schema.properties.tags).toEqual({ type: "array", items: { type: "string" } });
    expect(schema.required).toEqual(["id", "name", "active", "tags"]);
  });
});

describe("json-schema validate", () => {
  const schema = JSON.stringify({
    type: "object",
    properties: { age: { type: "integer" }, name: { type: "string" } },
    required: ["name"],
  });

  it("passes valid data", () => {
    const r = validateJson('{"name":"Ada","age":30}', schema);
    expect(r.valid).toBe(true);
    expect(r.errors).toEqual([]);
  });

  it("reports validation errors", () => {
    const r = validateJson('{"age":"thirty"}', schema);
    expect(r.valid).toBe(false);
    expect(r.errors.length).toBeGreaterThan(0);
  });

  it("handles invalid JSON gracefully", () => {
    const r = validateJson("{bad}", schema);
    expect(r.valid).toBe(false);
    expect(r.errors[0]).toContain("not valid JSON");
  });

  it("round-trips generate → validate", () => {
    const data = '{"id":1,"name":"Ada"}';
    const gen = generateSchema(data);
    expect(validateJson(data, gen).valid).toBe(true);
  });
});

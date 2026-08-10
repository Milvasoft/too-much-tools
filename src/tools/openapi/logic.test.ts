import { describe, expect, it } from "vitest";
import { overview, parseSpec, schemasToCsharp } from "./logic";

const SPEC = JSON.stringify({
  openapi: "3.0.0",
  info: { title: "Demo API", version: "1.2.0" },
  paths: {
    "/users": {
      get: { summary: "List users" },
      post: { operationId: "createUser" },
    },
  },
  components: {
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "integer", format: "int64" },
          name: { type: "string" },
          created_at: { type: "string", format: "date-time" },
          tags: { type: "array", items: { type: "string" } },
          address: { $ref: "#/components/schemas/Address" },
        },
      },
    },
  },
});

describe("openapi", () => {
  it("parses JSON and extracts an overview", () => {
    const o = overview(parseSpec(SPEC));
    expect(o.title).toBe("Demo API");
    expect(o.specVersion).toBe("3.0.0");
    expect(o.operations).toContainEqual({ path: "/users", method: "GET", summary: "List users" });
    expect(o.operations.find((op) => op.method === "POST")?.summary).toBe("createUser");
    expect(o.schemaNames).toEqual(["User"]);
  });

  it("parses YAML too", () => {
    const o = overview(parseSpec("openapi: 3.0.0\ninfo:\n  title: Y\n  version: '1'\npaths: {}\n"));
    expect(o.title).toBe("Y");
  });

  it("generates C# models with correct type mapping", () => {
    const cs = schemasToCsharp(parseSpec(SPEC));
    expect(cs).toContain("public class User");
    expect(cs).toContain("public long Id { get; set; }");
    expect(cs).toContain("public string Name { get; set; }");
    expect(cs).toContain("public DateTime CreatedAt { get; set; }");
    expect(cs).toContain("public List<string> Tags { get; set; }");
    expect(cs).toContain("public Address Address { get; set; }");
    expect(cs).toContain('[JsonPropertyName("created_at")]');
  });
});

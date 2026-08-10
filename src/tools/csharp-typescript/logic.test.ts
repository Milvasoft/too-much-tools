import { describe, expect, it } from "vitest";
import { csharpToTypeScript, typeScriptToCsharp } from "./logic";

const CS = `public class User
{
    public string Name { get; set; }
    public int Age { get; set; }
    public bool Active { get; set; }
    public int? Score { get; set; }
    public List<string> Tags { get; set; }
    public Dictionary<string, int> Counts { get; set; }
}`;

describe("csharp → typescript", () => {
  it("maps primitives, nullable, list and dictionary", () => {
    const ts = csharpToTypeScript(CS);
    expect(ts).toContain("export interface User {");
    expect(ts).toContain("Name: string;");
    expect(ts).toContain("Age: number;");
    expect(ts).toContain("Active: boolean;");
    expect(ts).toContain("Score: number | null;");
    expect(ts).toContain("Tags: string[];");
    expect(ts).toContain("Counts: Record<string, number>;");
  });
});

describe("typescript → csharp", () => {
  it("maps types and optional properties", () => {
    const ts = `export interface User {
      name: string;
      age: number;
      active: boolean;
      score?: number;
      tags: string[];
    }`;
    const cs = typeScriptToCsharp(ts);
    expect(cs).toContain("public class User");
    expect(cs).toContain("public string Name { get; set; }");
    expect(cs).toContain("public double Age { get; set; }");
    expect(cs).toContain("public bool Active { get; set; }");
    expect(cs).toContain("public double? Score { get; set; }");
    expect(cs).toContain("public List<string> Tags { get; set; }");
  });

  it("adds JsonPropertyName for camelCase keys", () => {
    const cs = typeScriptToCsharp("interface X { user_name: string; }");
    expect(cs).toContain('[JsonPropertyName("user_name")]');
    expect(cs).toContain("public string UserName { get; set; }");
  });

  it("throws when nothing to parse", () => {
    expect(() => typeScriptToCsharp("const x = 1;")).toThrow();
  });
});

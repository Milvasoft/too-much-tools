import { describe, expect, it } from "vitest";
import { explainRegex, runRegex, translateDotNet } from "./logic";

describe("runRegex", () => {
  it("returns all global matches with groups", () => {
    const r = runRegex("(\\w)(\\w)", "g", "ab cd");
    expect(r.matches).toHaveLength(2);
    expect(r.matches[0].groups).toEqual(["a", "b"]);
    expect(r.matches[0].index).toBe(0);
  });

  it("captures named groups", () => {
    const r = runRegex("(?<year>\\d{4})", "", "2026");
    expect(r.matches[0].namedGroups.year).toBe("2026");
  });

  it("reports invalid patterns", () => {
    const r = runRegex("(", "", "x");
    expect(r.error).toBeTruthy();
    expect(r.matches).toHaveLength(0);
  });

  it("does not infinite-loop on zero-length matches", () => {
    const r = runRegex("a*", "g", "aXa");
    expect(r.matches.length).toBeGreaterThan(0);
  });

  it("computes replacement", () => {
    const r = runRegex("(\\d+)", "g", "a1b2", "#$1");
    expect(r.replacement).toBe("a#1b#2");
  });

  it("leaves $N literal when the group doesn't exist (JS semantics)", () => {
    const r = runRegex("x", "g", "x", "$121");
    expect(r.replacement).toBe("$121");
  });

  it("translates common .NET constructs", () => {
    expect(translateDotNet("(?'year'\\d{4})")).toBe("(?<year>\\d{4})");
    expect(translateDotNet("\\Aabc\\z")).toBe("^abc$");
    const r = runRegex("(?'y'\\d{4})", "", "2026", undefined, "dotnet");
    expect(r.matches[0].namedGroups.y).toBe("2026");
  });
});

describe("explainRegex", () => {
  it("describes anchors, classes and quantifiers", () => {
    const tokens = explainRegex("^\\d{3}-\\w+$");
    const map = Object.fromEntries(tokens.map((t) => [t.token, t.description]));
    expect(map["^"]).toContain("Start");
    expect(map["\\d"]).toContain("digit");
    expect(map["{3}"]).toContain("Exactly 3");
    expect(map["-"]).toContain("Literal");
    expect(map["\\w"]).toContain("word");
    expect(map["+"]).toContain("One or more");
    expect(map["$"]).toContain("End");
  });

  it("describes groups, sets and named groups", () => {
    const named = explainRegex("(?<year>[0-9]{4})");
    expect(named.some((t) => /Named capturing group “year”/.test(t.description))).toBe(true);
    expect(named.some((t) => /in the set/.test(t.description))).toBe(true);
  });

  it("marks lazy quantifiers", () => {
    const tokens = explainRegex("a+?");
    expect(tokens.find((t) => t.token === "+?")?.description).toContain("lazy");
  });
});

import { describe, expect, it } from "vitest";
import { parameterize } from "./logic";

describe("sql-parameterizer", () => {
  it("extracts string and number literals", () => {
    const r = parameterize(
      "SELECT * FROM users WHERE id = 5 AND name = 'Ada'",
      "at",
    );
    expect(r.query).toBe("SELECT * FROM users WHERE id = @p1 AND name = @p2");
    expect(r.params).toEqual([
      { name: "p1", value: 5 },
      { name: "p2", value: "Ada" },
    ]);
  });

  it("handles escaped quotes in strings", () => {
    const r = parameterize("WHERE name = 'O''Brien'", "at");
    expect(r.params[0].value).toBe("O'Brien");
  });

  it("does not touch numbers inside identifiers", () => {
    const r = parameterize("SELECT col1, x2 FROM t WHERE a = 3", "at");
    expect(r.query).toContain("col1");
    expect(r.query).toContain("x2");
    expect(r.params).toEqual([{ name: "p1", value: 3 }]);
  });

  it("supports positional and dollar styles", () => {
    expect(parameterize("a = 1 AND b = 2", "question").query).toBe("a = ? AND b = ?");
    expect(parameterize("a = 1", "dollar").query).toBe("a = $1");
  });
});

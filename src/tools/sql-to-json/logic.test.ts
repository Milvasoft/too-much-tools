import { describe, expect, it } from "vitest";
import { sqlToJson } from "./logic";

describe("sql-to-json", () => {
  it("parses a multi-row insert with columns", () => {
    const json = JSON.parse(
      sqlToJson(
        "INSERT INTO users (id, name, active) VALUES (1, 'Ada', true), (2, 'O''Brien', NULL);",
      ),
    );
    expect(json).toEqual([
      { id: 1, name: "Ada", active: true },
      { id: 2, name: "O'Brien", active: null },
    ]);
  });

  it("falls back to column1..N without a column list", () => {
    const json = JSON.parse(sqlToJson("INSERT INTO t VALUES (1, 'x');"));
    expect(json).toEqual([{ column1: 1, column2: "x" }]);
  });

  it("handles multiple statements", () => {
    const json = JSON.parse(
      sqlToJson("INSERT INTO t (a) VALUES (1); INSERT INTO t (a) VALUES (2);"),
    );
    expect(json).toEqual([{ a: 1 }, { a: 2 }]);
  });

  it("throws when there is no insert", () => {
    expect(() => sqlToJson("SELECT * FROM t")).toThrow();
  });
});

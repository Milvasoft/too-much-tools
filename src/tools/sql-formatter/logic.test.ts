import { describe, expect, it } from "vitest";
import { formatSql } from "./logic";

const OPTS = { dialect: "sql" as const, keywordCase: "upper" as const, tabWidth: 2 };

describe("sql-formatter", () => {
  it("formats and uppercases keywords", () => {
    const out = formatSql("select a,b from t where x=1", OPTS);
    expect(out).toContain("SELECT");
    expect(out).toContain("FROM");
    expect(out).toContain("WHERE");
    expect(out.split("\n").length).toBeGreaterThan(1);
  });

  it("respects lower keyword case", () => {
    const out = formatSql("SELECT A FROM T", { ...OPTS, keywordCase: "lower" });
    expect(out).toContain("select");
    expect(out).toContain("from");
  });

  it("indents nested clauses", () => {
    const out = formatSql("select a from t where x in (1,2,3)", OPTS);
    expect(out).toMatch(/\n\s+/); // has indentation
  });
});

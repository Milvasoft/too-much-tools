import { describe, expect, it } from "vitest";
import { diffText } from "./logic";

describe("diffText", () => {
  it("marks identical text as all equal", () => {
    const r = diffText("a\nb\nc", "a\nb\nc");
    expect(r.added).toBe(0);
    expect(r.removed).toBe(0);
    expect(r.rows.every((row) => row.type === "equal")).toBe(true);
  });

  it("detects an added line", () => {
    const r = diffText("a\nb", "a\nb\nc");
    expect(r.added).toBe(1);
    expect(r.removed).toBe(0);
  });

  it("pairs replaced lines as modified", () => {
    const r = diffText("hello", "world");
    expect(r.changed).toBe(1);
    const row = r.rows[0];
    expect(row.left).toBe("hello");
    expect(row.right).toBe("world");
  });

  it("honors ignoreCase", () => {
    const eq = diffText("Hello", "hello", { ignoreCase: true });
    expect(eq.changed + eq.added + eq.removed).toBe(0);
    const neq = diffText("Hello", "hello");
    expect(neq.changed).toBe(1);
  });

  it("honors ignoreWhitespace", () => {
    const r = diffText("a  b", "a b", { ignoreWhitespace: true });
    expect(r.rows[0].type).toBe("equal");
  });
});

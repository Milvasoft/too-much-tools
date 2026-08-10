import { describe, expect, it } from "vitest";
import { diffJson, diffValues } from "./logic";

describe("json-diff", () => {
  it("detects no changes for equal structures", () => {
    expect(diffValues({ a: 1, b: [1, 2] }, { a: 1, b: [1, 2] })).toEqual([]);
  });

  it("is insensitive to object key order", () => {
    expect(diffValues({ a: 1, b: 2 }, { b: 2, a: 1 })).toEqual([]);
  });

  it("reports added, removed and changed", () => {
    const r = diffJson(
      JSON.stringify({ a: 1, b: 2, obj: { x: 1 } }),
      JSON.stringify({ a: 1, b: 3, c: 4, obj: { x: 1 } }),
    );
    expect(r.changed).toBe(1); // b: 2 -> 3
    expect(r.added).toBe(1); // c
    expect(r.removed).toBe(0);
    const changed = r.changes.find((c) => c.type === "changed");
    expect(changed?.path).toBe("$.b");
    expect(changed?.left).toBe(2);
    expect(changed?.right).toBe(3);
  });

  it("diffs arrays by index", () => {
    const r = diffValues([1, 2, 3], [1, 9, 3, 4]);
    expect(r.find((c) => c.path === "$[1]")?.type).toBe("changed");
    expect(r.find((c) => c.path === "$[3]")?.type).toBe("added");
  });
});

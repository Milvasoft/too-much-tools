import { describe, expect, it } from "vitest";
import { columnsOf, normalizeRows } from "./logic";

describe("json-excel", () => {
  it("wraps a single object into one row", () => {
    expect(normalizeRows('{"a":1}')).toEqual([{ a: 1 }]);
  });

  it("accepts an array of objects", () => {
    expect(normalizeRows('[{"a":1},{"a":2}]')).toEqual([{ a: 1 }, { a: 2 }]);
  });

  it("rejects arrays of primitives", () => {
    expect(() => normalizeRows("[1,2,3]")).toThrow();
  });

  it("computes the union of columns in order", () => {
    expect(columnsOf([{ a: 1 }, { b: 2 }, { a: 3, c: 4 }])).toEqual(["a", "b", "c"]);
  });
});

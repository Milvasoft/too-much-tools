import { describe, expect, it } from "vitest";
import { queryJsonPath } from "./logic";

const DOC = JSON.stringify({
  store: {
    book: [
      { author: "Ada", price: 10 },
      { author: "Grace", price: 20 },
    ],
  },
});

describe("jsonpath", () => {
  it("selects nested array values", () => {
    expect(queryJsonPath(DOC, "$.store.book[*].author").values).toEqual([
      "Ada",
      "Grace",
    ]);
  });

  it("supports filters", () => {
    expect(queryJsonPath(DOC, "$.store.book[?(@.price>15)].author").values).toEqual([
      "Grace",
    ]);
  });

  it("returns pointers for matches", () => {
    const r = queryJsonPath(DOC, "$.store.book[0].author");
    expect(r.values).toEqual(["Ada"]);
    expect(r.paths[0]).toContain("book");
  });

  it("returns empty for no match", () => {
    expect(queryJsonPath(DOC, "$.nope").values).toEqual([]);
  });
});

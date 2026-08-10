import { describe, expect, it } from "vitest";
import { buildQueryString, parseQueryString } from "./logic";

describe("query-string", () => {
  it("builds a query string with encoding", () => {
    expect(buildQueryString('{"q":"a b","page":2}')).toBe("q=a+b&page=2");
  });

  it("expands arrays to repeated keys", () => {
    expect(buildQueryString('{"tag":["a","b"]}')).toBe("tag=a&tag=b");
  });

  it("parses a query string to JSON", () => {
    expect(JSON.parse(parseQueryString("?q=a+b&page=2"))).toEqual({
      q: "a b",
      page: "2",
    });
  });

  it("collapses repeated keys into arrays", () => {
    expect(JSON.parse(parseQueryString("tag=a&tag=b"))).toEqual({ tag: ["a", "b"] });
  });

  it("rejects non-object JSON", () => {
    expect(() => buildQueryString('"x"')).toThrow();
  });
});

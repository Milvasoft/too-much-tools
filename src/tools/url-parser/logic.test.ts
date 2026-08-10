import { describe, expect, it } from "vitest";
import { parsedToJson, parseUrl } from "./logic";

describe("url-parser", () => {
  it("parses URL parts and query params", () => {
    const p = parseUrl("https://user:pw@ex.com:8080/a/b?x=1&y=2&x=3#frag");
    expect(p.protocol).toBe("https:");
    expect(p.hostname).toBe("ex.com");
    expect(p.port).toBe("8080");
    expect(p.pathname).toBe("/a/b");
    expect(p.hash).toBe("#frag");
    expect(p.params).toEqual([
      { key: "x", value: "1" },
      { key: "y", value: "2" },
      { key: "x", value: "3" },
    ]);
  });

  it("collapses repeated params into arrays in JSON", () => {
    const json = JSON.parse(parsedToJson(parseUrl("https://x.com/?a=1&a=2&b=3")));
    expect(json.query).toEqual({ a: ["1", "2"], b: "3" });
  });

  it("throws on invalid URL", () => {
    expect(() => parseUrl("not a url")).toThrow();
  });
});

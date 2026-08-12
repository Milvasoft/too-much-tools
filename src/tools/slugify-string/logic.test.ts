import { describe, expect, it } from "vitest";
import { slugify } from "./logic";

describe("slugify-string", () => {
  it("slugifies typical titles", () => {
    expect(slugify("Hello World!")).toBe("hello-world");
    expect(slugify("  Foo_Bar  ")).toBe("foo-bar");
    expect(slugify("Too Much Tools: The Sequel")).toBe("too-much-tools-the-sequel");
  });

  it("strips diacritics", () => {
    expect(slugify("Héllo Wörld")).toBe("hello-world");
    expect(slugify("Crème brûlée")).toBe("creme-brulee");
  });

  it("respects options", () => {
    expect(slugify("Hello World", { separator: "_" })).toBe("hello_world");
    expect(slugify("Hello World", { lowercase: false })).toBe("Hello-World");
  });

  it("collapses separators", () => {
    expect(slugify("a --- b ___ c")).toBe("a-b-c");
  });
});

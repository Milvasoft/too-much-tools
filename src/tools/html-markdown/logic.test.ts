import { describe, expect, it } from "vitest";
import { htmlToMarkdown } from "./logic";

describe("html-markdown", () => {
  it("converts headings and emphasis", () => {
    expect(htmlToMarkdown("<h1>Hello</h1>")).toBe("# Hello");
    expect(htmlToMarkdown("<p>a <strong>b</strong> <em>c</em></p>")).toBe("a **b** *c*");
  });

  it("converts lists", () => {
    const md = htmlToMarkdown("<ul><li>one</li><li>two</li></ul>");
    expect(md).toMatch(/^-\s+one$/m);
    expect(md).toMatch(/^-\s+two$/m);
  });

  it("converts links", () => {
    expect(htmlToMarkdown('<a href="https://x.com">x</a>')).toBe("[x](https://x.com)");
  });
});

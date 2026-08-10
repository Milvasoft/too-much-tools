import { describe, expect, it } from "vitest";
import { markdownToHtml } from "./logic";

describe("markdownToHtml", () => {
  it("renders headings and emphasis", () => {
    const html = markdownToHtml("# Title\n\nSome **bold** text.");
    expect(html).toContain("<h1");
    expect(html).toContain("<strong>bold</strong>");
  });

  it("renders lists", () => {
    const html = markdownToHtml("- a\n- b");
    expect(html).toContain("<ul>");
    expect(html).toContain("<li>a</li>");
  });

  it("returns empty string for empty input", () => {
    expect(markdownToHtml("")).toBe("");
  });
});

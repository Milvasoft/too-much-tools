import { describe, expect, it } from "vitest";
import { getAllDefinitions, getDefinition } from "@/lib/registry";
import { CATEGORIES } from "@/lib/tool-sdk";
import { CATEGORY_CONTENT } from "./categories";
import { TOOL_CONTENT } from "./registry";

/**
 * The tool UI is client-only, so this prose is the entire indexable body of a
 * tool page. These are the constraints that keep it useful rather than filler:
 * every tool covered, nothing truncated in a search result, nothing duplicated
 * across pages (duplicate boilerplate on 100 near-identical pages is exactly
 * what gets a tool site treated as thin).
 */

const definitions = getAllDefinitions();
const wordCount = (s: string) => s.trim().split(/\s+/).length;

describe("tool content", () => {
  it("exists for every registered tool", () => {
    const missing = definitions.filter((def) => !TOOL_CONTENT[def.id]).map((d) => d.id);
    expect(missing).toEqual([]);
  });

  it("has no orphaned entries", () => {
    const orphans = Object.keys(TOOL_CONTENT).filter((id) => !getDefinition(id));
    expect(orphans).toEqual([]);
  });

  describe.each(Object.entries(TOOL_CONTENT))("%s", (id, content) => {
    it("has a title that fits a search result", () => {
      // Google renders roughly 60 characters, and the layout appends
      // ", Too Much Tools" (16) to whatever is set here.
      expect(content.title.length).toBeGreaterThanOrEqual(8);
      expect(content.title.length).toBeLessThanOrEqual(45);
    });

    it("has a meta description of a usable length", () => {
      expect(content.metaDescription.length).toBeGreaterThanOrEqual(110);
      expect(content.metaDescription.length).toBeLessThanOrEqual(170);
    });

    it("has a substantial intro", () => {
      expect(wordCount(content.intro)).toBeGreaterThanOrEqual(45);
    });

    it("has 3 to 6 how-to steps", () => {
      expect(content.steps.length).toBeGreaterThanOrEqual(3);
      expect(content.steps.length).toBeLessThanOrEqual(6);
      for (const step of content.steps) expect(step.length).toBeGreaterThan(15);
    });

    it("has 3 to 5 answered questions", () => {
      expect(content.faq.length).toBeGreaterThanOrEqual(3);
      expect(content.faq.length).toBeLessThanOrEqual(5);
      for (const item of content.faq) {
        expect(item.question.endsWith("?")).toBe(true);
        expect(wordCount(item.answer)).toBeGreaterThanOrEqual(12);
      }
    });

    it("links only to tools that exist, and never to itself", () => {
      for (const relatedId of content.related ?? []) {
        expect(relatedId).not.toBe(id);
        expect(
          getDefinition(relatedId),
          `unknown related tool "${relatedId}"`,
        ).toBeDefined();
      }
    });

    it("reaches the word count of a page worth indexing", () => {
      const total =
        wordCount(content.intro) +
        content.steps.reduce((n, s) => n + wordCount(s), 0) +
        (content.notes ?? []).reduce((n, s) => n + wordCount(s), 0) +
        content.faq.reduce((n, f) => n + wordCount(f.question) + wordCount(f.answer), 0);
      expect(total).toBeGreaterThanOrEqual(220);
    });
  });

  it("does not repeat headings, intros or titles across tools", () => {
    for (const field of ["title", "heading", "intro"] as const) {
      const values = Object.values(TOOL_CONTENT).map((c) => c[field].toLowerCase());
      const duplicates = values.filter((v, i) => values.indexOf(v) !== i);
      expect(duplicates, `duplicate ${field}`).toEqual([]);
    }
  });

  it("does not repeat FAQ answers across tools", () => {
    const answers = Object.values(TOOL_CONTENT).flatMap((c) =>
      c.faq.map((f) => f.answer.toLowerCase()),
    );
    const duplicates = answers.filter((a, i) => answers.indexOf(a) !== i);
    expect(duplicates).toEqual([]);
  });
});

describe("category content", () => {
  it("covers every category", () => {
    for (const category of CATEGORIES) {
      expect(CATEGORY_CONTENT[category.id], `missing ${category.id}`).toBeDefined();
    }
  });

  it("has usable titles and descriptions", () => {
    for (const content of Object.values(CATEGORY_CONTENT)) {
      expect(content.title.length).toBeLessThanOrEqual(45);
      expect(content.metaDescription.length).toBeGreaterThanOrEqual(110);
      expect(content.metaDescription.length).toBeLessThanOrEqual(170);
      expect(content.intro.length).toBeGreaterThanOrEqual(1);
    }
  });
});

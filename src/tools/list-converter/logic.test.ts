import { describe, expect, it } from "vitest";
import { DEFAULT_OPTIONS, transformList, type ListOptions } from "./logic";

const opts = (o: Partial<ListOptions>): ListOptions => ({ ...DEFAULT_OPTIONS, ...o });

describe("list-converter", () => {
  it("trims and removes empty lines by default", () => {
    expect(transformList("  a  \n\n b \n", DEFAULT_OPTIONS)).toBe("a\nb");
  });

  it("dedupes and sorts", () => {
    expect(transformList("b\na\nb\nc", opts({ dedupe: true, sort: "asc" }))).toBe(
      "a\nb\nc",
    );
  });

  it("sorts numerically", () => {
    expect(transformList("10\n2\n1", opts({ sort: "numeric" }))).toBe("1\n2\n10");
  });

  it("applies affixes and a custom separator", () => {
    expect(
      transformList("a\nb", opts({ prefix: "'", suffix: "'", separator: ", " })),
    ).toBe("'a', 'b'");
  });

  it("uppercases and reverses", () => {
    expect(transformList("a\nb", opts({ caseTransform: "upper", reverse: true }))).toBe(
      "B\nA",
    );
  });
});

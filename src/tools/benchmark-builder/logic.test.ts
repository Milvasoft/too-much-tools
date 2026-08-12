import { describe, expect, it } from "vitest";
import { computeStats, toMarkdownTable } from "./logic";

describe("benchmark-builder", () => {
  const suites = [
    { name: "Suite 1", values: [5, 10] },
    { name: "Suite 2", values: [8, 12] },
  ];

  it("computes mean, variance and ranking", () => {
    const stats = computeStats(suites);
    expect(stats[0]).toMatchObject({ name: "Suite 1", mean: 7.5, variance: 6.25, rank: 1 });
    expect(stats[1]).toMatchObject({
      name: "Suite 2",
      mean: 10,
      variance: 4,
      rank: 2,
      deltaFromBest: 2.5,
      factor: 1.333,
    });
  });

  it("ignores empty suites", () => {
    const stats = computeStats([...suites, { name: "Empty", values: [] }]);
    expect(stats).toHaveLength(2);
  });

  it("exports a markdown table", () => {
    const md = toMarkdownTable(computeStats(suites), "ms");
    expect(md).toContain("| Position | Suite | Samples | Mean (ms) | Variance |");
    expect(md).toContain("Suite 1");
    expect(md).toContain("×1.333");
  });
});

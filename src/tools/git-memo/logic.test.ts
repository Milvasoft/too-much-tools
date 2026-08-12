import { describe, expect, it } from "vitest";
import { GIT_MEMO, filterGitMemo } from "./logic";

describe("git-memo", () => {
  it("has grouped commands", () => {
    expect(GIT_MEMO.length).toBeGreaterThan(3);
    expect(GIT_MEMO[0].commands.length).toBeGreaterThan(0);
  });

  it("filters by command or description", () => {
    const stash = filterGitMemo("stash");
    expect(stash.flatMap((g) => g.commands).some((c) => c.command.includes("stash"))).toBe(
      true,
    );

    const undo = filterGitMemo("undo");
    expect(undo.length).toBeGreaterThan(0);
  });

  it("returns everything for an empty query", () => {
    expect(filterGitMemo("")).toBe(GIT_MEMO);
  });
});

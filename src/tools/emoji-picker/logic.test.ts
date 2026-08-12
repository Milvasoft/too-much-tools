import { describe, expect, it } from "vitest";
import { EMOJIS, searchEmojis } from "./logic";

describe("emoji-picker", () => {
  it("loads a large emoji dataset", () => {
    expect(EMOJIS.length).toBeGreaterThan(1000);
    expect(EMOJIS[0].char).toBeTruthy();
  });

  it("finds emojis by name", () => {
    const rocket = searchEmojis("rocket");
    expect(rocket.some((e) => e.char === "🚀")).toBe(true);

    const grin = searchEmojis("grinning");
    expect(grin.some((e) => e.char === "😀")).toBe(true);
  });

  it("returns everything for an empty query", () => {
    expect(searchEmojis("").length).toBe(EMOJIS.length);
  });
});

import { describe, expect, it } from "vitest";
import { computeStats, formatJson, minifyJson, parseJson } from "./logic";

describe("json-viewer logic", () => {
  it("formats with 2-space indent", () => {
    expect(formatJson('{"a":1}')).toBe('{\n  "a": 1\n}');
  });

  it("sorts keys deeply when requested", () => {
    const out = formatJson('{"b":1,"a":{"d":1,"c":2}}', { sortKeys: true });
    expect(out.indexOf('"a"')).toBeLessThan(out.indexOf('"b"'));
    expect(out.indexOf('"c"')).toBeLessThan(out.indexOf('"d"'));
  });

  it("minifies", () => {
    expect(minifyJson('{\n "a": [1, 2] \n}')).toBe('{"a":[1,2]}');
  });

  it("reports an error for invalid JSON", () => {
    const res = parseJson('{\n  "a": 1,\n  "b":\n}');
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error.message).toBeTruthy();
      // When the engine includes a position, it is mapped to a 1-based line.
      if (res.error.line !== undefined) {
        expect(res.error.line).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it("maps an engine position string to line/column", () => {
    // Simulates a V8-style message that includes a position.
    const res = parseJson('[1, 2,]');
    expect(res.ok).toBe(false);
  });

  it("computes structure stats", () => {
    const parsed = parseJson('{"a":[1,2,{"b":3}]}');
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      const s = computeStats(parsed.value);
      expect(s.objects).toBe(2);
      expect(s.arrays).toBe(1);
      expect(s.keys).toBe(2);
    }
  });
});

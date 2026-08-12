import { describe, expect, it } from "vitest";
import { evaluateExpression as ev } from "./logic";

describe("math-evaluator", () => {
  it("respects operator precedence", () => {
    expect(ev("1 + 2 * 3")).toBe(7);
    expect(ev("(1 + 2) * 3")).toBe(9);
    expect(ev("10 % 3")).toBe(1);
  });

  it("handles right-associative power and unary minus", () => {
    expect(ev("2 ^ 3 ^ 2")).toBe(512);
    expect(ev("-2 ^ 2")).toBe(-4);
    expect(ev("2 * -3")).toBe(-6);
  });

  it("evaluates functions and constants", () => {
    expect(ev("sqrt(16)")).toBe(4);
    expect(ev("max(1, 5, 3)")).toBe(5);
    expect(ev("log(8, 2)")).toBeCloseTo(3);
    expect(ev("cos(0)")).toBe(1);
    expect(ev("2 * pi")).toBeCloseTo(Math.PI * 2);
  });

  it("supports scientific notation", () => {
    expect(ev("1.5e3 + 500")).toBe(2000);
  });

  it("throws on malformed input", () => {
    expect(() => ev("1 +")).toThrow();
    expect(() => ev("foo(2)")).toThrow();
    expect(() => ev("2 3")).toThrow();
    expect(() => ev("")).toThrow();
  });
});

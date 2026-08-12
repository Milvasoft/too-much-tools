import { describe, expect, it } from "vitest";
import { DEFAULT_PORT_OPTIONS, randomPort, randomPorts } from "./logic";

describe("random-port", () => {
  it("stays within the range", () => {
    for (let i = 0; i < 200; i++) {
      const p = randomPort(DEFAULT_PORT_OPTIONS);
      expect(p).toBeGreaterThanOrEqual(1024);
      expect(p).toBeLessThanOrEqual(65535);
    }
  });

  it("is deterministic with an injected RNG", () => {
    expect(randomPort({ min: 0, max: 9 }, () => 0.5)).toBe(5);
    expect(randomPort({ min: 1024, max: 65535 }, () => 0)).toBe(1024);
    expect(randomPort({ min: 1024, max: 65535 }, () => 0.999999)).toBe(65535);
  });

  it("returns unique ports and caps at the range size", () => {
    const ports = randomPorts(100, { min: 1, max: 5 });
    expect(new Set(ports).size).toBe(ports.length);
    expect(ports.length).toBe(5);
  });
});

import { describe, expect, it } from "vitest";
import { generateMany, ulid, uuidV4, uuidV7 } from "./logic";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

describe("id-generator", () => {
  it("generates valid v4 UUIDs with correct version/variant", () => {
    const id = uuidV4();
    expect(id).toMatch(UUID_RE);
    expect(id[14]).toBe("4");
    expect("89ab").toContain(id[19]);
  });

  it("generates v7 UUIDs that sort by time", () => {
    const a = uuidV7(1_000_000_000_000);
    const b = uuidV7(1_000_000_000_001);
    expect(a).toMatch(UUID_RE);
    expect(a[14]).toBe("7");
    expect(a < b).toBe(true); // lexicographic order tracks time
  });

  it("generates 26-char ULIDs that sort by time", () => {
    const a = ulid(1_000_000_000_000);
    const b = ulid(1_000_000_000_001);
    expect(a).toHaveLength(26);
    expect(a < b).toBe(true);
  });

  it("produces unique ids in bulk", () => {
    const ids = generateMany("uuid4", { count: 500 });
    expect(new Set(ids).size).toBe(500);
  });

  it("respects formatting options", () => {
    const [id] = generateMany("uuid4", {
      count: 1,
      hyphens: false,
      uppercase: true,
      braces: true,
    });
    expect(id).toMatch(/^\{[0-9A-F]{32}\}$/);
  });
});

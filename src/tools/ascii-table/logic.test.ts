import { describe, expect, it } from "vitest";
import { ASCII_TABLE, filterAscii } from "./logic";

describe("ascii-table", () => {
  it("has 128 rows", () => {
    expect(ASCII_TABLE).toHaveLength(128);
  });

  it("describes control codes and printable chars", () => {
    const nul = ASCII_TABLE[0];
    expect(nul.name).toBe("NUL");
    expect(nul.printable).toBe(false);

    const A = ASCII_TABLE[65];
    expect(A.glyph).toBe("A");
    expect(A.hex).toBe("41");
    expect(A.binary).toBe("01000001");
    expect(A.printable).toBe(true);
  });

  it("filters by decimal, hex and name", () => {
    expect(filterAscii("65")[0].glyph).toBe("A");
    expect(filterAscii("0x41")[0].glyph).toBe("A");
    // "escape" matches both DLE ("Data Link Escape") and ESC by description.
    expect(filterAscii("escape").some((r) => r.dec === 27)).toBe(true);
    // An exact-name query resolves to the single control code.
    expect(filterAscii("esc").some((r) => r.name === "ESC")).toBe(true);
  });

  it("returns the full table for an empty query", () => {
    expect(filterAscii("")).toHaveLength(128);
  });
});

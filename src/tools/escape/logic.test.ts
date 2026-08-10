import { describe, expect, it } from "vitest";
import { escapeText, unescapeText, type EscapeTarget } from "./logic";

const roundTrip = (s: string, t: EscapeTarget) =>
  unescapeText(escapeText(s, t), t);

describe("escape", () => {
  it("escapes C# strings", () => {
    expect(escapeText('a"b\nc\t', "csharp")).toBe('a\\"b\\nc\\t');
    expect(unescapeText('a\\"b\\nc', "csharp")).toBe('a"b\nc');
  });

  it("escapes JSON strings", () => {
    expect(escapeText('he said "hi"', "json")).toBe('he said \\"hi\\"');
    expect(roundTrip('tab\there "q"', "json")).toBe('tab\there "q"');
  });

  it("escapes regex metacharacters", () => {
    expect(escapeText("a.b*c(d)", "regex")).toBe("a\\.b\\*c\\(d\\)");
    expect(roundTrip("a.b+c?", "regex")).toBe("a.b+c?");
  });

  it("escapes URLs and HTML", () => {
    expect(escapeText("a b&c", "url")).toBe("a%20b%26c");
    expect(escapeText('<a href="x">&', "html")).toBe(
      "&lt;a href=&quot;x&quot;&gt;&amp;",
    );
    expect(roundTrip('<b>"&\'', "html")).toBe('<b>"&\'');
  });

  it("round-trips C# unicode escapes", () => {
    expect(unescapeText("\\u0041\\u00e9", "csharp")).toBe("Aé");
  });
});

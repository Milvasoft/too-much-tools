import { describe, expect, it } from "vitest";
import { detectContent } from "./logic";

const primary = (s: string) => detectContent(s)[0]?.type;

describe("smart-paste detection", () => {
  it("detects JSON", () => {
    expect(primary('{"name":"John"}')).toBe("json");
    expect(primary("[1, 2, 3]")).toBe("json");
  });

  it("detects a JWT", () => {
    const jwt =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMifQ.sig";
    expect(primary(jwt)).toBe("jwt");
    expect(detectContent(jwt)[0].toolIds).toContain("jwt-decoder");
  });

  it("detects SQL", () => {
    expect(primary("SELECT * FROM users WHERE id = 1;")).toBe("sql");
  });

  it("detects XML vs HTML", () => {
    expect(primary("<note><to>A</to></note>")).toBe("xml");
    expect(primary("<div><p>hi</p></div>")).toBe("html");
  });

  it("detects URL, UUID, timestamp", () => {
    expect(primary("https://example.com/path?x=1")).toBe("url");
    expect(primary("3fa85f64-5717-4562-b3fc-2c963f66afa6")).toBe("uuid");
    expect(primary("1700000000")).toBe("timestamp");
  });

  it("detects a data-URI image", () => {
    expect(primary("data:image/png;base64,AAAA")).toBe("image");
  });

  it("detects CSV and cron", () => {
    expect(primary("a,b,c\n1,2,3")).toBe("csv");
    expect(primary("*/5 * * * *")).toBe("cron");
  });

  it("detects a connection string", () => {
    expect(primary("Server=localhost;Database=test;User Id=sa")).toBe(
      "connection-string",
    );
  });

  it("returns nothing for empty input", () => {
    expect(detectContent("   ")).toEqual([]);
  });
});

import { describe, expect, it } from "vitest";
import { parsePhone } from "./logic";

describe("phone-parser", () => {
  it("parses an international number", () => {
    const r = parsePhone("+1 415 555 2671");
    expect(r.valid).toBe(true);
    const get = (l: string) => r.fields.find((f) => f.label === l)?.value;
    expect(get("Country")).toBe("US");
    expect(get("Calling code")).toBe("+1");
    expect(get("E.164")).toBe("+14155552671");
  });

  it("uses a default country for national input", () => {
    const r = parsePhone("020 7946 0958", "GB");
    expect(r.fields.find((f) => f.label === "Country")?.value).toBe("GB");
    expect(r.fields.find((f) => f.label === "E.164")?.value).toBe("+442079460958");
  });

  it("returns not-valid for junk", () => {
    expect(parsePhone("abc").valid).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import { filterMimes, filterStatuses, lookupMime, lookupStatus } from "./logic";

describe("http-mime", () => {
  it("looks up a status code", () => {
    expect(lookupStatus(404)?.message).toBe("Not Found");
    expect(lookupStatus(200)?.category).toContain("2xx");
  });

  it("looks up a MIME type by extension", () => {
    expect(lookupMime("json")?.type).toBe("application/json");
    expect(lookupMime(".png")?.type).toBe("image/png");
  });

  it("filters statuses by text or code", () => {
    expect(filterStatuses("teapot").some((s) => s.code === 418)).toBe(true);
    expect(filterStatuses("50").every((s) => String(s.code).includes("50"))).toBe(true);
  });

  it("filters mime types", () => {
    expect(filterMimes("image").every((m) => m.type.includes("image"))).toBe(true);
  });
});

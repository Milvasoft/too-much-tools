import { describe, expect, it } from "vitest";
import { claimRows, decodeJwt, isExpired } from "./logic";

// {"alg":"HS256","typ":"JWT"} . {"sub":"123","name":"Ada","iat":1516239022,"exp":9999999999}
const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." +
  "eyJzdWIiOiIxMjMiLCJuYW1lIjoiQWRhIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9." +
  "signature";

describe("jwt-decoder", () => {
  it("decodes header and payload", () => {
    const d = decodeJwt(TOKEN);
    expect(d.header).toEqual({ alg: "HS256", typ: "JWT" });
    expect(d.payload.sub).toBe("123");
    expect(d.payload.name).toBe("Ada");
    expect(d.signature).toBe("signature");
  });

  it("accepts a signature-less 2-segment token", () => {
    const [h, p] = TOKEN.split(".");
    const d = decodeJwt(`${h}.${p}`);
    expect(d.signature).toBe("");
    expect(d.payload.sub).toBe("123");
  });

  it("rejects malformed tokens", () => {
    expect(() => decodeJwt("a.b.c.d")).toThrow(); // too many segments
    expect(() => decodeJwt("!!.!!")).toThrow(); // invalid Base64URL
    expect(() => decodeJwt("onlyone")).toThrow(); // too few segments
  });

  it("flags expiry", () => {
    expect(isExpired({ exp: 1 })).toBe(true);
    expect(isExpired({ exp: 9999999999 })).toBe(false);
  });

  it("renders time claims as ISO dates", () => {
    const rows = claimRows({ iat: 1516239022 });
    expect(rows[0].note).toContain("2018-01-18");
  });
});

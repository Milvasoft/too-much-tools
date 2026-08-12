import { describe, expect, it } from "vitest";
import { basicAuth } from "./logic";

describe("basic-auth-generator", () => {
  it("encodes the canonical RFC example", () => {
    // "Aladdin:open sesame" → QWxhZGRpbjpvcGVuIHNlc2FtZQ==
    const r = basicAuth("Aladdin", "open sesame");
    expect(r.token).toBe("QWxhZGRpbjpvcGVuIHNlc2FtZQ==");
    expect(r.header).toBe("Authorization: Basic QWxhZGRpbjpvcGVuIHNlc2FtZQ==");
  });

  it("handles UTF-8 credentials", () => {
    const r = basicAuth("üser", "pä55");
    // Decodes back to the original "user:pass" bytes.
    const decoded = new TextDecoder().decode(
      Uint8Array.from(atob(r.token), (c) => c.charCodeAt(0)),
    );
    expect(decoded).toBe("üser:pä55");
  });
});

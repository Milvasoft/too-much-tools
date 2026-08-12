import { describe, expect, it } from "vitest";
import { escapeWifi, wifiPayload } from "./logic";

describe("wifi-qr", () => {
  it("builds a WPA payload", () => {
    expect(
      wifiPayload({ ssid: "MyWiFi", password: "secret", encryption: "WPA", hidden: false }),
    ).toBe("WIFI:T:WPA;S:MyWiFi;P:secret;;");
  });

  it("omits the password for open networks", () => {
    expect(
      wifiPayload({ ssid: "Cafe", password: "", encryption: "nopass", hidden: false }),
    ).toBe("WIFI:T:nopass;S:Cafe;;");
  });

  it("marks hidden networks", () => {
    const p = wifiPayload({ ssid: "H", password: "p", encryption: "WPA", hidden: true });
    expect(p).toContain("H:true");
  });

  it("escapes special characters", () => {
    expect(escapeWifi('a;b,c:d"e\\f')).toBe('a\\;b\\,c\\:d\\"e\\\\f');
  });
});

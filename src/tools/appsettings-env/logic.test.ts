import { describe, expect, it } from "vitest";
import { envToJson, jsonToEnv } from "./logic";

const APPSETTINGS = JSON.stringify({
  ConnectionStrings: { Default: "Server=localhost;Database=test" },
  Jwt: { Issuer: "example", ExpirationMinutes: 60 },
  Logging: { Enabled: true },
  Cors: { Origins: ["https://a.com", "https://b.com"] },
});

describe("jsonToEnv", () => {
  it("produces .NET colon format", () => {
    const out = jsonToEnv(APPSETTINGS, "colon");
    expect(out).toContain("ConnectionStrings:Default=Server=localhost;Database=test");
    expect(out).toContain("Jwt:ExpirationMinutes=60");
  });

  it("produces double-underscore format", () => {
    const out = jsonToEnv(APPSETTINGS, "double-underscore");
    expect(out).toContain("Jwt__Issuer=example");
    expect(out).toContain("Logging__Enabled=true");
  });

  it("flattens arrays by index", () => {
    const out = jsonToEnv(APPSETTINGS, "double-underscore");
    expect(out).toContain("Cors__Origins__0=https://a.com");
    expect(out).toContain("Cors__Origins__1=https://b.com");
  });

  it("emits docker-compose and k8s shapes", () => {
    expect(jsonToEnv(APPSETTINGS, "docker-compose")).toContain("environment:");
    expect(jsonToEnv(APPSETTINGS, "k8s-configmap")).toContain("kind: ConfigMap");
  });
});

describe("envToJson", () => {
  it("rebuilds nested objects from double underscore", () => {
    const json = envToJson("Jwt__Issuer=example\nJwt__ExpirationMinutes=60");
    expect(JSON.parse(json)).toEqual({
      Jwt: { Issuer: "example", ExpirationMinutes: 60 },
    });
  });

  it("rebuilds nested objects from colon", () => {
    const json = envToJson("ConnectionStrings:Default=abc");
    expect(JSON.parse(json)).toEqual({ ConnectionStrings: { Default: "abc" } });
  });

  it("coerces booleans, numbers and null", () => {
    const json = envToJson("A=true\nB=42\nC=null\nD=hello");
    expect(JSON.parse(json)).toEqual({ A: true, B: 42, C: null, D: "hello" });
  });

  it("rebuilds arrays from numeric segments", () => {
    const json = envToJson("Cors__Origins__0=a\nCors__Origins__1=b");
    expect(JSON.parse(json)).toEqual({ Cors: { Origins: ["a", "b"] } });
  });

  it("round-trips appsettings", () => {
    const env = jsonToEnv(APPSETTINGS, "double-underscore");
    const back = JSON.parse(envToJson(env));
    expect(back).toEqual(JSON.parse(APPSETTINGS));
  });

  it("ignores comments and export prefixes", () => {
    const json = envToJson("# comment\nexport Jwt__Issuer=x");
    expect(JSON.parse(json)).toEqual({ Jwt: { Issuer: "x" } });
  });
});

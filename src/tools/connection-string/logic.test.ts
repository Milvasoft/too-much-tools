import { describe, expect, it } from "vitest";
import {
  connectionStringToJson,
  jsonToConnectionString,
  parseConnectionString,
} from "./logic";

describe("connection-string", () => {
  it("parses key/value pairs preserving case", () => {
    const parsed = parseConnectionString(
      "Server=localhost;Database=test;User Id=sa;Password=p@ss",
    );
    expect(parsed).toEqual({
      Server: "localhost",
      Database: "test",
      "User Id": "sa",
      Password: "p@ss",
    });
  });

  it("keeps '=' inside values", () => {
    expect(parseConnectionString("Data=a=b;X=1")).toEqual({ Data: "a=b", X: "1" });
  });

  it("ignores empty segments", () => {
    expect(parseConnectionString("A=1;;B=2;")).toEqual({ A: "1", B: "2" });
  });

  it("round-trips", () => {
    const cs = "Server=localhost;Database=test";
    expect(jsonToConnectionString(connectionStringToJson(cs))).toBe(cs);
  });

  it("rejects non-object JSON", () => {
    expect(() => jsonToConnectionString("[1,2]")).toThrow();
  });
});

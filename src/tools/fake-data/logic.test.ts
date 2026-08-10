import { describe, expect, it } from "vitest";
import { formatOutput, generateRows, generateValue } from "./logic";

describe("fake-data", () => {
  it("generates rows matching the schema", () => {
    const rows = generateRows(
      [
        { name: "id", type: "uuid" },
        { name: "email", type: "email" },
      ],
      5,
    );
    expect(rows).toHaveLength(5);
    expect(Object.keys(rows[0])).toEqual(["id", "email"]);
    expect(String(rows[0].email)).toContain("@");
  });

  it("produces valid value types", () => {
    expect(typeof generateValue("int")).toBe("number");
    expect(typeof generateValue("boolean")).toBe("boolean");
    expect(String(generateValue("ipv4"))).toMatch(/^\d+\.\d+\.\d+\.\d+$/);
  });

  it("formats as JSON, CSV and SQL", () => {
    const rows = [{ id: 1, name: "Ada" }];
    expect(JSON.parse(formatOutput(rows, "json"))).toEqual(rows);
    expect(formatOutput(rows, "csv")).toBe("id,name\n1,Ada");
    expect(formatOutput(rows, "sql", "users")).toContain(
      'INSERT INTO users ("id", "name") VALUES (1, \'Ada\');',
    );
  });
});

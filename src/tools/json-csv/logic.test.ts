import { describe, expect, it } from "vitest";
import { csvToJson, jsonToCsv, parseCsv } from "./logic";

describe("json-csv", () => {
  it("converts array of objects to CSV with a header", () => {
    const csv = jsonToCsv('[{"a":1,"b":"x"},{"a":2,"b":"y"}]');
    expect(csv).toBe("a,b\n1,x\n2,y");
  });

  it("unions columns across rows", () => {
    const csv = jsonToCsv('[{"a":1},{"b":2}]');
    expect(csv.split("\n")[0]).toBe("a,b");
  });

  it("quotes fields containing commas, quotes and newlines", () => {
    const csv = jsonToCsv('[{"a":"x,y","b":"he said \\"hi\\""}]');
    expect(csv).toContain('"x,y"');
    expect(csv).toContain('"he said ""hi"""');
  });

  it("parses quoted CSV correctly", () => {
    const rows = parseCsv('a,b\n"1,2","he said ""hi"""');
    expect(rows[1]).toEqual(["1,2", 'he said "hi"']);
  });

  it("converts CSV to JSON coercing scalars", () => {
    const json = JSON.parse(csvToJson("a,b,c\n1,true,text"));
    expect(json).toEqual([{ a: 1, b: true, c: "text" }]);
  });

  it("round-trips", () => {
    const original = '[{"id":1,"name":"Ada"},{"id":2,"name":"Grace"}]';
    expect(JSON.parse(csvToJson(jsonToCsv(original)))).toEqual(JSON.parse(original));
  });
});

import { describe, expect, it } from "vitest";
import { fromOctal, fromSymbolic, toOctal, toSymbolic } from "./logic";

describe("chmod-calculator", () => {
  it("converts octal to symbolic", () => {
    expect(toSymbolic(fromOctal("755"))).toBe("rwxr-xr-x");
    expect(toSymbolic(fromOctal("644"))).toBe("rw-r--r--");
    expect(toSymbolic(fromOctal("777"))).toBe("rwxrwxrwx");
  });

  it("converts symbolic to octal", () => {
    expect(toOctal(fromSymbolic("rwxr-xr-x"))).toBe("755");
    expect(toOctal(fromSymbolic("rw-r--r--"))).toBe("644");
  });

  it("tolerates a leading zero", () => {
    expect(toSymbolic(fromOctal("0755"))).toBe("rwxr-xr-x");
  });

  it("rejects bad input", () => {
    expect(() => fromOctal("8")).toThrow();
    expect(() => fromOctal("75")).toThrow();
    expect(() => fromSymbolic("rwx")).toThrow();
  });
});

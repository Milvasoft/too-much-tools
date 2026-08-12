import { describe, expect, it } from "vitest";
import { numeronym, numeronymText } from "./logic";

describe("numeronym-generator", () => {
  it("makes classic numeronyms", () => {
    expect(numeronym("internationalization")).toBe("i18n");
    expect(numeronym("accessibility")).toBe("a11y");
    expect(numeronym("localization")).toBe("l10n");
    expect(numeronym("kubernetes")).toBe("k8s");
  });

  it("leaves short words alone", () => {
    expect(numeronym("cat")).toBe("cat");
    expect(numeronym("go")).toBe("go");
  });

  it("transforms words within a sentence", () => {
    expect(numeronymText("accessibility and localization")).toBe("a11y and l10n");
  });
});

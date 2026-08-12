import { describe, expect, it } from "vitest";
import { describeKeyEvent } from "./logic";

describe("keycode-info", () => {
  it("describes a letter key", () => {
    const info = describeKeyEvent({
      key: "a",
      code: "KeyA",
      keyCode: 65,
      which: 65,
      location: 0,
      altKey: false,
      ctrlKey: false,
      shiftKey: false,
      metaKey: false,
    });
    expect(info.code).toBe("KeyA");
    expect(info.keyCode).toBe(65);
    expect(info.locationName).toBe("Standard");
    expect(info.modifiers).toEqual([]);
  });

  it("labels space and collects modifiers", () => {
    const info = describeKeyEvent({
      key: " ",
      code: "Space",
      keyCode: 32,
      location: 0,
      altKey: true,
      ctrlKey: true,
      shiftKey: false,
      metaKey: false,
    });
    expect(info.key).toBe("Space");
    expect(info.modifiers).toEqual(["Ctrl", "Alt"]);
    expect(info.which).toBe(32);
  });

  it("names numpad location", () => {
    const info = describeKeyEvent({
      key: "1",
      code: "Numpad1",
      keyCode: 97,
      location: 3,
      altKey: false,
      ctrlKey: false,
      shiftKey: false,
      metaKey: false,
    });
    expect(info.locationName).toBe("Numpad");
  });
});

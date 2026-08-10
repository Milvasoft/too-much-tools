import { describe, expect, it } from "vitest";
import { convertCase, splitWords } from "./logic";

describe("case-converter", () => {
  it("splits camelCase, snake and separators into words", () => {
    expect(splitWords("helloWorld")).toEqual(["hello", "World"]);
    expect(splitWords("hello_world-foo bar")).toEqual(["hello", "world", "foo", "bar"]);
    expect(splitWords("HTTPServer")).toEqual(["HTTP", "Server"]);
  });

  it("converts to common cases", () => {
    const s = "hello world example";
    expect(convertCase(s, "camel")).toBe("helloWorldExample");
    expect(convertCase(s, "pascal")).toBe("HelloWorldExample");
    expect(convertCase(s, "snake")).toBe("hello_world_example");
    expect(convertCase(s, "kebab")).toBe("hello-world-example");
    expect(convertCase(s, "constant")).toBe("HELLO_WORLD_EXAMPLE");
  });

  it("round-trips through camel and back to words", () => {
    expect(convertCase("user_id_value", "camel")).toBe("userIdValue");
    expect(convertCase("userIdValue", "snake")).toBe("user_id_value");
  });

  it("handles empty input", () => {
    expect(convertCase("", "camel")).toBe("");
  });
});

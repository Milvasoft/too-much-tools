# Testing

Tests focus on the part of a tool that matters most and is easiest to get wrong:
its **pure transformation logic**. That's why logic lives in `logic.ts`,
separate from React.

## Running tests

```bash
pnpm test          # run once
pnpm test:watch    # watch mode
```

Tests use [Vitest](https://vitest.dev). Config is in
[`vitest.config.ts`](../vitest.config.ts); logic runs in a Node environment and
test files are matched by `src/**/*.test.ts`.

## What to test

- **Happy path** — the core transformation produces the expected output.
- **Edge cases** — empty input, whitespace, Unicode/multibyte, very large input,
  malformed input, boundary values.
- **Round-trips** — encode/decode and to/from conversions should be lossless
  (e.g. `decodeBase64(encodeBase64(x)) === x`, appsettings ↔ env).
- **Error handling** — invalid input yields a helpful error, not a crash.

Especially test the tools where correctness is subtle: `csharp-to-json`,
`appsettings-env`, `base64`, URL encoding, case transformations, JSON
conversions.

## What not to test

Don't write tests that just restate the implementation. Test observable
**behavior**, so refactors don't break the suite for no reason.

## Example

```ts
import { describe, expect, it } from "vitest";
import { decodeBase64, encodeBase64 } from "./logic";

describe("base64", () => {
  it("encodes ASCII", () => {
    expect(encodeBase64("hello")).toBe("aGVsbG8=");
  });

  it("round-trips Unicode", () => {
    const s = "héllo 😀 世界";
    expect(decodeBase64(encodeBase64(s))).toBe(s);
  });

  it("throws on invalid characters", () => {
    expect(() => decodeBase64("not*base*64")).toThrow();
  });
});
```

## Testing components

Component behavior is mostly a thin shell over `logic.ts`. If you do add
component/interaction tests, keep them light — the logic is where the real
coverage should be. Browser-only APIs (e.g. `DOMPurify`, `crypto`,
`Worker`) belong in the component and are exercised in the app, not in the Node
logic tests.

## Before a PR

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

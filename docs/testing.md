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

- **Happy path**, the core transformation produces the expected output.
- **Edge cases**, empty input, whitespace, Unicode/multibyte, very large input,
  malformed input, boundary values.
- **Round-trips**, encode/decode and to/from conversions should be lossless
  (e.g. `decodeBase64(encodeBase64(x)) === x`, appsettings ↔ env).
- **Error handling**, invalid input yields a helpful error, not a crash.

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
component/interaction tests, keep them light, the logic is where the real
coverage should be. Browser-only APIs (e.g. `DOMPurify`, `crypto`,
`Worker`) belong in the component and are exercised in the app, not in the Node
logic tests.

### Tools with no `logic.ts`

A handful of tools have no extractable pure logic, because the work _is_ the
browser API (canvas, the File API, `navigator`, `contenteditable`):

`qr-generator`, `barcode-generator`, `base64-image`, `image-compressor`,
`csv-viewer`, `device-information`, `html-wysiwyg-editor`

For these the E2E specs are the coverage, not an extra on top of it, see
`tests/tools-images.spec.ts` and `tests/tools-data.spec.ts`. If you change one
of these components the unit suite will tell you nothing, run `pnpm test:e2e`.

## End-to-end tests (Playwright)

E2E specs live in `tests/*.spec.ts` and drive a real browser against a locally
served build. Coverage:

- **App shell:** homepage search, the command palette (`Ctrl`/`⌘ K`), theme
  toggling, routing.
- **Every tool has a functional test** that drives its UI and asserts real
  output (grouped by category in `tools-*.spec.ts`), plus a smoke test that all
  ~44 pages load without hitting the error boundary or not-found.
- **Send To** end-to-end: output flows into a compatible tool, and incompatible
  destinations are not offered.
- **Tool page content** (`tool-page.spec.ts`): the server-rendered prose,
  related-tool links, category breadcrumb and the JSON-LD graph. The tool UI is
  client-only, so nothing else would fail if that content silently vanished.

```bash
# first time: download the browser
pnpm exec playwright install chromium

pnpm test:e2e          # headless run (starts the dev server automatically)
pnpm test:e2e:ui       # interactive UI mode
```

By default Playwright starts `pnpm dev` and tests `http://localhost:3000`. To
test an already-running server or a deployed preview instead:

```bash
PLAYWRIGHT_BASE_URL=https://too-much-tools.pages.dev pnpm test:e2e
```

Notes for authoring E2E tests:

- The editor is CodeMirror; set its value with the `setEditor` helper in
  `tests/helpers.ts` (it uses `insertText`, so bracket auto-close doesn't
  corrupt structured input like JSON).
- Prefer role/label/placeholder locators over CSS where possible.

## Before a PR

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

`pnpm test` runs the fast unit suite; run `pnpm test:e2e` when you touch UI flows.

# Creating a Tool

This is the guide you'll use most. A tool is a folder of four files plus one
line in the registry.

## The fast path

```bash
pnpm create-tool <tool-id> "Display Name" <category>
# e.g.
pnpm create-tool url-encode "URL Encode / Decode" web
```

This scaffolds `src/tools/url-encode/` with `definition.ts`, `logic.ts`,
`logic.test.ts`, `component.tsx`, and **registers it** in
`src/tools/registry.ts`. Then you just fill in the blanks.

`<category>` must be one of the category ids in
[`src/lib/tool-sdk/categories.ts`](../src/lib/tool-sdk/categories.ts)
(`json`, `dotnet`, `encoding`, `security`, `text`, `devutils`, `sql`,
`datetime`, `data`, `images`, `web`). It defaults to `devutils`.

## The four files

### 1. `definition.ts` — metadata

Keep this light: **no heavy imports, no React component**. The registry imports
every definition eagerly for search, categories and the command palette.

```ts
import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "url-encode",              // URL-safe id; also the route /tools/url-encode
  name: "URL Encode / Decode",
  description: "Percent-encode or decode text and URLs — all local.",
  category: "web",
  keywords: ["url", "encode", "decode", "percent", "uri", "querystring"],
  execution: "local",            // "local" | "server" | "hybrid"
  inputType: "text",             // what a Send-To may hand this tool
  outputType: "url",             // what this tool emits
  popular: false,                // optional: show in homepage "popular"
});
```

Good keywords matter — they power search. Add aliases users might type
(`token` → JWT decoder, `env`/`appsettings` → the env-var converter).

### 2. `logic.ts` — pure functions

All real work lives here as pure, framework-free functions. This is what gets
unit-tested, what a Web Worker can run, and what tool chaining could reuse.

```ts
export function encodeUrl(input: string): string {
  return encodeURIComponent(input);
}

export function decodeUrl(input: string): string {
  return decodeURIComponent(input);
}
```

No DOM access, no React, no side effects. If you need the browser (e.g.
`DOMPurify`, `crypto`), keep it out of `logic.ts` or guard it and call it from
the component. See how `markdown-viewer` sanitizes in the component, not the
logic.

### 3. `logic.test.ts` — tests

Every non-trivial tool needs tests, including edge cases (empty input, Unicode,
malformed input). Test **behavior**, not implementation details.

```ts
import { describe, expect, it } from "vitest";
import { decodeUrl, encodeUrl } from "./logic";

describe("url-encode", () => {
  it("round-trips reserved characters", () => {
    const s = "a b&c=d/?#";
    expect(decodeUrl(encodeUrl(s))).toBe(s);
  });
});
```

Run with `pnpm test`.

### 4. `component.tsx` — the UI

A Client Component (`"use client"`) with a **default export**. It receives
`ToolComponentProps` (`{ initialInput?: string }`) — that's how a Send-To seeds
the tool. Treat `initialInput` as ephemeral; never persist it.

Reuse the shared building blocks instead of rolling your own:

- `ToolEditor` — the editor surface (line numbers, monospace, font-size pref).
- `ConverterLayout` — two-column input/output for converters.
- `Button`, `CopyButton`, `FavoriteButton` — actions.
- `SendToMenu` — the Send-To dropdown (only needs your definition + output).

```tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { encodeUrl } from "./logic";

export default function UrlEncodeTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "");
  const definition = getDefinition("url-encode")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const output = useMemo(() => encodeUrl(input), [input]);

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <ToolEditor label="Input" value={input} onChange={setInput} minRows={16} />
      <ToolEditor
        label="Output"
        value={output}
        readOnly
        minRows={16}
        actions={
          <>
            <CopyButton size="sm" variant="ghost" value={output} />
            <SendToMenu source={definition} value={output} />
          </>
        }
      />
    </div>
  );
}
```

Use theme tokens for styling (`text-foreground`, `bg-surface`, `border-border`,
`text-accent`) — never hardcoded hex colors. See the
[Design System](./design-system.md).

## Register it (if you didn't use the generator)

Add one entry to `src/tools/registry.ts`:

```ts
import urlEncode from "./url-encode/definition";
// …
export const TOOL_ENTRIES: ToolEntry[] = [
  // …
  { definition: urlEncode, load: () => import("./url-encode/component") },
];
```

The `load` thunk **must** be a dynamic `import()` — that's what code-splits the
tool.

## Heavy tools: add a Web Worker

If your tool can receive large inputs (big JSON, large diffs, images), move the
expensive work to a worker. See [Web Workers](./web-workers.md) and the
`text-compare` tool for a complete example with a main-thread fallback.

## Checklist

- [ ] `definition.ts` with accurate `execution`, `inputType`, `outputType`, keywords
- [ ] `logic.ts` pure and framework-free
- [ ] `logic.test.ts` covering edge cases
- [ ] `component.tsx` using shared components and theme tokens
- [ ] Registered in `src/tools/registry.ts`
- [ ] No input sent anywhere, logged, or placed in a URL
- [ ] `pnpm typecheck && pnpm lint && pnpm test && pnpm build` all pass

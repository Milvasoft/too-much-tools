# Contributing to Too Much Tools

Thanks for helping build tools developers can trust with sensitive data. This
document is the short version; the [`docs/`](./docs/README.md) folder has the
full reference:

- [Getting Started](./docs/getting-started.md) · [Architecture](./docs/architecture.md)
- [Creating a Tool](./docs/creating-a-tool.md) · [Tool SDK Reference](./docs/tool-sdk-reference.md)
- [Send To](./docs/send-to.md) · [Web Workers](./docs/web-workers.md) · [Design System](./docs/design-system.md)
- [State & Preferences](./docs/state-management.md) · [Privacy & Security](./docs/privacy-and-security.md) · [Testing](./docs/testing.md)

## Golden rules

1. **Local by default.** If a tool can run in the browser, it must. Never send
   tool input to a server, third party, analytics, or log. Never put it in a URL.
2. **Logic is pure and separate from UI.** All transformation logic lives in
   `logic.ts` as pure functions. Components only handle state and rendering.
3. **Tools don't know about each other.** Compatibility and navigation go
   through the registry and the type system, never import one tool from another.
4. **Small footprint.** Before adding a dependency, ask whether it's really
   needed. Before adding a big abstraction, ask whether it still makes sense at
   100+ tools.

## Project layout

```
src/
  app/                      # App Router: home, /tools/[toolId], /tools/category/[id],
                            # robots.ts, sitemap.ts
  components/
    command-palette/        # Ctrl/⌘K palette (tools + actions)
    home/                   # homepage browser, tool cards
    layout/                 # app header
    theme/                  # ThemeProvider, toggle
    tool/                   # ToolHeader, ToolEditor, SendToMenu, ConverterLayout…
    ui/                     # Button, CopyButton, ExecutionBadge, FavoriteButton…
  lib/
    tool-sdk/               # ToolDefinition, ToolContent, categories, defineTool
    registry/               # registry access, search, Send-To compatibility
    content/                # server-only page copy, structured data, JSON-LD
    preferences/            # local-only preference store + hooks
    transfer/               # in-memory Send-To payload buffer
    worker/                 # Web Worker client/handler helpers
  tools/
    registry.ts             # THE list of installed tools (one entry each)
    <tool-id>/
      definition.ts         # metadata (light; no heavy imports, no component)
      logic.ts              # pure transformation logic
      logic.test.ts         # unit tests for the logic
      component.tsx         # React UI (Client Component)
      content.ts            # server-rendered page copy (intro, steps, FAQ)
      worker.ts             # optional: offload heavy logic to a Web Worker
```

### Why one app instead of a multi-package monorepo?

The spec sketched `packages/core`, `packages/ui`, `tools/*`. We deliberately use
a **single Next.js app with strict internal modules** instead. It preserves the
same modular/plugin philosophy, a tool SDK, a registry, and self-contained tool
folders, while keeping `docker run` trivial and onboarding a contributor to a
single `pnpm install`. The module boundaries (`lib/tool-sdk`, `lib/registry`,
`components/ui`, `tools/*`) are the seams you'd otherwise get from packages; they
can be extracted into real packages later without touching tool code.

## Anatomy of a tool

### 1. `definition.ts`, metadata

```ts
import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "base64", // URL-safe id; also the route /tools/base64
  name: "Base64 Encode / Decode",
  description: "One sentence, no marketing.",
  category: "encoding",
  keywords: ["base64", "b64", "encode", "decode"],
  execution: "local", // "local" | "server" | "hybrid"
  inputType: "text", // what a Send-To may hand this tool
  outputType: "base64", // what this tool emits
  popular: true, // optional
});
```

Keep this file **light**, no heavy libraries, no React component. The registry
imports every definition eagerly (for search, categories, the palette), so heavy
imports here would bloat the initial bundle.

### 2. `logic.ts`, pure functions

All real work goes here as pure, framework-free functions. This is what gets
unit-tested, what a Web Worker runs, and what tool chaining could reuse.

### 3. `logic.test.ts`, tests

Every tool with non-trivial logic must have tests, including edge cases. Test
behavior, not implementation details.

```bash
pnpm test
```

### 4. `component.tsx`, the UI

A Client Component (`"use client"`) with a default export. It accepts
`ToolComponentProps` (`{ initialInput?: string }`), that's how a **Send To**
seeds the tool. Treat `initialInput` as ephemeral; never persist it.

Reuse the shared building blocks: `ToolEditor`, `ConverterLayout`, `Button`,
`CopyButton`, `SendToMenu`. Reference theme tokens (`text-foreground`,
`bg-surface`, `border-border`, `text-accent`), never hardcoded hex colors.

### 5. `content.ts`, the page copy

The component is loaded with `ssr: false`, so it renders nothing into the
initial HTML. `content.ts` is the server-rendered half of the page: a title and
meta description, an intro, how-to steps, optional notes, 3-5 answered
questions and a few related tool ids. Write it from what `logic.ts` actually
does, then run `pnpm generate:content`.

`src/lib/content/content.test.ts` enforces the mechanics (lengths, counts, valid
`related` ids, nothing duplicated across tools). See
[Creating a Tool](./docs/creating-a-tool.md) for the full shape.

### 6. Register it

Add one entry to `src/tools/registry.ts`:

```ts
import base64 from "./base64/definition";
// …
export const TOOL_ENTRIES: ToolEntry[] = [
  { definition: base64, load: () => import("./base64/component") },
];
```

The `load` thunk is a dynamic import, that's what makes each tool code-split.
`pnpm create-tool <id>` scaffolds the folder and inserts this entry for you.

## How the pieces work

### Execution modes & the privacy badge

`ExecutionBadge` renders from `definition.execution`. There is no per-page
hand-written privacy text, change the metadata and the badge follows.

### Input/output types & Send To

`ToolDataType` describes what flows between tools. `lib/registry/compatibility.ts`
computes which tools can receive a given output (e.g. everything accepts `text`;
JSON tools accept a JWT payload). `SendToMenu` shows only compatible targets,
stages the payload **in memory** via `lib/transfer`, navigates, and the
destination consumes it once through `ToolRunner`. Payloads never go in the URL.

### Web Workers

For expensive work (large diffs, big JSON, images), add a `worker.ts`:

```ts
import { handleWorkerMessages } from "@/lib/worker/workerClient";
import { compute } from "./logic";
handleWorkerMessages(compute);
```

and in the component call it via `WorkerClient` above a size threshold, with a
main-thread fallback (see `text-compare`). Don't spawn a worker for tiny inputs.

### Preferences

Anything user-specific and **non-sensitive** (favorites, recents, theme, editor
font size, cron dialect) goes through `lib/preferences`. Never persist tool
input/output or secrets.

## Coding conventions

- TypeScript strict mode; explicit types on public functions.
- Prefer small pure functions and reusable primitives over premature abstraction.
- No `eval`, no unsanitized HTML injection (sanitize with DOMPurify when
  rendering user-supplied HTML/Markdown), no user code execution.
- Run before opening a PR:

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

## Checklist for a new tool

- [ ] `definition.ts` with accurate `execution`, `inputType`, `outputType`, keywords
- [ ] `logic.ts` pure and framework-free
- [ ] `logic.test.ts` covering edge cases
- [ ] `component.tsx` using shared components and theme tokens
- [ ] `content.ts` written from the real behaviour, then `pnpm generate:content`
- [ ] Registered in `src/tools/registry.ts`
- [ ] No input sent anywhere, logged, or placed in a URL
- [ ] `pnpm typecheck && pnpm lint && pnpm test && pnpm build` all pass

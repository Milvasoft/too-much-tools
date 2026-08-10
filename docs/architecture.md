# Architecture

Too Much Tools is a **single Next.js (App Router) application** with strict
internal module boundaries. It behaves like a plugin system: a small **tool
SDK**, a **registry**, and self-contained **tool folders**.

## The big picture

```
                     ┌─────────────────────────────┐
                     │        src/tools/<id>/       │
                     │  definition.ts (metadata)    │
                     │  logic.ts      (pure)        │
                     │  component.tsx (UI)          │
                     │  worker.ts     (optional)    │
                     └───────────────┬─────────────┘
                                     │ one entry each
                                     ▼
                        src/tools/registry.ts
                     (definition + lazy `load()` thunk)
                                     │
        ┌────────────────────────────┼────────────────────────────┐
        ▼                            ▼                            ▼
  lib/registry (search,       app/tools/[toolId]           components/
  compatibility, lookups)     (SSG route + SEO)            command-palette,
        │                            │                     home, tool, ui
        ▼                            ▼
  homepage, palette,          ToolRunner (client):
  Send-To targets             records recent, consumes
                              transfer, dynamic-imports
                              the tool component
```

Everything the portal shows — pages, search, categories, navigation, Send-To
destinations — is **derived from the registry**. There are no `if (tool === …)`
switch statements anywhere.

## Layers

### 1. Tool SDK — `src/lib/tool-sdk`

Defines the contract and vocabulary:

- `ToolDefinition` — the metadata every tool exports.
- `ToolDataType` — the data types that flow between tools (`text`, `json`, `jwt`…).
- `ToolExecution` — `local | server | hybrid`.
- `ToolCategory` / `CATEGORIES` — the category catalog.
- `defineTool()` — a typed identity helper for authoring definitions.

This layer imports nothing heavy. See the
[Tool SDK Reference](./tool-sdk-reference.md).

### 2. Registry — `src/tools/registry.ts` + `src/lib/registry`

`registry.ts` is the **single source of truth** for installed tools. Each entry
pairs a (light) `definition` with a `load` thunk — a dynamic import of the
tool's component:

```ts
export const TOOL_ENTRIES: ToolEntry[] = [
  { definition: base64, load: () => import("./base64/component") },
  // …
];
```

`lib/registry` builds lookups, search, and Send-To compatibility on top of that
list. Because definitions are light, importing them all eagerly is cheap; the
components stay behind `load` thunks so they're **code-split**.

### 3. Routing — `src/app`

- `app/page.tsx` renders the homepage shell; `HomeBrowser` (client) does search,
  recents, favorites and category browsing.
- `app/tools/[toolId]/page.tsx` is statically generated for every tool
  (`generateStaticParams`) and produces SEO metadata from the tool's definition
  (`generateMetadata`). It renders the server `ToolHeader` and the client
  `ToolRunner`.

### 4. The tool runtime — `components/tool/ToolRunner.tsx`

A client component that takes only the **tool id** (functions can't cross the
server→client boundary). On mount it records the tool in "recently used",
consumes any staged Send-To payload as `initialInput`, and lazily loads the
component via `next/dynamic`.

## Data flow inside a tool

```
   user input ──▶ component state ──▶ logic.ts (pure) ──▶ output
                                          │
                        (optional) Web Worker for heavy inputs
```

Keeping logic pure and outside React is what makes it testable, worker-runnable,
and reusable for tool chaining.

## Why one app instead of a multi-package monorepo?

The original design sketched `packages/core`, `packages/ui`, and `tools/*` as
separate packages. We deliberately use **one app with strict internal modules**
instead:

- **Simpler contribution.** One `pnpm install`, one place to run, no package
  graph to wire up. Lower barrier for first-time contributors.
- **Trivial self-hosting.** A single `docker build` with Next.js standalone
  output — no publishing or linking of internal packages.
- **Same modularity.** The seams you'd get from packages already exist as module
  boundaries: `lib/tool-sdk`, `lib/registry`, `components/ui`, `tools/*`. Tools
  never import each other; they only depend on the SDK and shared components.

If the project ever needs to publish reusable pieces (e.g. a standalone tool
SDK), those boundaries can be extracted into real packages without touching tool
code.

## Performance model

- **Code splitting:** each tool component is a dynamic import; opening one tool
  does not download any other tool's JavaScript.
- **SSG:** tool pages are prerendered as static HTML for fast first paint and SEO.
- **Web Workers:** heavy transforms run off the main thread above a size
  threshold, with a main-thread fallback. See [Web Workers](./web-workers.md).

## Related reading

- [Send To & Tool Chaining](./send-to.md)
- [State & Preferences](./state-management.md)
- [Privacy & Security](./privacy-and-security.md)

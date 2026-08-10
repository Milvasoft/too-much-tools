# Getting Started

## Prerequisites

- **Node.js** 20 or newer
- **pnpm** 9 (the repo pins it via the `packageManager` field; enable it with
  `corepack enable`)

## Install & run

```bash
corepack enable          # makes pnpm available
pnpm install
pnpm dev                 # http://localhost:3000
```

## Scripts

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `pnpm dev`          | Start the dev server (hot reload).            |
| `pnpm build`        | Production build (Next.js standalone output). |
| `pnpm start`        | Run the production build.                     |
| `pnpm test`         | Run unit tests once (Vitest).                 |
| `pnpm test:watch`   | Run tests in watch mode.                      |
| `pnpm typecheck`    | `tsc --noEmit`.                               |
| `pnpm lint`         | ESLint (flat config).                         |
| `pnpm format`       | Prettier write.                               |
| `pnpm create-tool`  | Scaffold a new tool (see below).              |

Before opening a pull request, everything should pass:

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

## Project layout

```
.
├─ docs/                      # you are here
├─ public/                    # static assets (logo, robots.txt)
├─ scripts/
│  └─ create-tool.mjs         # tool scaffolder
├─ src/
│  ├─ app/                    # Next.js App Router
│  │  ├─ layout.tsx           # root layout, theme, metadata
│  │  ├─ page.tsx             # homepage
│  │  ├─ not-found.tsx
│  │  └─ tools/[toolId]/      # dynamic tool routes (SSG)
│  ├─ components/
│  │  ├─ command-palette/     # Ctrl/⌘K palette
│  │  ├─ home/                # homepage browser + cards
│  │  ├─ layout/              # app header
│  │  ├─ theme/               # ThemeProvider + toggle
│  │  ├─ tool/                # ToolHeader, ToolEditor, SendToMenu, ConverterLayout…
│  │  └─ ui/                  # Button, CopyButton, ExecutionBadge, FavoriteButton…
│  ├─ lib/
│  │  ├─ tool-sdk/            # ToolDefinition, ToolDataType, categories, defineTool
│  │  ├─ registry/            # registry access, search, Send-To compatibility
│  │  ├─ preferences/         # local-only preference store + hooks
│  │  ├─ transfer/            # in-memory Send-To payload buffer
│  │  ├─ worker/              # Web Worker helpers
│  │  └─ util/                # small utilities
│  └─ tools/
│     ├─ registry.ts          # THE list of installed tools
│     └─ <tool-id>/           # one folder per tool
│        ├─ definition.ts     # metadata
│        ├─ logic.ts          # pure logic
│        ├─ logic.test.ts     # unit tests
│        ├─ component.tsx     # UI (Client Component)
│        └─ worker.ts         # optional Web Worker
├─ next.config.ts
├─ eslint.config.mjs
└─ package.json
```

## Toolchain notes

- **Next.js 16** — `next lint` was removed, so the `lint` script uses the ESLint
  CLI directly. `eslint-config-next` v16 ships a flat config that
  `eslint.config.mjs` spreads.
- **Vitest 4** — requires Vite 6+, so `vite` is an explicit dev dependency.
- A couple of Next 16's newest `react-hooks` rules are relaxed on purpose; see
  the comment in `eslint.config.mjs` for why.

Next: read the [Architecture](./architecture.md) overview.

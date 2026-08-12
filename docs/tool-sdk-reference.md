# Tool SDK Reference

The SDK lives in [`src/lib/tool-sdk`](../src/lib/tool-sdk) and defines the
contract every tool implements. Nothing here imports heavy libraries, so the
whole SDK (and every tool's `definition.ts`) is cheap to load eagerly.

## `ToolDefinition`

```ts
interface ToolDefinition {
  id: string; // URL-safe, stable. Also the route: /tools/<id>
  name: string;
  description: string; // one sentence, no marketing (drives SEO + header)
  category: ToolCategoryId; // single primary bucket
  keywords: string[]; // aliases/search terms
  tags?: string[]; // optional cross-cutting tags (converter, generator…)
  execution: ToolExecution; // "local" | "server" | "hybrid"
  inputType?: ToolDataType; // what a Send-To may hand this tool
  outputType?: ToolDataType; // what this tool emits
  shortName?: string; // optional compact label
  popular?: boolean; // optional: homepage "popular" section
}
```

Author definitions with `defineTool()`, which is a typed identity helper (it
gives one place to add defaults/validation later):

```ts
import { defineTool } from "@/lib/tool-sdk";
export default defineTool({/* … */});
```

## `ToolExecution`, the privacy contract

| Value    | Meaning                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------ |
| `local`  | Runs entirely in the browser. Input never leaves the device. **Default and strongly preferred.** |
| `server` | Requires server processing.                                                                      |
| `hybrid` | Primarily local; may optionally use the server.                                                  |

This value drives `ExecutionBadge`, the privacy indicator on cards and tool
pages. There is **no** hand-written privacy text per page; change the metadata
and the badge follows. See [Privacy & Security](./privacy-and-security.md).

## `ToolDataType`

The vocabulary that flows between tools. Keep it small; add a type only when a
real tool needs it.

```
text · json · xml · yaml · sql · markdown · html · csv
base64 · jwt · url · image · binary
```

`inputType` / `outputType` are how Send-To figures out which tools are
compatible without any tool knowing about another. See
[Send To](./send-to.md).

## `ToolComponentProps`

```ts
interface ToolComponentProps {
  initialInput?: string; // seeded by a "Send To"; treat as ephemeral
}
```

## `ToolEntry`

What the registry stores, light metadata plus a lazy loader for the (heavy)
component:

```ts
interface ToolEntry {
  definition: ToolDefinition;
  load: () => Promise<{ default: ToolComponent }>;
}
```

## `ToolContent`

The server-rendered prose for a tool page, authored in
`src/tools/<id>/content.ts` with `defineContent`. Tools are client-only
(`ssr: false`), so this is the entire indexable body of the page:

```ts
interface ToolContent {
  title: string; // <title> minus the site name, 8-45 chars
  metaDescription: string; // 110-170 chars
  heading: string; // H2 opening the written section, unique
  intro: string; // 60-90 words
  steps: string[]; // 3-5 imperative sentences
  notes?: string[]; // optional paragraphs: formats, limits, gotchas
  faq: { question: string; answer: string }[]; // 3-5, drives FAQPage JSON-LD
  related?: string[]; // tool ids for internal links
}
```

Content is kept out of `definition.ts` on purpose. Definitions are imported
eagerly by the client for search and the command palette; content is imported
only by Server Components, via the generated `src/lib/content/registry.ts`
(`pnpm generate:content`), so it never ships as JavaScript.

Read it with `getToolContent(id)` from `@/lib/content`, and
`getRelatedDefinitions(id)` for the internal links, which fall back to the same
category when `related` is omitted.

## Categories

Defined in [`categories.ts`](../src/lib/tool-sdk/categories.ts). The array order
is the homepage display order.

| id         | Name                |
| ---------- | ------------------- |
| `json`     | JSON                |
| `dotnet`   | .NET                |
| `encoding` | Encoding            |
| `security` | Security            |
| `text`     | Text                |
| `devutils` | Developer Utilities |
| `sql`      | SQL                 |
| `datetime` | Date & Time         |
| `data`     | Data                |
| `images`   | Images              |
| `web`      | Web                 |

## Registry API, `src/lib/registry`

Common helpers you'll use from components:

| Function                             | Returns                                  |
| ------------------------------------ | ---------------------------------------- |
| `getAllDefinitions()`                | every tool's metadata                    |
| `getDefinition(id)`                  | one definition (or `undefined`)          |
| `getEntry(id)`                       | metadata + loader                        |
| `getDefinitionsByCategory(cat)`      | definitions in a category                |
| `getPopularDefinitions()`            | `popular: true` tools                    |
| `getToolIds()`                       | all ids (used by `generateStaticParams`) |
| `searchTools(query)`                 | scored search results                    |
| `getSendToTargets(sourceDefinition)` | compatible Send-To destinations          |

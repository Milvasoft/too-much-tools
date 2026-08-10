# Send To & Tool Chaining

**Send To** lets a tool's output flow straight into a compatible tool, so users
stop copy-pasting between utilities. It's a core differentiator — and it's built
so tools never know about each other.

## The idea

```
   C# → JSON  ──Send To──▶  JSON Viewer  ──Send To──▶  appsettings ↔ Env
```

```
   JWT Decoder ──▶ JSON Viewer ──▶ (any JSON-accepting tool)
```

The current UI is a simple `Send to →` menu. The architecture is designed so a
visual multi-step pipeline editor can be added later without changing tools.

## How compatibility is computed

A tool declares what it emits (`outputType`) and what it accepts (`inputType`).
[`lib/registry/compatibility.ts`](../src/lib/registry/compatibility.ts) uses
those to list valid destinations:

```ts
getSendToTargets(sourceDefinition) // → ToolDefinition[]
```

The rules (in `accepts(target, source)`) are intentionally **strict** so the
menu only lists meaningful destinations:

- **Exact type match** — `json` output → `json`-input tools, `sql` → `sql`, etc.
- A small **curated coercion** map for genuinely useful cross-type sends:
  - `jwt` → `json` (a decoded JWT payload is JSON),
  - `html` → `markdown`,
  - `markdown` / `url` / `base64` / `jwt` → `text`.

We deliberately do **not** treat every `text`-input tool as a universal target.
Many tools share `inputType: "text"` but expect a *specific* kind of text (a
password to hash, words to case-convert), so a blanket "anything → text" rule
produced nonsensical entries. Add a new coercion in `COERCIONS`
(`lib/registry/compatibility.ts`) when a cross-type send is truly useful.

The source tool is excluded from its own target list. Compatibility is about
**data**, not execution — a local tool can send to a server tool.

Because this lives entirely in the registry/type system, **a JSON tool never
imports a JSON viewer**. Add a new compatibility edge in one place and every
relevant tool gets it.

## How the payload travels

`components/tool/SendToMenu.tsx` → `lib/transfer/transfer.ts`:

1. On click, the output is **staged in memory** (a module singleton), not the URL.
2. The app navigates to `/tools/<target>`.
3. `ToolRunner` on the destination calls `consumeTransfer(id)` **once** and
   passes the value as `initialInput`.

```ts
// staging (source)
stageTransfer({ toolId, value, sourceType, sourceToolId });

// consuming (destination, in ToolRunner)
const staged = consumeTransfer(toolId);
```

### Why in-memory and never the URL

Tool payloads can contain secrets — tokens, connection strings, JSON with PII.
Putting them in the URL would leak them into browser history, server logs and
`Referer` headers. Keeping them in memory also means a refresh discards the
payload, which is the privacy-safe default. See
[Privacy & Security](./privacy-and-security.md).

## Adding Send To to your tool

Render `SendToMenu` in your output actions with your definition and current
output:

```tsx
import { SendToMenu } from "@/components/tool/SendToMenu";
import { getDefinition } from "@/lib/registry";

const definition = getDefinition("my-tool")!;
// …
<SendToMenu source={definition} value={output} />
```

The menu hides itself when there are no compatible targets or no output.

## Consuming an incoming payload

Your component already gets it: accept `initialInput` and seed state from it.

```tsx
export default function MyTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "");
  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);
  // …
}
```

## Future: multi-step pipelines

The `TransferPayload` carries `sourceType` and `sourceToolId`, and compatibility
is a pure function over types — enough to later build:

```
Input ─▶ Base64 Decode ─▶ JSON Parse ─▶ JSONPath ─▶ Output
```

Don't build the visual editor yet; just keep new tools honest about their
`inputType`/`outputType` so they slot into pipelines for free.

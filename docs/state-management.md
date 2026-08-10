# State & Preferences

There are two kinds of client state in Too Much Tools, and the distinction is a
**product guarantee**, not just a code detail:

- **Preferences** — non-sensitive, persisted locally.
- **Tool data** — ephemeral, never persisted.

## Preferences — `src/lib/preferences`

A single, centralized store. Components never touch `localStorage` directly, so
the backing store can be swapped or synced later without rewriting tools.

```ts
import { preferences } from "@/lib/preferences/store";

preferences.getAll();
preferences.get("theme");
preferences.set("editorFontSize", 14);
preferences.toggleFavorite("json-viewer");
preferences.recordRecent("base64");
```

React bindings via hooks (built on `useSyncExternalStore`, SSR-safe):

```ts
import { usePreference, useFavorites, useRecents } from "@/lib/preferences/hooks";

const [theme, setTheme] = usePreference("theme");
const { favorites, toggle, isFavorite } = useFavorites();
const { recents, record } = useRecents();
```

### What may be stored

Only non-sensitive preferences:

```
theme · favorites (tool ids) · recents (tool ids)
editorFontSize · cronDialect · density
```

Recents store **tool ids only** — never the input you typed into a tool.

### What must never be stored

```
JWT tokens · connection strings · JSON payloads · API keys
encryption keys · SQL with sensitive data · any tool input or output
```

If a future feature lets users save content, it must be **explicit and
user-controlled** — never automatic.

## Send-To transfer buffer — `src/lib/transfer`

An in-memory, single-consumption hand-off for Send-To payloads. It is
deliberately **not** persisted and **not** in the URL, because payloads may be
secrets.

```ts
stageTransfer({ toolId, value, sourceType, sourceToolId }); // source stages
const staged = consumeTransfer(toolId);                     // destination consumes once
```

A page refresh discards any staged payload — the privacy-safe default. See
[Send To](./send-to.md) and [Privacy & Security](./privacy-and-security.md).

## No accounts (for now)

There is intentionally no login, cloud sync, or remote preference storage. All
personalization is local. The preference abstraction is the seam where sync
could be added later without touching tools.

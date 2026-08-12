# Too Much Tools

A collection of developer utilities that run in the browser. JSON formatting,
token decoding, regex testing, base conversions, and the rest of the usual
grab-bag, but the input stays on your machine instead of being posted to some
random website.

That last part is the whole reason this exists. Most online dev tools work by
sending whatever you paste to a server. Fine for a throwaway string, less fine
when it's a production token or a customer record. Here the tools are plain
client-side code, so there's no server to send anything to. Each tool is
labelled with where it runs (`local`, `server`, or `hybrid`), and today they're
all local.

![Too Much Tools screenshot](public/tmt_ss.png)

## Quick start

```bash
corepack enable
pnpm install
pnpm dev            # http://localhost:3000
```

Other scripts:

```bash
pnpm build          # production build (Next.js standalone)
pnpm test           # unit tests (Vitest)
pnpm typecheck      # tsc --noEmit
pnpm lint           # ESLint
pnpm create-tool <id>
```

## What's in it

100 tools at the moment. A rough map of the categories:

| Category | Tools |
| --- | --- |
| JSON | Viewer/beautifier, diff, schema generate + validate, JSONPath, JSON ↔ YAML / XML / CSV |
| .NET | C# ↔ JSON, C# ↔ TypeScript, appsettings ↔ env vars, connection string parser, escape/unescape |
| Encoding | Base64, URL encode/decode, binary ↔ text |
| Security | JWT decoder, hash & HMAC, ID generator (GUID/UUIDv7/ULID), password/key/AES/RSA, bcrypt, TOTP, password strength, basic auth, BIP39 |
| Dev utilities | Regex tester, cron viewer, unicode inspector, number base, data size, ASCII table, chmod calculator, docker run → compose |
| SQL | Formatter, SQL → JSON, parameterizer |
| Date & time | Timestamp and time-zone converter |
| Data | CSV viewer, XML formatter (with a collapsible tree view), fake data, config validator, JSON ↔ TOML, YAML ↔ TOML, YAML viewer, IBAN, phone parser |
| Web | URL parser, query string, HTTP status & MIME lookup, color converter, user-agent parser, meta tags, slugify, email normalizer, SafeLink decoder, keycode info, HTML WYSIWYG |
| Text | Compare, case converter, string length, markdown editor, NATO phonetic, list converter, math evaluator, string obfuscator, numeronym, text ↔ Unicode, ASCII art, emoji picker |
| Images | Compressor, base64 viewer, QR code, barcode, background remover |
| Network | IPv4 subnet calculator, IPv4 address converter, IPv4 range expander, IPv6 ULA generator, MAC generator, MAC vendor lookup, random port |
| Images | (plus) SVG placeholder, WiFi QR |
| Misc | Percentage & ETA calculators, benchmark builder, chronometer, device info, git cheatsheet |

The editor is CodeMirror 6. There's a command palette on `Ctrl`/`⌘ K`, dark and
light themes, and the whole thing installs as an offline PWA. A couple of extras
worth mentioning:

Send To lets you pipe one tool's output into another compatible tool. The
compatible targets come from the type system, and the payload is handed over in
memory rather than through the URL.

Smart Paste looks at whatever you paste, in its own tool, the homepage search,
or the command palette, and guesses the format (JWT, JSON, SQL, XML, URL, and
so on) with plain heuristics, no model involved, then points you at the right
tool.

## How it's built

One Next.js app (App Router). Each tool lives in its own folder and the registry
is the single list of what's installed:

```
src/tools/<id>/{definition,logic,logic.test,component}.ts
        registered in src/tools/registry.ts
        drives lib/registry, the command palette, the homepage, and Send To
```

Everything the site shows is derived from that registry, so there are no
`if (tool === ...)` chains anywhere. Adding a tool is one registry entry, or run
`pnpm create-tool`. Tools are loaded lazily, so opening one doesn't pull in the
code for the others. The details are in [docs/architecture.md](./docs/architecture.md).

## Privacy

Local tools don't send input to a server, a third party, an analytics endpoint,
or a log, and nothing sensitive goes into the URL. The only things kept in the
browser are preferences, favourites, recent tools, theme, editor settings,
never the input or output of a tool. More in
[docs/privacy-and-security.md](./docs/privacy-and-security.md).

## Running it yourself

A pre-built image is on Docker Hub at
[`milvasoft/toomuchtools`](https://hub.docker.com/r/milvasoft/toomuchtools) (CI
pushes it on every commit), so you can just run it:

```bash
docker run -p 3000:3000 milvasoft/toomuchtools:latest
```

Tags are `latest` and the version from `package.json` (e.g. `0.1.0` and `0.1`),
so pin to a version instead of `latest` for reproducible deploys. Or build the
image locally:

```bash
docker build -t toomuchtools .
docker run -p 3000:3000 toomuchtools
```

It uses Next.js standalone output and talks to no external services, so it runs
fine inside your own network. There's also a static export (`pnpm build:static`)
if you'd rather serve it from a CDN with no Node process at all. See
[docs/self-hosting.md](./docs/self-hosting.md).

## Contributing

New tools are welcome. Scaffold one with:

```bash
pnpm create-tool my-tool "My Tool" text
```

[CONTRIBUTING.md](./CONTRIBUTING.md) has the short version;
[docs/creating-a-tool.md](./docs/creating-a-tool.md) is the full walkthrough. The
[docs/](./docs/README.md) folder also covers the tool SDK, Send To, the design
system, and testing.

## Stack

Next.js, TypeScript, React, Tailwind CSS v4, Vitest, pnpm.

## License

[MIT](./LICENSE).

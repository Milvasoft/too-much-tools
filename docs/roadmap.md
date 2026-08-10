# Roadmap

A living view of what's built and what's next. This is a guide, not a promise.

## Done — Foundation, editor, PWA & 17 tools

- Modular tool system: SDK, registry, per-tool folders, `pnpm create-tool`.
- Dynamic imports / code splitting per tool; SSG tool routes with SEO metadata.
- Categories + optional tags, instant local search, `Ctrl`/`⌘ K` command palette.
- Favorites, recently-used, and a centralized local preference store.
- Dark / light / system themes via semantic design tokens (no flash).
- Execution/privacy badges sourced from metadata (hover-expand on tool pages).
- Send-To tool chaining with in-memory (never-URL) payload transfer.
- Web Worker infrastructure (used by Text Compare) with main-thread fallback.
- **CodeMirror 6 editor** behind the `ToolEditor` API — theme-adaptive syntax
  highlighting, line numbers, folding, in-editor search.
- **JSON Viewer** upgraded to flagship: formatted view **and** collapsible tree
  with copy-path / copy-value and search.
- **PWA:** web manifest + service worker; local tools work offline once visited.

### Tools shipped (29)

JSON Viewer · JSON Diff · JSON Schema (gen+validate) · JSONPath · JSON ↔ YAML ·
JSON ↔ XML · JSON ↔ CSV · SQL Formatter · appsettings ↔ Env · C# ↔ JSON ·
C# ↔ TypeScript · Connection String Parser · Escape/Unescape · Base64 ·
URL Encode/Decode · URL Parser · Query String Builder · JWT Decoder · Hash & HMAC ·
ID Generator (GUID/UUID v4·v7/ULID) · Regex Tester · Cron Viewer (+ Quartz/Hangfire) ·
Timestamp & Time Zone · Unicode Inspector · HTTP Status & MIME Lookup · Text Compare ·
Case Converter · String Length · Markdown Viewer.

**Now at 44 tools.** Since the list above, also shipped: C# ↔ TypeScript,
JSON Schema (gen + validate), JSONPath, Escape/Unescape, Connection String,
Query String, HTTP/MIME lookup, Unicode Inspector, Time Zone (in Timestamp),
Cron → Quartz/Hangfire, JSON ↔ Excel, Password/Key · AES · RSA, Lorem Ipsum,
Fake Data Generator, CSV Viewer, XML Formatter, SQL → JSON, SQL Parameterizer,
Config Validator (YAML/Docker/K8s), OpenAPI viewer + C# export, Code Formatter
(Prettier), HTML → Markdown, DateTime Playground.

**Now at 49 tools** — the image batch shipped: Image Compressor, Base64 Image
Viewer, QR Code Generator, Barcode Generator and a color-key Background Remover,
on reusable canvas-based image infrastructure (`lib/image`, `ImagePicker`).

A true AI background remover (in-browser ONNX segmentation) is a possible
follow-up; the current one is a fast, dependency-free color key.

**Smart Paste** (50th tool) detects pasted content (JWT, JSON, SQL, XML, URL,
CSV, cron, timestamp, UUID, connection string, data-URI image…) with pure
heuristics — no AI — and routes it to the matching tool via the transfer buffer.

## Next up

### Deferred (need a .NET runtime or lower priority)

C# → JSON Roslyn mode, LINQ Playground, SQL Diff, Slug Generator,
Markdown → HTML.

### Platform

- **Multi-step pipelines (next big feature):** a visual editor on top of the
  Send-To type system (`Input → Base64 Decode → JSON Parse → JSONPath → Output`).
  Needs a registry of pure, uniformly-typed transform functions per tool; it's a
  focused build of its own.
- **Cron dialects:** first-class Quartz/Hangfire parsing for "next runs" (today
  the human description is dialect-aware; upcoming-run computation is Unix-based).

### Recently shipped tweaks

- Regex Tester now has a **.NET (approximated)** engine mode alongside
  JavaScript, with light syntax translation and a clear disclaimer.
- Send-To targets are now **strictly typed** (no nonsensical destinations).
- Markdown editor **Files** and **Preview** panels are collapsible.

### Platform hardening (shipped)

- **Web Workers** via a reusable `useWorkerTransform` hook — SQL Formatter,
  JSON Diff and the JSON ↔ YAML/XML/CSV converters now offload large inputs
  (Text Compare already did).
- **Error boundaries** — route-level (`app/error.tsx`, `global-error.tsx`) and a
  per-tool boundary so one crashing tool doesn't take down the page.
- **CI** — GitHub Actions runs lint, type-check, tests, build and audit on PRs.
- **SEO** — `sitemap.xml`, per-tool OpenGraph images (`next/og`), JSON-LD
  structured data, and a sitemap reference in `robots.txt`.

### Still open (platform)

- Homepage "Popular" section (the `popular` flag exists but isn't surfaced yet).
- Accessibility audit pass.
- E2E coverage in CI (Playwright specs exist in `tests/`; a CI job that runs
  them with a built server could be added).

Category/tag browsing shipped: the homepage has category + tag filter chips and
deep-links via `?category=` / `?tag=` (used by the tool-page breadcrumb).

## How to propose changes

Open an issue describing the tool or feature and its `inputType`/`outputType`
(for tools). Small, focused PRs are easier to review — see
[CONTRIBUTING.md](../CONTRIBUTING.md).

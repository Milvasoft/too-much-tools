<p align="center">
  <img src="public/tmt.png" alt="Too Much Tools" width="120" height="120" />
</p>

<h1 align="center">Too Much Tools</h1>

<p align="center">
  <strong>Developer utilities without the data leak.</strong><br />
  A privacy-first, local-first collection of developer tools that run in your browser.
</p>

<p align="center">
  <a href="#-quick-start">Quick start</a> ·
  <a href="#-tools">Tools</a> ·
  <a href="./docs/README.md">Docs</a> ·
  <a href="./CONTRIBUTING.md">Contributing</a> ·
  <a href="#-self-hosting">Self-hosting</a>
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-black.svg" />
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-black.svg" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6.svg" />
  <img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-1f6feb.svg" />
</p>

---

Developers paste sensitive company data into random websites every day just to
format some JSON or decode a token. **Too Much Tools** fixes that: the tools run
**locally in your browser** by default, so your data never leaves your device —
and that guarantee is enforced by architecture, labelled on every tool, not just
promised in a policy.

## ✨ Highlights

- **🔒 Local by default.** Tool input never touches a backend, third-party API,
  analytics, log, or URL. Every tool shows its execution mode (`local` /
  `server` / `hybrid`).
- **🧩 Modular tool system.** Each tool is a self-contained folder (definition,
  pure logic, tests, component). Adding one is a single registry entry — or
  `pnpm create-tool`.
- **⚡ Code-split.** Opening one tool doesn't download any other tool's
  JavaScript. Tool pages are statically generated for fast loads and SEO.
- **🔗 Send To.** Pipe one tool's output straight into a compatible tool —
  computed from the type system, with the payload kept in memory (never the URL).
- **⌘ Command palette.** `Ctrl` / `⌘ K` for instant, keyboard-only navigation.
- **🌗 Dark / light / system themes** via centralized design tokens. One accent
  color, no gradients, no clutter.
- **🐳 Self-hostable.** `docker run -p 3000:3000 toomuchtools`. No external SaaS.

## 🚀 Quick start

```bash
corepack enable        # makes pnpm available
pnpm install
pnpm dev               # http://localhost:3000
```

Useful scripts:

```bash
pnpm build             # production build (Next.js standalone)
pnpm test              # unit tests (Vitest)
pnpm typecheck         # tsc --noEmit
pnpm lint              # ESLint
pnpm create-tool <id>  # scaffold a new tool
```

## 🧰 Tools

49 tools ship today, spanning every category (a representative selection below):

| Tool | Category | Runs |
| --- | --- | --- |
| JSON Viewer & Beautifier (formatted + tree, search) | JSON | Local |
| JSON Diff | JSON | Local |
| JSON Schema (generate + validate) | JSON | Local |
| JSONPath Tester | JSON | Local |
| JSON ↔ YAML / XML / CSV | JSON | Local |
| C# ↔ JSON | .NET | Local |
| C# ↔ TypeScript | .NET | Local |
| appsettings.json ↔ Environment Variables | .NET | Local |
| Connection String Parser | .NET | Local |
| Escape / Unescape (C#, JSON, regex, URL, HTML) | .NET | Local |
| SQL Formatter | SQL | Local |
| Base64 · URL Encode/Decode · URL Parser · Query String | Encoding / Web | Local |
| JWT Decoder · Hash & HMAC · ID Generator (GUID/UUID v7/ULID) | Security | Local |
| Regex Tester · Cron Viewer (+ Quartz/Hangfire) · Unicode Inspector | Dev Utilities | Local |
| Timestamp & Time Zone Converter | Date & Time | Local |
| HTTP Status & MIME Lookup | Web | Local |
| Text Compare · Case Converter · String Length · Markdown Viewer | Text | Local |

…plus C# ↔ TypeScript, JSON Schema, JSONPath, Password/Key · AES · RSA
generators, a Prettier-powered Code Formatter, Fake Data Generator (JSON/CSV/SQL),
CSV Viewer, XML Formatter, Config Validator (Docker/K8s), OpenAPI viewer + C#
export, SQL → JSON, and more.

…and image tools: Image Compressor, Base64 Image Viewer, QR Code Generator,
Barcode Generator and a color-key Background Remover — all canvas-based and
fully local.

The editor is CodeMirror 6 with theme-adaptive syntax highlighting, and the app
is an installable, offline-capable PWA. See the [Roadmap](./docs/roadmap.md) for
what's next.

## 🏗️ How it works

A single Next.js (App Router) app with strict internal modules — a **tool SDK**,
a **registry**, and self-contained **tool folders**. Everything the portal shows
(pages, search, categories, Send-To targets) is derived from the registry; there
are no giant `if (tool === …)` switches.

```
src/tools/<id>/{definition,logic,logic.test,component}.ts
        └── registered in src/tools/registry.ts (definition + lazy load thunk)
                └── lib/registry, command palette, homepage, Send-To
```

Full details in [docs/architecture.md](./docs/architecture.md).

## 🔒 Privacy

- Local tools never send input to any server, third party, analytics, or log.
- Sensitive content is never placed in URLs.
- The only things stored in your browser are **preferences** (favorites, recent
  tool IDs, theme, editor settings) — never tool input or output.

See [docs/privacy-and-security.md](./docs/privacy-and-security.md).

## 🐳 Self-hosting

```bash
docker build -t toomuchtools .
docker run -p 3000:3000 toomuchtools
```

Uses Next.js standalone output and needs no external services, so you can run the
whole thing inside your own infrastructure. See
[docs/self-hosting.md](./docs/self-hosting.md).

## 🤝 Contributing

New tools are welcome and easy to add:

```bash
pnpm create-tool my-tool "My Tool" text
```

Read [CONTRIBUTING.md](./CONTRIBUTING.md) for the short version and
[docs/creating-a-tool.md](./docs/creating-a-tool.md) for the full guide. The
whole [docs/](./docs/README.md) folder covers architecture, the tool SDK, Send-To,
the design system, testing, and more.

## 🧱 Tech stack

Next.js (App Router) · TypeScript · React · Tailwind CSS v4 · Vitest · pnpm.
Dependencies are kept deliberately small.

## 📄 License

[MIT](./LICENSE).

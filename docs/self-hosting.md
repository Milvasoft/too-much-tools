# Self-Hosting

Too Much Tools is designed to run entirely inside your own infrastructure — no
mandatory external SaaS, no telemetry you didn't opt into. Because local tools
run in the browser, a self-hosted instance is fully functional offline of any
backend service.

## Docker (recommended)

A pre-built image is published to Docker Hub at
[`milvasoft/toomuchtools`](https://hub.docker.com/r/milvasoft/toomuchtools) — CI
builds and pushes it on every commit to the default branch, so you don't have to
build anything yourself:

```bash
docker run -p 3000:3000 milvasoft/toomuchtools:latest
```

Available tags:

- `latest` — the newest commit on the default branch.
- `sha-<short>` — a specific commit, e.g. `milvasoft/toomuchtools:sha-1a2b3c4`.
- `0.1.0` / `0.1` — the `version` field from `package.json`, published on each
  default-branch push. Bump the version in `package.json` to cut a new release
  tag.

For reproducible deploys, pin to a SHA or version tag rather than `latest`:

```bash
docker run -p 3000:3000 milvasoft/toomuchtools:sha-1a2b3c4
```

Prefer to build it yourself instead:

```bash
docker build -t toomuchtools .
docker run -p 3000:3000 toomuchtools
```

Then open <http://localhost:3000>.

### CI image publishing

`.github/workflows/docker.yml` builds the image and pushes it to Docker Hub as
`milvasoft/toomuchtools` on every push to `main`/`master`. The version tags come
from the `version` field in `package.json` (full `x.y.z` plus `x.y`), alongside
`latest` and the short commit SHA. It needs two repository secrets:

| Secret               | Value                          |
| -------------------- | ------------------------------ |
| `DOCKERHUB_USERNAME` | your Docker Hub username       |
| `DOCKERHUB_TOKEN`    | a Docker Hub access token      |

Add them under **Settings → Secrets and variables → Actions**.

The [`Dockerfile`](../Dockerfile) is a multi-stage build:

1. **deps** — install with pnpm from a frozen lockfile.
2. **builder** — `pnpm build` (Next.js standalone output).
3. **runner** — a slim image running `node server.js` as a non-root user.

Next.js **standalone** output (`output: "standalone"` in `next.config.ts`) means
the runtime image ships only the server and the assets it needs — no external
services required.

## Configuration

Configuration is intentionally minimal. The only setting today:

| Variable               | Purpose                                        | Default                 |
| ---------------------- | ---------------------------------------------- | ----------------------- |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical / OpenGraph metadata.   | `https://toomuch.tools` |
| `PORT`                 | Port the server listens on (set by the image). | `3000`                  |

Copy `.env.example` to `.env` to override locally:

```bash
cp .env.example .env
```

## Without Docker

```bash
pnpm install
pnpm build
pnpm start          # serves the production build on PORT (default 3000)
```

## Static export (Cloudflare Pages, Netlify, S3, any CDN)

The app has **no server-side logic** — every tool runs in the browser — so it can
be shipped as a fully static site with no Node server or Worker at all. This
avoids serverless size limits (e.g. Cloudflare Workers' 3 MB cap).

```bash
pnpm build:static     # writes a static site to ./out
```

This is opt-in (via `STATIC_EXPORT=true`); the default `pnpm build` stays the
Node standalone server used by Docker. Deploy `out/` to any static host:

```bash
# Cloudflare Pages
npx wrangler pages deploy out

# or any static server / CDN — just serve the ./out directory
```

`out/` contains prerendered HTML for every tool, `sitemap.xml`, and per-tool
OpenGraph images. On Cloudflare, prefer Pages / static assets over
`@opennextjs/cloudflare` for this app — there's no server to run.

## Reverse proxy

Put it behind nginx/Caddy/Traefik like any Next.js app — proxy to port 3000.
No sticky sessions or shared state are needed; the app is stateless on the
server (all personalization is client-side).

## PWA / offline (future)

The app is architected so an offline-capable PWA can be added: cache the static
assets, and local tools keep working without a network. This isn't enabled yet,
but nothing in the current design prevents it. See the [Roadmap](./roadmap.md).

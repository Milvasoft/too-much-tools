# syntax=docker/dockerfile:1

# --- Dependencies -----------------------------------------------------------
FROM node:22-alpine AS deps
WORKDIR /app
# Pin pnpm via the packageManager field; avoid corepack's "fetch latest" path.
ENV COREPACK_DEFAULT_TO_LATEST=0
RUN corepack enable
# pnpm-workspace.yaml is required: it holds the `allowBuilds` approvals for
# native deps (esbuild, unrs-resolver). Without it pnpm blocks their build
# scripts and fails the install (ERR_PNPM_IGNORED_BUILDS) under CI.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN corepack prepare pnpm@11.21.0 --activate && pnpm install --frozen-lockfile

# --- Build ------------------------------------------------------------------
FROM node:22-alpine AS builder
WORKDIR /app
ENV COREPACK_DEFAULT_TO_LATEST=0
ENV NEXT_TELEMETRY_DISABLED=1
RUN corepack enable
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build

# --- Runtime ----------------------------------------------------------------
# Uses Next.js standalone output — no external services required.
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]

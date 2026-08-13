import { defineConfig, devices } from "@playwright/test";

/**
 * E2E config. Tests run against a locally-served instance of the app.
 * By default we start the dev server; set `PLAYWRIGHT_BASE_URL` to test a
 * different (e.g. already-running or preview) deployment.
 */
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Local dev runs against `next dev` (Turbopack), which can intermittently
  // serve a broken chunk and fail a page load; one retry absorbs that flake.
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? "list" : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "pnpm dev",
        url: "http://localhost:3000",
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});

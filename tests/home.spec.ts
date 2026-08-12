import { test, expect } from "@playwright/test";

// Scope link/list queries to <main>, since the left sidebar also lists every
// tool by name (which would otherwise make name-based locators ambiguous).

test.describe("homepage", () => {
  test("loads and lists tools", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    // The H1 leads with the tool count rather than the brand (the brand is in
    // the header and the <title>), so match the shape instead of a fixed number.
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /developer tools that run in your browser/i,
      }),
    ).toBeVisible();
    await expect(
      main.getByRole("link", { name: "JSON Viewer & Beautifier" }),
    ).toBeVisible();
  });

  test("links to every category landing page", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    // 12 categories, each linking to its own crawlable page.
    await expect(main.locator('a[href^="/tools/category/"]')).toHaveCount(12);
    await main.locator('a[href="/tools/category/json"]').first().click();
    await expect(page).toHaveURL(/\/tools\/category\/json$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("search filters the tool list", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await page.getByPlaceholder(/Search tools/i).fill("base64");
    await expect(
      main.getByRole("link", { name: "Base64 Encode / Decode" }),
    ).toBeVisible();
    // An unrelated tool should be filtered out of the main results.
    await expect(main.getByRole("link", { name: "Cron Viewer" })).toHaveCount(0);
  });

  test("keyword search finds by alias (token → JWT)", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await page.getByPlaceholder(/Search tools/i).fill("token");
    await expect(main.getByRole("link", { name: "JWT Decoder" })).toBeVisible();
  });

  test("opening a tool navigates to its route", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await main.getByRole("link", { name: "Base64 Encode / Decode" }).click();
    await expect(page).toHaveURL(/\/tools\/base64$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Base64");
  });

  test("category chip filters the list", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await main.getByRole("button", { name: "SQL", exact: true }).click();
    await expect(main.getByRole("link", { name: "SQL Formatter" })).toBeVisible();
    await expect(main.getByRole("link", { name: "Base64 Encode / Decode" })).toHaveCount(
      0,
    );
  });

  test("tag chip filters the list", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await main.getByRole("button", { name: "generator", exact: true }).click();
    await expect(main.getByRole("link", { name: "ID Generator" })).toBeVisible();
  });

  test("deep-links to a category via ?category=", async ({ page }) => {
    await page.goto("/?category=security");
    const main = page.getByRole("main");
    await expect(main.getByRole("link", { name: "JWT Decoder" })).toBeVisible();
    await expect(main.getByRole("link", { name: "SQL Formatter" })).toHaveCount(0);
  });

  test("search detects pasted content", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder(/Search tools/i).fill('{"name":"John"}');
    await expect(page.getByText("Detected: JSON")).toBeVisible();
  });
});

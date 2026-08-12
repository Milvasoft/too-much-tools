import { test, expect } from "@playwright/test";

// Scope link/list queries to <main>, since the left sidebar also lists every
// tool by name (which would otherwise make name-based locators ambiguous).

test.describe("homepage", () => {
  test("loads and lists tools", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await expect(page.getByRole("heading", { name: "Too Much Tools" })).toBeVisible();
    await expect(
      main.getByRole("link", { name: "JSON Viewer & Beautifier" }),
    ).toBeVisible();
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
    await expect(
      main.getByRole("link", { name: "Base64 Encode / Decode" }),
    ).toHaveCount(0);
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

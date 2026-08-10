import { test, expect } from "@playwright/test";

test.describe("homepage", () => {
  test("loads and lists tools", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Too Much Tools" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "JSON Viewer & Beautifier" }),
    ).toBeVisible();
  });

  test("search filters the tool list", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder(/Search tools/i).fill("base64");
    await expect(
      page.getByRole("link", { name: "Base64 Encode / Decode" }),
    ).toBeVisible();
    // An unrelated tool should be filtered out.
    await expect(page.getByRole("link", { name: "Cron Viewer" })).toHaveCount(0);
  });

  test("keyword search finds by alias (token → JWT)", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder(/Search tools/i).fill("token");
    await expect(page.getByRole("link", { name: "JWT Decoder" })).toBeVisible();
  });

  test("opening a tool navigates to its route", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Base64 Encode / Decode" }).click();
    await expect(page).toHaveURL(/\/tools\/base64$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Base64");
  });

  test("category chip filters the list", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "SQL", exact: true }).click();
    await expect(page.getByRole("link", { name: "SQL Formatter" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Base64 Encode / Decode" }),
    ).toHaveCount(0);
  });

  test("tag chip filters the list", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "generator", exact: true }).click();
    await expect(page.getByRole("link", { name: "ID Generator" })).toBeVisible();
  });

  test("deep-links to a category via ?category=", async ({ page }) => {
    await page.goto("/?category=security");
    await expect(page.getByRole("link", { name: "JWT Decoder" })).toBeVisible();
    await expect(page.getByRole("link", { name: "SQL Formatter" })).toHaveCount(0);
  });

  test("search detects pasted content", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder(/Search tools/i).fill('{"name":"John"}');
    await expect(page.getByText("Detected: JSON")).toBeVisible();
  });
});

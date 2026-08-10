import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test("Regex Tester highlights matches", async ({ page }) => {
  await page.goto("/tools/regex-tester");
  // Default pattern matches emails in the default test string.
  await expect(page.getByText("ada@example.com").first()).toBeVisible();
});

test("Cron Viewer describes the schedule", async ({ page }) => {
  await page.goto("/tools/cron-viewer");
  // The description paragraph (also appears as a preset button — take the first).
  await expect(page.getByText(/Every 5 minutes/i).first()).toBeVisible();
});

test("Timestamp converts a Unix time to a date", async ({ page }) => {
  await page.goto("/tools/timestamp");
  await page.getByLabel("Timestamp or date").fill("1700000000");
  await expect(page.getByText(/2023-11-14T22:13:20/)).toBeVisible();
});

test("Unicode Inspector shows code points", async ({ page }) => {
  await page.goto("/tools/unicode-inspector");
  await setEditor(page, 0, "A😀");
  await expect(page.getByText("U+1F600")).toBeVisible();
});

test("DateTime Playground shows date facts", async ({ page }) => {
  await page.goto("/tools/datetime-playground");
  await expect(page.getByText("Day of week", { exact: true })).toBeVisible();
  await expect(page.getByText("ISO week", { exact: true })).toBeVisible();
});

test("CSV Viewer renders a table", async ({ page }) => {
  await page.goto("/tools/csv-viewer");
  await expect(page.getByRole("cell", { name: "Ada" })).toBeVisible();
});

test("XML Formatter pretty-prints XML", async ({ page }) => {
  await page.goto("/tools/xml-formatter");
  await setEditor(page, 0, "<r><a>1</a></r>");
  await expect(editor(page, 1)).toContainText("<a>1</a>");
});

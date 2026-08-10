import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test("URL Encode encodes a component", async ({ page }) => {
  await page.goto("/tools/url-encode");
  await setEditor(page, 0, "a b&c");
  await expect(editor(page, 1)).toContainText("a%20b%26c");
});

test("URL Parser breaks a URL into parts", async ({ page }) => {
  await page.goto("/tools/url-parser");
  // Default example URL uses example.com:8080.
  await expect(page.getByText("example.com", { exact: true })).toBeVisible();
  await expect(page.getByText("8080", { exact: true })).toBeVisible();
});

test("Query String Builder builds a query", async ({ page }) => {
  await page.goto("/tools/query-string");
  await expect(editor(page, 1)).toContainText("page=2");
});

test("HTTP/MIME lookup shows codes and types", async ({ page }) => {
  await page.goto("/tools/http-mime");
  await expect(page.getByText("Not Found")).toBeVisible();
  await page.getByRole("button", { name: "MIME Types" }).click();
  await expect(page.getByText("application/json")).toBeVisible();
});

test("Config Validator validates a docker-compose file", async ({ page }) => {
  await page.goto("/tools/config-validator");
  await expect(page.getByText("✓ Valid")).toBeVisible();
});

test("OpenAPI viewer lists operations", async ({ page }) => {
  await page.goto("/tools/openapi");
  // GET (uppercase method badge) only exists in the parsed overview, not the raw spec.
  await expect(page.getByText("GET", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("/users").first()).toBeVisible();
});

test("Code Formatter formats JavaScript", async ({ page }) => {
  await page.goto("/tools/code-formatter");
  await expect(editor(page, 1)).toContainText("const x =");
});

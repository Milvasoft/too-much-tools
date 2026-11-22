import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test("JSON → YAML converts", async ({ page }) => {
  await page.goto("/tools/json-yaml");
  await setEditor(page, 0, '{"name":"Ada","age":30}');
  await expect(editor(page, 1)).toContainText("name: Ada");
});

test("Case Converter produces camelCase", async ({ page }) => {
  await page.goto("/tools/case-converter");
  await setEditor(page, 0, "hello world example");
  await expect(page.getByText("helloWorldExample", { exact: true })).toBeVisible();
});

test("Fake Data Generator outputs rows", async ({ page }) => {
  await page.goto("/tools/fake-data");
  await page.getByRole("button", { name: "Generate" }).click();
  // Since the output-format change the rows are listed as text lines, not in an editor.
  await expect(page.getByText(/"name":/).first()).toBeVisible();
});

test("ID Generator produces UUIDs", async ({ page }) => {
  await page.goto("/tools/id-generator");
  await expect(editor(page, 0)).toContainText(
    /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
  );
});

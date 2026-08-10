import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test("JSON Diff reports changed and added paths", async ({ page }) => {
  await page.goto("/tools/json-diff");
  await setEditor(page, 0, '{"a":1,"b":2}');
  await setEditor(page, 1, '{"a":1,"b":3,"c":4}');
  await expect(page.getByText("$.b")).toBeVisible();
  await expect(page.getByText("$.c")).toBeVisible();
});

test("JSON Schema generates a schema", async ({ page }) => {
  await page.goto("/tools/json-schema");
  await setEditor(page, 0, '{"id":1,"name":"Ada"}');
  await expect(editor(page, 1)).toContainText('"type": "object"');
  await expect(editor(page, 1)).toContainText('"required"');
});

test("JSONPath returns matches", async ({ page }) => {
  await page.goto("/tools/jsonpath");
  // Default example: authors Ada & Grace under $.store.book[*].author.
  await expect(editor(page, 1)).toContainText("Ada");
});

test("JSON to XML converts", async ({ page }) => {
  await page.goto("/tools/json-xml");
  await setEditor(page, 0, '{"note":{"to":"Ada"}}');
  await expect(editor(page, 1)).toContainText("<to>Ada</to>");
});

test("JSON to CSV converts", async ({ page }) => {
  await page.goto("/tools/json-csv");
  await setEditor(page, 0, '[{"a":1,"b":2},{"a":3,"b":4}]');
  await expect(editor(page, 1)).toContainText("a,b");
});

test("JSON to Excel downloads a file", async ({ page }) => {
  await page.goto("/tools/json-excel");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download .xlsx" }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/\.xlsx$/);
});

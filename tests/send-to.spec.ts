import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test("Send To pipes output into a compatible tool", async ({ page }) => {
  await page.goto("/tools/base64");
  await setEditor(page, 0, "hello");
  await expect(editor(page, 1)).toContainText("aGVsbG8=");

  await page.getByRole("button", { name: "Send to →" }).click();
  await page.getByRole("menuitem", { name: /String Length/ }).click();

  await expect(page).toHaveURL(/\/tools\/string-length$/);
  // The destination tool is seeded with the sent value.
  await expect(editor(page, 0)).toContainText("aGVsbG8=");
});

test("Send To only lists compatible destinations", async ({ page }) => {
  await page.goto("/tools/json-viewer");
  await setEditor(page, 0, '{"a":1}');
  await page.getByRole("button", { name: "Send to →" }).click();

  // JSON output → JSON tools are offered…
  await expect(page.getByRole("menuitem", { name: /JSON Diff/ })).toBeVisible();
  // …but unrelated text-only tools are not.
  await expect(
    page.getByRole("menuitem", { name: /Case Converter/ }),
  ).toHaveCount(0);
});

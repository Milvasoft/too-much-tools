import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test.describe("JSON Viewer", () => {
  test("formats JSON", async ({ page }) => {
    await page.goto("/tools/json-viewer");
    await setEditor(page, 0, '{"b":2,"a":1}');
    await expect(editor(page, 1)).toContainText('"a": 1');
  });

  test("reports invalid JSON", async ({ page }) => {
    await page.goto("/tools/json-viewer");
    await setEditor(page, 0, "{ not json ");
    await expect(page.getByText(/JSON|Unexpected|Expected/i).first()).toBeVisible();
  });

  test("switches to the tree view with search", async ({ page }) => {
    await page.goto("/tools/json-viewer");
    await setEditor(page, 0, '{"name":"Ada","nested":{"x":1}}');
    await page.getByRole("button", { name: "tree" }).click();
    await expect(page.getByPlaceholder("Search keys & values…")).toBeVisible();
  });
});

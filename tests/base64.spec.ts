import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test.describe("Base64 tool", () => {
  test("encodes text", async ({ page }) => {
    await page.goto("/tools/base64");
    await setEditor(page, 0, "hello");
    await expect(editor(page, 1)).toContainText("aGVsbG8=");
  });

  test("decodes in decode mode", async ({ page }) => {
    await page.goto("/tools/base64");
    await page.getByRole("button", { name: "decode" }).click();
    await setEditor(page, 0, "aGVsbG8=");
    await expect(editor(page, 1)).toContainText("hello");
  });

  test("shows the local execution badge", async ({ page }) => {
    await page.goto("/tools/base64");
    await expect(page.getByText("Local").first()).toBeVisible();
  });
});

import { test, expect } from "@playwright/test";
import { openPalette } from "./helpers";

test.describe("command palette", () => {
  test("Ctrl/Cmd+K opens it and navigates to a tool", async ({ page }) => {
    await page.goto("/");

    const input = page.getByPlaceholder("Search tools and actions…");
    // The keydown listener only exists after hydration; press until it opens.
    // Only press while hidden so the toggle shortcut can't close it again.
    await expect(async () => {
      if (!(await input.isVisible())) {
        await page.keyboard.press("ControlOrMeta+k");
      }
      await expect(input).toBeVisible({ timeout: 500 });
    }).toPass({ timeout: 15000 });

    await input.fill("json viewer");
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/tools\/json-viewer$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("JSON Viewer");
  });

  test("Escape closes it", async ({ page }) => {
    await page.goto("/");
    const input = await openPalette(page);
    await page.keyboard.press("Escape");
    await expect(input).toBeHidden();
  });

  test("surfaces theme actions", async ({ page }) => {
    await page.goto("/");
    const input = await openPalette(page);
    await input.fill("dark");
    await expect(page.getByText("Switch to Dark Mode")).toBeVisible();
  });

  test("smart paste: pasting JSON offers to open it", async ({ page }) => {
    await page.goto("/");
    const input = await openPalette(page);
    await input.fill('{"name":"John"}');
    await expect(page.getByText("Detected: JSON").first()).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/tools\//);
  });
});

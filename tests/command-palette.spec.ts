import { test, expect } from "@playwright/test";

test.describe("command palette", () => {
  test("Ctrl/Cmd+K opens it and navigates to a tool", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("ControlOrMeta+k");

    const input = page.getByPlaceholder("Search tools and actions…");
    await expect(input).toBeVisible();

    await input.fill("json viewer");
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/tools\/json-viewer$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("JSON Viewer");
  });

  test("Escape closes it", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("ControlOrMeta+k");
    const input = page.getByPlaceholder("Search tools and actions…");
    await expect(input).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(input).toBeHidden();
  });

  test("surfaces theme actions", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("ControlOrMeta+k");
    await page.getByPlaceholder("Search tools and actions…").fill("dark");
    await expect(page.getByText("Switch to Dark Mode")).toBeVisible();
  });

  test("smart paste: pasting JSON offers to open it", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("ControlOrMeta+k");
    await page.getByPlaceholder("Search tools and actions…").fill('{"name":"John"}');
    await expect(page.getByText("Detected: JSON").first()).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/tools\//);
  });
});

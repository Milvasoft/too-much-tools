import { test, expect } from "@playwright/test";

test.describe("theme", () => {
  test("toggling changes the theme", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: /Theme:/ });
    const before = (await toggle.textContent())?.trim();
    await toggle.click();
    await expect(toggle).not.toHaveText(before ?? "");
    // The resolved theme is applied to <html data-theme>.
    await expect(page.locator("html")).toHaveAttribute("data-theme", /light|dark/);
  });
});

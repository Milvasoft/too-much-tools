import { expect, type Page, type Locator } from "@playwright/test";

const PALETTE_INPUT = "Search tools and actions…";

/**
 * Open the command palette reliably. The global Ctrl/⌘K listener and the
 * header button's onClick only work after React hydrates, which can lag behind
 * navigation on a cold CI runner. Clicking the (idempotent) header trigger and
 * retrying until the input appears removes that race.
 */
export async function openPalette(page: Page): Promise<Locator> {
  const input = page.getByPlaceholder(PALETTE_INPUT);
  const trigger = page.getByRole("button", { name: "Open command palette" });
  await expect(async () => {
    await trigger.click();
    await expect(input).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 15000 });
  return input;
}

/** Locator for the Nth CodeMirror editor surface on the page (0-based). */
export function editor(page: Page, index = 0): Locator {
  return page.locator(".cm-content").nth(index);
}

/**
 * Set the content of a CodeMirror editor. Uses `insertText` (a single IME-style
 * insertion) rather than per-key typing so bracket auto-close doesn't corrupt
 * structured input like JSON.
 */
export async function setEditor(page: Page, index: number, value: string) {
  const target = editor(page, index);
  await target.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.insertText(value);
}

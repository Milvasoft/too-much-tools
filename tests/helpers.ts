import { type Page, type Locator } from "@playwright/test";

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

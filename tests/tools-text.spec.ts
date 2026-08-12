import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test("Text Compare summarizes changes", async ({ page }) => {
  await page.goto("/tools/text-compare");
  await setEditor(page, 0, "hello");
  await setEditor(page, 1, "world");
  await expect(page.getByText(/1 changed/)).toBeVisible();
});

test("String Length counts UTF-8 bytes vs code points", async ({ page }) => {
  await page.goto("/tools/string-length");
  await setEditor(page, 0, "😀"); // 1 code point, 4 UTF-8 bytes, 2 UTF-16 units
  // Scope to <main>: the sidebar shows per-category tool counts (bare numbers).
  const main = page.getByRole("main");
  await expect(main.getByText("4", { exact: true })).toBeVisible();
  await expect(main.getByText("2", { exact: true })).toBeVisible();
});

test("Markdown Viewer renders a heading in the preview", async ({ page }) => {
  await page.goto("/tools/markdown-viewer");
  await setEditor(page, 0, "# Hello world");
  await expect(page.getByRole("heading", { name: "Hello world" })).toBeVisible();
});

test("Lorem Ipsum generates placeholder text", async ({ page }) => {
  await page.goto("/tools/lorem-ipsum");
  await expect(editor(page, 0)).toContainText("Lorem ipsum");
});

test("HTML to Markdown converts", async ({ page }) => {
  await page.goto("/tools/html-markdown");
  await setEditor(page, 0, "<h1>Title</h1>");
  await expect(editor(page, 1)).toContainText("# Title");
});

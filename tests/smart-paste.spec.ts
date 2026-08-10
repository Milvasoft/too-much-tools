import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test("detects JSON and opens it in the JSON Viewer", async ({ page }) => {
  await page.goto("/tools/smart-paste");
  await setEditor(page, 0, '{"name":"John"}');
  await expect(page.getByText("Detected: JSON")).toBeVisible();
  await page.getByRole("button", { name: /JSON Viewer/ }).click();
  await expect(page).toHaveURL(/\/tools\/json-viewer$/);
  await expect(editor(page, 1)).toContainText('"name"');
});

test("detects a JWT", async ({ page }) => {
  await page.goto("/tools/smart-paste");
  await setEditor(
    page,
    0,
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMifQ.sig",
  );
  await expect(page.getByText("Detected: JWT")).toBeVisible();
});

test("detects SQL", async ({ page }) => {
  await page.goto("/tools/smart-paste");
  await setEditor(page, 0, "SELECT * FROM users WHERE id = 1;");
  await expect(page.getByText("Detected: SQL")).toBeVisible();
});

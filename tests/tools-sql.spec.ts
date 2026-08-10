import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test("SQL Formatter formats and uppercases keywords", async ({ page }) => {
  await page.goto("/tools/sql-formatter");
  await setEditor(page, 0, "select a,b from t where x=1");
  await expect(editor(page, 1)).toContainText("SELECT");
  await expect(editor(page, 1)).toContainText("FROM");
});

test("SQL to JSON parses inserts", async ({ page }) => {
  await page.goto("/tools/sql-to-json");
  await setEditor(page, 0, "INSERT INTO t (id, name) VALUES (1, 'Ada');");
  await expect(editor(page, 1)).toContainText('"name": "Ada"');
});

test("SQL Parameterizer extracts literals", async ({ page }) => {
  await page.goto("/tools/sql-parameterizer");
  await setEditor(page, 0, "SELECT * FROM t WHERE id = 5 AND name = 'Ada'");
  await expect(editor(page, 1)).toContainText("@p1");
  await expect(editor(page, 2)).toContainText("Ada");
});

import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test("C# to JSON (default direction)", async ({ page }) => {
  await page.goto("/tools/csharp-to-json");
  // Default example is a C# class → JSON with camelCase keys.
  await expect(editor(page, 1)).toContainText('"name"');
});

test("JSON to C# generates a class", async ({ page }) => {
  await page.goto("/tools/csharp-to-json");
  await page.getByRole("button", { name: "JSON → C#" }).click();
  await setEditor(page, 0, '{"id":1,"name":"Ada"}');
  await expect(editor(page, 1)).toContainText("public class Root");
  await expect(editor(page, 1)).toContainText("public int Id { get; set; }");
});

test("C# to TypeScript generates an interface", async ({ page }) => {
  await page.goto("/tools/csharp-typescript");
  await expect(editor(page, 1)).toContainText("export interface User");
});

test("appsettings.json to env variables", async ({ page }) => {
  await page.goto("/tools/appsettings-env");
  await expect(editor(page, 1)).toContainText("Jwt__Issuer=example");
});

test("Connection String parses to JSON", async ({ page }) => {
  await page.goto("/tools/connection-string");
  await expect(editor(page, 1)).toContainText('"Server": "localhost"');
});

test("Escape escapes a JSON string", async ({ page }) => {
  await page.goto("/tools/escape");
  await setEditor(page, 0, 'x"y');
  // Default target is C# string → " becomes \"
  await expect(editor(page, 1)).toContainText('x\\"y');
});

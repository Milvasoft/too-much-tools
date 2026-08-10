import { test, expect } from "@playwright/test";

/**
 * Smoke test: every representative tool page renders without hitting the error
 * boundary or the not-found page. Covers each category and both editor-based
 * and generator/viewer-based tools.
 */
const TOOLS = [
  "json-viewer",
  "json-diff",
  "json-schema",
  "jsonpath",
  "json-yaml",
  "json-xml",
  "json-csv",
  "json-excel",
  "csharp-to-json",
  "csharp-typescript",
  "appsettings-env",
  "connection-string",
  "escape",
  "sql-formatter",
  "sql-to-json",
  "sql-parameterizer",
  "base64",
  "url-encode",
  "url-parser",
  "query-string",
  "jwt-decoder",
  "hash-generator",
  "id-generator",
  "password-generator",
  "aes",
  "rsa-keygen",
  "regex-tester",
  "cron-viewer",
  "timestamp",
  "unicode-inspector",
  "http-mime",
  "text-compare",
  "case-converter",
  "string-length",
  "markdown-viewer",
  "lorem-ipsum",
  "fake-data",
  "csv-viewer",
  "xml-formatter",
  "config-validator",
  "openapi",
  "code-formatter",
  "html-markdown",
  "datetime-playground",
  "image-compressor",
  "base64-image",
  "qr-generator",
  "barcode-generator",
  "background-remover",
  "smart-paste",
  "json-string",
];

for (const id of TOOLS) {
  test(`tool loads: ${id}`, async ({ page }) => {
    await page.goto(`/tools/${id}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("This tool crashed")).toHaveCount(0);
    await expect(page.getByText("Tool not found")).toHaveCount(0);
  });
}

test("unknown tool shows not-found", async ({ page }) => {
  await page.goto("/tools/does-not-exist");
  await expect(page.getByText("Tool not found")).toBeVisible();
});

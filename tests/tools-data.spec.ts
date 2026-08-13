import { test, expect } from "@playwright/test";
import { setEditor } from "./helpers";

test.describe("CSV Viewer", () => {
  test("renders a table with headers and row count", async ({ page }) => {
    await page.goto("/tools/csv-viewer");
    await setEditor(page, 0, "id,name\n1,Ada\n2,Grace\n3,Linus");
    await expect(page.getByRole("columnheader", { name: /^id/ })).toBeVisible();
    await expect(page.getByRole("columnheader", { name: /^name/ })).toBeVisible();
    await expect(page.getByText("3 rows")).toBeVisible();
    await expect(page.getByRole("cell", { name: "Ada" })).toBeVisible();
  });

  test("clicking a column header sorts, and again reverses", async ({ page }) => {
    await page.goto("/tools/csv-viewer");
    await setEditor(page, 0, "id,name\n3,Charlie\n1,Alice\n2,Bob");
    const table = page.locator("table");
    const firstDataCellInNameCol = table.locator("tbody tr").first().locator("td").nth(2);

    // Unsorted: first row is Charlie (id 3).
    await expect(firstDataCellInNameCol).toHaveText("Charlie");

    // Sort ascending by id.
    await page.getByRole("columnheader", { name: /^id/ }).click();
    await expect(firstDataCellInNameCol).toHaveText("Alice");

    // Click again to reverse (descending).
    await page.getByRole("columnheader", { name: /^id/ }).click();
    await expect(firstDataCellInNameCol).toHaveText("Charlie");
  });

  test("a quoted field containing a comma stays one cell", async ({ page }) => {
    await page.goto("/tools/csv-viewer");
    await setEditor(page, 0, 'name,city\n"Smith, John",Boston');
    await expect(page.getByRole("cell", { name: "Smith, John" })).toBeVisible();
    await expect(page.getByText("1 rows")).toBeVisible();
  });

  test("ragged or malformed rows do not crash the page", async ({ page }) => {
    await page.goto("/tools/csv-viewer");
    await setEditor(page, 0, 'a,b,c\n1,2\n"unterminated,3,4,5');
    // Page stays usable and shows a table rather than erroring out.
    await expect(page.getByRole("columnheader", { name: /^a/ })).toBeVisible();
    await expect(page.locator("table")).toBeVisible();
  });

  test("empty input shows the empty state", async ({ page }) => {
    await page.goto("/tools/csv-viewer");
    await setEditor(page, 0, "");
    await expect(page.getByText("No data.")).toBeVisible();
    await expect(page.getByText("0 rows")).toBeVisible();
  });
});

test.describe("Device Information", () => {
  // Each field is a "div.group" row with a label span followed by a
  // font-mono value span; scope to that row (not any ancestor div) so the
  // filter doesn't also match the outer container, whose full text starts
  // with the first row's label.
  function fieldValue(page: import("@playwright/test").Page, label: string) {
    return page
      .getByRole("main")
      .locator("div.group")
      .filter({ has: page.getByText(label, { exact: true }) })
      .locator("span.font-mono");
  }

  test("renders non-empty screen, viewport, platform and language values", async ({
    page,
  }) => {
    await page.goto("/tools/device-information");
    await expect(page.getByText("Screen resolution", { exact: true })).toBeVisible();

    const screenValue = fieldValue(page, "Screen resolution");
    await expect(screenValue).toHaveText(/^\d+ × \d+$/);

    const platformValue = fieldValue(page, "Platform");
    await expect(platformValue).not.toHaveText("");

    const languagesValue = fieldValue(page, "Languages");
    await expect(languagesValue).not.toHaveText("");
  });

  test("viewport reading tracks an actual viewport size change", async ({ page }) => {
    await page.goto("/tools/device-information");
    const viewportValue = fieldValue(page, "Viewport");

    await page.setViewportSize({ width: 900, height: 700 });
    await expect(viewportValue).toHaveText("900 × 700");

    await page.setViewportSize({ width: 500, height: 500 });
    await expect(viewportValue).toHaveText("500 × 500");
  });
});

test.describe("HTML WYSIWYG Editor", () => {
  test("loads with initial rich text reflected in the HTML output pane", async ({
    page,
  }) => {
    await page.goto("/tools/html-wysiwyg-editor");
    const output = page.locator("pre").last();
    await expect(output).toContainText("<h2>Too Much Tools</h2>");
    await expect(output).toContainText("<strong>rich text</strong>");
  });

  test("typing into the editable surface produces HTML output", async ({ page }) => {
    await page.goto("/tools/html-wysiwyg-editor");
    const surface = page.locator('[contenteditable="true"]');
    await surface.click();
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.insertText("Hello there");
    const output = page.locator("pre").last();
    await expect(output).toContainText("Hello there");
  });

  test("Bold toolbar command wraps the selection in <strong>", async ({ page }) => {
    await page.goto("/tools/html-wysiwyg-editor");
    const surface = page.locator('[contenteditable="true"]');
    await surface.click();
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.press("Backspace");
    await page.keyboard.insertText("bold me");
    // Backspace-clearing the initial content leaves the cursor inside the
    // leftover <h2> block (already bold via CSS), which would make the Bold
    // command toggle boldness *off*. Force it back to a plain paragraph
    // first so the Bold command has a clean, non-bold starting point.
    await page.keyboard.press("ControlOrMeta+a");
    await page.getByTitle("Paragraph", { exact: true }).click();
    await page.keyboard.press("ControlOrMeta+a");
    // The toolbar buttons' accessible name comes from their visible label
    // text ("B"), not the `title` attribute, so target by title instead.
    await page.getByTitle("Bold", { exact: true }).click();
    const output = page.locator("pre").last();
    await expect(output).toContainText(/<(strong|b)>bold me<\/(strong|b)>/);
  });

  test("Bulleted list toolbar command produces a <ul><li> structure", async ({
    page,
  }) => {
    await page.goto("/tools/html-wysiwyg-editor");
    const surface = page.locator('[contenteditable="true"]');
    await surface.click();
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.insertText("item one");
    await page.keyboard.press("ControlOrMeta+a");
    await page.getByTitle("Bulleted list", { exact: true }).click();
    const output = page.locator("pre").last();
    await expect(output).toContainText("<li>item one</li>");
    await expect(output).toContainText("<ul>");
  });
});

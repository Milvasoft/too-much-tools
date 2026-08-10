import { test, expect } from "@playwright/test";
import { setEditor } from "./helpers";

// A 1×1 transparent PNG.
const TINY_PNG =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

test("QR Generator renders a QR image", async ({ page }) => {
  await page.goto("/tools/qr-generator");
  // Default text is prefilled, so a QR should render.
  await expect(page.getByRole("img", { name: "QR code" })).toBeVisible();
});

test("Barcode Generator renders bars", async ({ page }) => {
  await page.goto("/tools/barcode-generator");
  // JsBarcode draws <rect> bars into the SVG for the default value.
  await expect(page.locator("svg rect").first()).toBeVisible();
});

test("Base64 Image previews a data URI", async ({ page }) => {
  await page.goto("/tools/base64-image");
  await setEditor(page, 0, TINY_PNG);
  await expect(page.getByRole("img", { name: "Preview" })).toBeVisible();
});

test("Image Compressor shows the dropzone", async ({ page }) => {
  await page.goto("/tools/image-compressor");
  await expect(page.getByText(/Drop an image here/i)).toBeVisible();
});

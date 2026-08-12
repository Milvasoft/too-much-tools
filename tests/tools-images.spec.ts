import { test, expect } from "@playwright/test";
import { setEditor } from "./helpers";

// A 1×1 transparent PNG.
const TINY_PNG_B64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
const TINY_PNG = `data:image/png;base64,${TINY_PNG_B64}`;

// A slightly bigger (16x16, RGBA) PNG so compression has something to chew on.
const SMALL_PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAiElEQVR4Ae3TsQ2AMAwF0RhMwSC0KVN4B3agSJOaFEwAA1ArIC" +
  "goEEXi/L9G5+bqmvNr1nCpwjhkYQd7hM2wnpBXgFmQIsBRoAEEo0AGeBSHIACiiAA7oJEGkAGjRAaMEhkwSmTAKJEBo0QGjBIZ" +
  "MEpkwCiRAaNEBowSGTBKZMD4CxlciX8UlpQOFAAAAABJRU5ErkJggg==";

test.describe("QR Generator", () => {
  test("renders a QR image for the prefilled default text", async ({ page }) => {
    await page.goto("/tools/qr-generator");
    await expect(page.getByRole("img", { name: "QR code" })).toBeVisible();
  });

  test("changing the text re-renders the QR code", async ({ page }) => {
    await page.goto("/tools/qr-generator");
    const img = page.getByRole("img", { name: "QR code" });
    await expect(img).toBeVisible();
    const before = await img.getAttribute("src");

    await setEditor(page, 0, "something completely different");
    await expect(img).not.toHaveAttribute("src", before!);
  });

  test("error correction level and colour controls change the rendered image", async ({
    page,
  }) => {
    await page.goto("/tools/qr-generator");
    const img = page.getByRole("img", { name: "QR code" });
    await expect(img).toBeVisible();

    const afterDefault = await img.getAttribute("src");
    await page.getByLabel("Error correction").selectOption("H");
    await expect(img).not.toHaveAttribute("src", afterDefault!);

    const afterEcc = await img.getAttribute("src");
    await page.locator('input[type="color"]').first().fill("#ff0000");
    await expect(img).not.toHaveAttribute("src", afterEcc!);
  });

  test("clearing the input removes the QR image without crashing", async ({ page }) => {
    await page.goto("/tools/qr-generator");
    await expect(page.getByRole("img", { name: "QR code" })).toBeVisible();

    await setEditor(page, 0, "");
    await expect(page.getByRole("img", { name: "QR code" })).toHaveCount(0);
    await expect(page.getByText("No QR yet")).toBeVisible();
  });

  test("offers PNG and SVG download affordances", async ({ page }) => {
    await page.goto("/tools/qr-generator");
    await expect(page.getByRole("button", { name: "PNG" })).toBeEnabled();
    await expect(page.getByRole("button", { name: "SVG" })).toBeEnabled();
  });
});

test.describe("Barcode Generator", () => {
  test("a valid Code128 value renders bars", async ({ page }) => {
    await page.goto("/tools/barcode-generator");
    // Default value ("TOOMUCH-123") is Code128 and should render without error.
    await expect(page.locator("svg rect").first()).toBeVisible();
    await expect(page.getByText(/is not valid for/)).toHaveCount(0);
  });

  test("an EAN-13 value with the wrong digit count surfaces the error state", async ({
    page,
  }) => {
    await page.goto("/tools/barcode-generator");
    await page.getByLabel("Format").selectOption("EAN13");
    await page.getByLabel("Barcode value").fill("12345"); // too short for EAN-13
    await expect(page.getByText(/not valid for EAN13/)).toBeVisible();
    await expect(page.getByRole("button", { name: "PNG" })).toBeDisabled();
  });

  test("a correctly-sized EAN-13 value clears the error and renders bars", async ({
    page,
  }) => {
    await page.goto("/tools/barcode-generator");
    await page.getByLabel("Format").selectOption("EAN13");
    await page.getByLabel("Barcode value").fill("123456789012");
    await expect(page.getByText(/not valid for/)).toHaveCount(0);
    await expect(page.locator("svg rect").first()).toBeVisible();
  });

  test("switching symbology re-renders the barcode", async ({ page }) => {
    await page.goto("/tools/barcode-generator");
    const barcodeSvg = page.locator(".bg-white > svg");
    await expect(barcodeSvg.locator("rect").first()).toBeVisible();
    const before = await barcodeSvg.innerHTML();

    await page.getByLabel("Format").selectOption("CODE39");
    await expect(async () => {
      const after = await barcodeSvg.innerHTML();
      expect(after).not.toBe(before);
    }).toPass();
    await expect(page.getByText(/not valid for/)).toHaveCount(0);
  });
});

test.describe("Base64 Image", () => {
  test("a valid data URI previews", async ({ page }) => {
    await page.goto("/tools/base64-image");
    await setEditor(page, 0, TINY_PNG);
    await expect(page.getByRole("img", { name: "Preview" })).toBeVisible();
    await expect(page.getByRole("img", { name: "Preview" })).toHaveAttribute(
      "src",
      TINY_PNG,
    );
  });

  test("a bare base64 string (no data URI prefix) is assumed to be a PNG and previews", async ({
    page,
  }) => {
    await page.goto("/tools/base64-image");
    await setEditor(page, 0, TINY_PNG_B64);
    await expect(page.getByRole("img", { name: "Preview" })).toBeVisible();
    await expect(page.getByRole("img", { name: "Preview" })).toHaveAttribute(
      "src",
      TINY_PNG,
    );
  });

  test("invalid input shows the error state and no broken preview", async ({ page }) => {
    await page.goto("/tools/base64-image");
    await setEditor(page, 0, "this is not base64 !!!");
    await expect(
      page.getByText("Input is not a data URI or valid base64."),
    ).toBeVisible();
    await expect(page.getByRole("img", { name: "Preview" })).toHaveCount(0);
    await expect(page.getByText("Paste image data to preview.")).toBeVisible();
  });

  test("encode mode reads a picked file and shows its data URI", async ({ page }) => {
    await page.goto("/tools/base64-image");
    await page.getByRole("button", { name: "Image → Base64" }).click();

    await page.locator('input[type="file"]').setInputFiles({
      name: "tiny.png",
      mimeType: "image/png",
      buffer: Buffer.from(TINY_PNG_B64, "base64"),
    });

    await expect(page.getByRole("img", { name: "Preview" })).toHaveAttribute(
      "src",
      TINY_PNG,
    );
    // The read-only "data URI" editor should also contain the encoded output.
    await expect(page.getByText(/^data:image\/png;base64,/)).toBeVisible();
  });
});

test.describe("Image Compressor", () => {
  async function uploadSmallPng(page: import("@playwright/test").Page) {
    await page.goto("/tools/image-compressor");
    await page.locator('input[type="file"]').setInputFiles({
      name: "small.png",
      mimeType: "image/png",
      buffer: Buffer.from(SMALL_PNG_BASE64, "base64"),
    });
  }

  test("compresses an uploaded image and shows original + compressed previews", async ({
    page,
  }) => {
    await uploadSmallPng(page);
    await expect(page.getByRole("img", { name: "Original" })).toBeVisible();
    await expect(page.getByRole("img", { name: "Compressed" })).toBeVisible();
    await expect(page.getByRole("button", { name: /Download JPEG/ })).toBeVisible();
  });

  test("switching format to PNG hides the quality slider and updates the download label", async ({
    page,
  }) => {
    await uploadSmallPng(page);
    await expect(page.getByRole("button", { name: /Download JPEG/ })).toBeVisible();
    await expect(page.getByLabel(/Quality/)).toBeVisible();

    await page.getByLabel("Format").selectOption("image/png");
    await expect(page.getByLabel(/Quality/)).toHaveCount(0);
    await expect(page.getByRole("button", { name: /Download PNG/ })).toBeVisible();
  });

  test("changing quality updates the compressed output", async ({ page }) => {
    await uploadSmallPng(page);
    const compressed = page.getByRole("img", { name: "Compressed" });
    await expect(compressed).toBeVisible();
    const before = await compressed.getAttribute("src");

    await page.getByLabel(/Quality/).fill("0.1");
    await expect(compressed).not.toHaveAttribute("src", before!);
  });
});

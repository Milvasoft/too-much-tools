import { test, expect } from "@playwright/test";
import { editor, setEditor } from "./helpers";

test("JWT Decoder shows payload claims", async ({ page }) => {
  await page.goto("/tools/jwt-decoder");
  // Default example token has name "Ada Lovelace" (payload + claims table).
  await expect(page.getByText(/Ada Lovelace/).first()).toBeVisible();
});

test("Hash Generator computes SHA-256", async ({ page }) => {
  await page.goto("/tools/hash-generator");
  await setEditor(page, 0, "abc");
  await expect(
    page.getByText(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    ),
  ).toBeVisible();
});

test("Password Generator produces output", async ({ page }) => {
  await page.goto("/tools/password-generator");
  await expect(editor(page, 0)).not.toBeEmpty();
});

test("AES encrypts with a passphrase", async ({ page }) => {
  await page.goto("/tools/aes");
  await page.getByPlaceholder("Passphrase").fill("hunter2");
  await setEditor(page, 0, "secret message");
  await expect(editor(page, 1)).not.toBeEmpty();
});

test("RSA generates a PEM key pair", async ({ page }) => {
  await page.goto("/tools/rsa-keygen");
  await page.getByRole("button", { name: "Generate key pair" }).click();
  await expect(editor(page, 0)).toContainText("BEGIN PUBLIC KEY");
  await expect(editor(page, 1)).toContainText("BEGIN PRIVATE KEY");
});

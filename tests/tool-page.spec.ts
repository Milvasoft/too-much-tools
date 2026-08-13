import { test, expect } from "@playwright/test";

/**
 * The tool UI itself is client-only (`ssr: false`), so the written half of a
 * tool page is what a search engine and a first-time visitor actually get.
 * These tests guard that it is still rendered and still linked up, since
 * nothing in the tool components would break if it silently disappeared.
 */

test.describe("tool page content", () => {
  test("renders the written sections below the tool", async ({ page }) => {
    await page.goto("/tools/jwt-decoder");
    const main = page.getByRole("main");

    await expect(main.getByRole("heading", { level: 1 })).toHaveText("JWT Decoder");
    await expect(
      main.getByRole("heading", { level: 2, name: /how to use the jwt decoder/i }),
    ).toBeVisible();
    await expect(
      main.getByRole("heading", { level: 2, name: /frequently asked questions/i }),
    ).toBeVisible();
    // Every tool has at least three answered questions.
    await expect(main.locator("dl dt")).toHaveCount(await main.locator("dl dd").count());
    expect(await main.locator("dl dt").count()).toBeGreaterThanOrEqual(3);
  });

  test("links out to related tools and its category", async ({ page }) => {
    await page.goto("/tools/jwt-decoder");
    const related = page.getByRole("navigation", { name: /related tools/i });

    await expect(related.locator("ul li a")).toHaveCount(4);
    await expect(
      page.getByRole("link", { name: /see all security tools/i }),
    ).toBeVisible();
  });

  test("breadcrumb points at the category landing page", async ({ page }) => {
    await page.goto("/tools/jwt-decoder");
    await page
      .getByRole("navigation", { name: "Breadcrumb" })
      .getByRole("link", { name: "Security" })
      .click();

    await expect(page).toHaveURL(/\/tools\/category\/security$/);
    await expect(page.getByRole("link", { name: "JWT Decoder" }).first()).toBeVisible();
  });

  test("emits a JSON-LD graph with breadcrumbs and FAQ", async ({ page }) => {
    await page.goto("/tools/jwt-decoder");
    const raw = await page
      .locator('script[type="application/ld+json"]')
      .first()
      .textContent();
    const graph = JSON.parse(raw ?? "{}");

    const types = (graph["@graph"] as { "@type": string }[]).map((node) => node["@type"]);
    expect(types).toEqual(
      expect.arrayContaining(["WebSite", "WebApplication", "BreadcrumbList", "FAQPage"]),
    );

    const faq = (graph["@graph"] as Record<string, unknown>[]).find(
      (node) => node["@type"] === "FAQPage",
    ) as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(3);
    expect(faq.mainEntity[0].acceptedAnswer.text.length).toBeGreaterThan(20);
  });
});

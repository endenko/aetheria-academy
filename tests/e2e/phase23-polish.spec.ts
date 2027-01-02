import { test, expect } from "@playwright/test";

test.describe("Phase 23 — Artisan Craft & Visual Polish", () => {
  test("Landing displays 2-column Explore Mega-Menu, clockwork Hero pendulum & formula watermarks cleanly", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();

    // Engraved Hero formula watermark & clockwork gear
    await expect(page.getByText("T = 2π√(l / g)").first()).toBeVisible();
    await expect(page.locator(".animate-spin-slow").first()).toBeAttached();

    // Open 2-column Explore Mega-Menu
    const exploreTrigger = page.getByRole("button", { name: /Khám phá/i }).first();
    await exploreTrigger.click();
    await expect(page.getByText("THỬ NGHIỆM & RẠP VIDEO")).toBeVisible();
    await expect(page.getByText("CÔNG CỤ LAB & TRI THỨC")).toBeVisible();
    await expect(page.locator('a[href="/media-hub"]').first()).toBeVisible();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);

    await page.screenshot({ path: "test-results/phase23-landing-megamenu.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Achievements renders embossed unlocked badges cleanly", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/achievements");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByText("✓ Đã đạt").first()).toBeVisible();

    await page.screenshot({ path: "test-results/phase23-achievements.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Knowledge Map renders twinkling starfield and animated orbital connections", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/knowledge-map");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('svg[role="img"]').first()).toBeVisible();
    await expect(page.locator("svg .animate-twinkle").first()).toBeAttached();
    const dashLines = page.locator("svg line.animate-dash-flow");
    expect(await dashLines.count()).toBeGreaterThan(0);

    await page.screenshot({ path: "test-results/phase23-knowledge-map.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Notebook renders ruled manuscript paper on desktop and mobile with zero overflow", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/notebook");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("textarea.notebook-ruled-paper")).toBeVisible();
    await expect(page.locator("div.notebook-ruled-paper").first()).toBeVisible();
    await page.screenshot({ path: "test-results/phase23-notebook.png", fullPage: false });

    const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(desktopOverflow).toBe(false);

    // Mobile responsive check on Notebook and Landing
    await page.setViewportSize({ width: 390, height: 844 });
    const mobileNotebookOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(mobileNotebookOverflow).toBe(false);

    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    const mobileLandingOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(mobileLandingOverflow).toBe(false);
    await page.screenshot({ path: "test-results/phase23-mobile-landing.png", fullPage: false });

    expect(errors).toEqual([]);
  });
});

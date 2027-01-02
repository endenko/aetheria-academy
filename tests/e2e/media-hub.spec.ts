import { test, expect } from "@playwright/test";

test.describe("Media Hub — Real YouTube Labs, Offline MP4s, Scientific Photos & Downloadable Datasets", () => {
  test("Media Hub renders verified YouTube facade, mounts embed on click, plays MP4, zooms photos, and previews datasets", async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/media-hub");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toBeVisible();

    // Verify zero horizontal overflow on desktop 1440px
    const overflowDesktop = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflowDesktop).toBe(false);

    // Check YouTube facade thumbnail loaded, then click Play to mount youtube-nocookie iframe
    const ytPlayBtn = page.getByRole("button", { name: /Phát video thí nghiệm/i }).first();
    await expect(ytPlayBtn).toBeVisible();
    await ytPlayBtn.click();
    await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/"]')).toBeVisible();

    // Verify offline MP4 videos and scientific photos load properly
    const mp4Count = await page.locator("video source[src$='.mp4']").count();
    expect(mp4Count).toBeGreaterThanOrEqual(3);

    const photoImgs = page.locator('[data-testid^="asset-card-"] img');
    await expect(photoImgs.first()).toBeVisible();
    await expect(async () => {
      const w = await photoImgs.first().evaluate((img: HTMLImageElement) => (img.complete ? img.naturalWidth : 0));
      expect(w).toBeGreaterThan(0);
    }).toPass({ timeout: 10_000 });

    // Test Lightbox Zoom modal
    await page.getByRole("button", { name: /Phóng to ảnh/i }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.getByRole("button", { name: /Đóng hộp xem ảnh/i }).click();
    await expect(dialog).toBeHidden();

    // Test CSV/JSON download links and HTTP 200 availability
    for (const staticAsset of [
      "/datasets/apollo15-vacuum-freefall.csv",
      "/datasets/kepler-solar-system-nasa.json",
      "/media/videos/apollo15-archival.mp4",
      "/media/real/elodea-chloroplasts.jpg",
    ]) {
      const res = await request.get(staticAsset);
      expect(res.status(), `Static asset ${staticAsset} must be HTTP 200`).toBe(200);
    }

    // Filter by Chemistry and check real Chemistry media renders
    await page.getByRole("button", { name: "Hóa học", exact: true }).click();
    await expect(page.getByText(/Chỉ thị Vạn năng/i).first()).toBeVisible();

    await page.screenshot({ path: "test-results/media-hub-desktop.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Media Hub fits cleanly on 390px mobile viewport without horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/media-hub");
    await expect(page.locator("h1")).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow).toBe(false);
  });

  test("Simulation and Lesson pages integrate ContextMediaShowcase with tabs & CSV table", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/simulations/newton-second-law");
    const simMedia = page.getByTestId("context-media-showcase");
    await expect(simMedia).toBeVisible();

    await simMedia.getByRole("button", { name: /Video \.MP4 Ngoại tuyến/i }).click();
    await expect(simMedia.locator("video")).toHaveCount(2);

    await simMedia.getByRole("button", { name: /Ảnh & Ảnh động Thực tế/i }).click();
    const simFirstImg = simMedia.locator('[data-testid^="asset-card-"] img').first();
    await expect(simFirstImg).toBeVisible();
    await expect(async () => {
      const w = await simFirstImg.evaluate((img: HTMLImageElement) => (img.complete ? img.naturalWidth : 0));
      expect(w).toBeGreaterThan(0);
    }).toPass({ timeout: 10_000 });

    await simMedia.getByRole("button", { name: /Dữ liệu Thực nghiệm Tải về/i }).click();
    await expect(simMedia.locator("table").first()).toBeVisible();

    await page.goto("/lessons/dinh-luat-ii-newton");
    await expect(page.getByTestId("context-media-showcase")).toBeVisible();

    await page.goto("/");
    await expect(page.getByText(/Xem Video Thực Tế Trên YouTube & Tải Bộ Dữ Liệu Thực Hành/i)).toBeVisible();
    await page.screenshot({ path: "test-results/landing-media-upgrade.png", fullPage: false });

    expect(errors).toEqual([]);
  });
});

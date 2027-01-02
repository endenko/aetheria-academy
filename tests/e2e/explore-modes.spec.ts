import { test, expect } from "@playwright/test";

test.describe("Upgraded Explore Modes — Visual Instruments, Gauges & Arena Physics", () => {
  test("Science Detective renders animated Bug vs Fixed chamber, KaTeX, and unlocks repair", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/explore/science-detective");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toBeVisible();

    await expect(page.locator('svg[aria-label="Mô phỏng lỗi rơi trong chân không"]')).toBeVisible();
    expect(await page.locator(".katex").count()).toBeGreaterThanOrEqual(1);
    await expect(page.getByText(/Bản vá chuẩn đang niêm phong/i)).toBeVisible();

    // Toggle slow-motion & replay
    await page.getByRole("button", { name: /Tốc độ 1x/i }).click();
    await expect(page.getByRole("button", { name: /Quay chậm 0\.5x: BẬT/i })).toBeVisible();
    await page.getByRole("button", { name: /Chạy lại đối chiếu/i }).click();

    // Try case hypotheses until repair button unlocks, then repair
    const optionButtons = page.locator("main button").filter({ hasText: /chân không|trọng lực|khối lượng|sức cản|không khí/i });
    const count = await optionButtons.count();
    for (let i = 0; i < count; i++) {
      await optionButtons.nth(i).click();
      const repairBtn = page.getByRole("button", { name: /Áp dụng bản vá|Vá lỗi|Sửa công thức/i }).first();
      if (await repairBtn.isVisible().catch(() => false)) {
        await repairBtn.click();
        break;
      }
    }
    await expect(page.locator('svg[aria-label="Mô phỏng chuẩn rơi đồng thời trong chân không"]')).toBeVisible();

    // Switch to case 2 and verify scene updates cleanly
    await page.getByRole("button").filter({ hasText: /Ma sát/i }).first().click();
    await expect(page.locator('svg[aria-label="Mô phỏng lỗi ma sát đảo chiều"]')).toBeVisible();

    await page.screenshot({ path: "test-results/explore-science-detective.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Reverse Simulation displays precision target tolerance gauge and detects goal lock", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/explore/reverse-simulation");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toBeVisible();

    const gauge = page.getByTestId("reverse-target-gauge");
    await expect(gauge).toBeVisible();
    await expect(page.locator('svg[aria-label="Thước đo sai số thí nghiệm ngược"]')).toBeVisible();
    expect(await page.locator(".katex").count()).toBeGreaterThanOrEqual(1);

    // Adjust slider to hit exact target for rev-100m (s = 0.5 * a * 10^2 = 100 m -> a = 2 m/s²)
    const slider = page.locator('input[type="range"]').first();
    await slider.fill("2");
    await expect(gauge).toContainText(/Đã khóa trúng mục tiêu!/i);

    await page.screenshot({ path: "test-results/explore-reverse-simulation.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Time Machine renders custom instrument SVGs across eras and records exploration stamp", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/explore/time-machine");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.getByTestId("time-machine-instrument")).toBeVisible();
    await expect(page.locator('svg[aria-label="Lăng kính quang học và quả táo Newton"]')).toBeVisible();

    await page.getByRole("button", { name: /Hy Lạp cổ đại/i }).click();
    await expect(page.locator('svg[aria-label="Dụng cụ đo lực đẩy Archimedes và đòn bẩy"]')).toBeVisible();

    await page.getByRole("button", { name: /Kỷ nguyên Vũ trụ/i }).click();
    await expect(page.locator('svg[aria-label="Mô hình quỹ đạo hành tinh và vệ tinh"]')).toBeVisible();

    await page.getByRole("button", { name: /Ghi dấu Khám phá Kỷ nguyên này/i }).click();
    await expect(page.getByRole("button", { name: /Đã đóng dấu Kỷ nguyên/i })).toBeVisible();

    await page.screenshot({ path: "test-results/explore-time-machine.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Formula Battle supports gravity rounds and animated simultaneous projectiles", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/explore/formula-battle");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toBeVisible();
    expect(await page.locator(".katex").count()).toBeGreaterThanOrEqual(1);

    await page.getByRole("button", { name: /Vòng 2: Mặt Trăng/i }).click();
    await expect(page.getByText(/g = 1\.62 m\/s²/)).toBeVisible();

    await page.getByRole("button", { name: /Bắn đồng thời & Chấm điểm Đấu trường/i }).click();
    await expect(page.getByTestId("p1-projectile")).toBeVisible();
    await expect(page.getByTestId("p2-projectile")).toBeVisible();
    await expect(page.getByText(/Điểm:/)).toHaveCount(2);

    await page.getByRole("button", { name: /Vòng 3: Sao Hỏa/i }).click();
    await expect(page.getByText(/g = 3\.71 m\/s²/)).toBeVisible();
    await page.getByRole("button", { name: /Bắn đồng thời & Chấm điểm Đấu trường/i }).click();
    await expect(page.getByTestId("p1-projectile")).toBeVisible();

    await page.screenshot({ path: "test-results/explore-formula-battle.png", fullPage: true });
    expect(errors).toEqual([]);
  });
});

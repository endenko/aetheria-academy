import { test, expect } from "@playwright/test";

test.describe("Phase 21 — Formula Phenomenon Stage, 15 Chibi Moods, Animated Biology & Dashboard Daily Discovery", () => {
  test("Formula detail displays live FormulaPhenomenonStage and ContextMediaShowcase", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/formulas/newton-second-law");
    await expect(page.getByTestId("formula-phenomenon-stage")).toBeVisible();
    await expect(page.getByTestId("context-media-showcase")).toBeVisible();

    await page.goto("/formulas/ohm-law");
    await expect(page.getByTestId("formula-phenomenon-stage")).toContainText(/U=|I =/);
    await expect(page.getByTestId("context-media-showcase")).toBeVisible();

    await page.screenshot({ path: "test-results/formula-stage-ohm.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Landing showcases all 15 chibi expression states interactively", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    const expandMoods = page.getByRole("button", { name: /\+ Đủ 15 biểu cảm/i });
    await expect(expandMoods).toBeVisible();
    await expandMoods.click();

    await expect(page.getByRole("button", { name: "Bay lượn" })).toBeVisible();
    await page.getByRole("button", { name: "Bay lượn" }).click();
    await page.getByRole("button", { name: "Nghỉ ngơi" }).click();

    expect(errors).toEqual([]);
  });

  test("Biology animated physiology and Dashboard 5-question Daily Discovery work cleanly", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/simulations/human-circulatory");
    await expect(page.getByText(/Cung lượng tim/i).first()).toBeVisible();
    await expect(page.locator("svg .animate-dash-flow").first()).toBeVisible();

    await page.goto("/simulations/photosynthesis");
    await expect(page.getByText(/Tạo đường:/i)).toBeVisible();

    await page.goto("/dashboard");
    await expect(page.getByText(/Khám phá Khoa học Hôm nay \(1\/5\)/i)).toBeVisible();
    await page.getByRole("button", { name: /Câu tiếp/i }).click();
    await expect(page.getByText(/Khám phá Khoa học Hôm nay \(2\/5\)/i)).toBeVisible();

    await page.getByRole("button", { name: /Tăng 2 lần/i }).click();
    await expect(page.getByRole("link", { name: /Mở phòng thí nghiệm trực quan/i })).toBeVisible();

    await page.screenshot({ path: "test-results/dashboard-daily-discovery.png", fullPage: false });
    expect(errors).toEqual([]);
  });
});

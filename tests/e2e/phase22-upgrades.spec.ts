import { test, expect } from "@playwright/test";

test.describe("Phase 22 — Multi-Curve Graphing Calculus, Periodic Subatomic/CSV, & Tutor Visual Context", () => {
  test("Graphing Calculator supports multi-curve g(x) intersections, tangent line, Riemann shading & CSV export", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/graphing");
    await expect(page.locator("h1")).toBeVisible();

    await page.getByRole("button", { name: /\+ Vẽ thêm hàm g\(x\)/i }).click();
    await expect(page.getByText(/Giao điểm f\(x\) = g\(x\)/i)).toBeVisible();

    await page.getByRole("button", { name: /Biểu thức tự do f\(x\)/i }).click();
    await page.getByRole("button", { name: "Bậc ba" }).click();
    await expect(page.getByTestId("graph-tangent-overlay")).toBeVisible();
    await expect(page.getByRole("button", { name: /Tải bảng điểm \(\.CSV\)/i })).toBeVisible();
    await expect(page.getByTestId("context-media-showcase")).toBeVisible();

    await page.screenshot({ path: "test-results/phase22-graphing-calculus.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Periodic Table and Molecules expose subatomic breakdown, 118-element CSV export & ContextMediaShowcase", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/periodic-table");
    await expect(page.getByText(/Proton:/i).first()).toBeVisible();
    await expect(page.getByText(/Neutron ≈/i).first()).toBeVisible();
    await expect(page.getByRole("button", { name: /Tải 118 NT \(\.CSV\)/i })).toBeVisible();
    await expect(page.getByTestId("context-media-showcase")).toBeVisible();

    await page.goto("/molecules");
    await expect(page.getByTestId("context-media-showcase")).toBeVisible();

    await page.screenshot({ path: "test-results/phase22-periodic-table.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Lumi Tutor displays live subject-aware SVG context visuals and export controls", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/tutor");
    const preview = page.getByTestId("tutor-live-visual");
    await expect(preview).toBeVisible();
    await expect(preview).toContainText(/m\/s²/);

    await page.getByRole("combobox").nth(1).selectOption("chemistry");
    await expect(preview).toContainText(/pH = 3\.0/);

    await page.getByRole("combobox").nth(1).selectOption("astronomy");
    await expect(preview).toContainText(/Độ sáng pha:/);

    await expect(page.getByRole("button", { name: /Xuất \(\.TXT\)/i })).toBeVisible();
    expect(errors).toEqual([]);
  });
});

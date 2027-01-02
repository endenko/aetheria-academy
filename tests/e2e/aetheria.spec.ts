import { test, expect } from "@playwright/test";
import { SIMULATION_CATALOG } from "@aetheria/simulation-core";

const VIEWPORTS = [
  { name: "360x800", width: 360, height: 800 },
  { name: "390x844", width: 390, height: 844 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1920x1080", width: 1920, height: 1080 },
];

test.describe("Aetheria Academy — Exhaustive E2E, Upgraded Simulations, API & Accessibility Tests", () => {
  test("Landing page loads with Vietnamese hero, live pendulum interaction, and zero errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.getByRole("heading", { name: /chạm vào những định luật của vũ trụ/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Khám phá học viện/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Thử thí nghiệm ngay/i })).toBeVisible();

    await page.getByRole("button", { name: /Mặt Trăng/i }).click();
    await expect(page.getByText(/4\.9\d\d s/).first()).toBeVisible();

    await page.screenshot({ path: "test-results/landing-desktop-1440.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Upgraded Formula to World renders distinct live worlds per formula archetype", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/explore/formula-to-world");
    await expect(page.getByRole("heading", { name: /Biến Công Thức Thành Thế Giới/i })).toBeVisible();

    // Switch to Pendulum world
    await page.getByRole("button", { name: "T = 2*pi*sqrt(l/g)" }).click();
    await expect(page.getByText(/Phòng Đồng hồ Con lắc Đơn/i)).toBeVisible();
    await expect(page.getByText(/Động năng Wđ/i)).toBeVisible();
    await page.screenshot({ path: "test-results/formula-to-world-pendulum.png", fullPage: false });

    // Switch to Ohm Circuit world
    await page.getByRole("button", { name: "U = I * R" }).click();
    await expect(page.getByText(/Phòng Điện học Định luật Ohm/i)).toBeVisible();
    await expect(page.getByText(/Độ sáng đèn/i)).toBeVisible();

    // Switch to Parabola world
    await page.getByRole("button", { name: "y = a*x^2 + b*x + c" }).click();
    await expect(page.getByText(/Thư viện Đồ thị Parabol/i)).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("Upgraded Formula Playground: unit conversion, variable locks, sensitivity curve & practice generator", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/formulas/newton-second-law");
    await expect(page.getByRole("heading", { level: 1, name: /Định luật II Newton/i })).toBeVisible();

    // Switch mass unit from kg -> g and verify live SI->g conversion (default m = 5 kg => 5000 g)
    const unitSelect = page.getByLabel(/Đổi đơn vị cho Khối lượng/i);
    await unitSelect.selectOption("g");
    await expect(page.getByText(/= 5000 g/)).toBeVisible();

    // Lock variable m
    await page.getByRole("button", { name: /Khóa biến m/i }).click();
    await expect(page.getByRole("button", { name: /Đang khóa m/i })).toBeVisible();

    // Generate deterministic practice problem
    await page.getByRole("button", { name: /Tạo bài tập mới/i }).click();
    await expect(page.getByPlaceholder(/Nhập giá trị/i)).toBeVisible();

    await page.screenshot({ path: "test-results/formula-playground-upgraded.png", fullPage: false });
    expect(errors).toEqual([]);
  });

  test("Upgraded Simulations: Molecular Sandbox, 3D Geometry Three.js/Net, Pythagoras Proof, Parametric Phy/Che/Mat", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    // Molecular Builder Custom Atom & Valence Sandbox
    await page.goto("/molecules");
    await page.getByRole("button", { name: /Xưởng Tự Lắp Ghép Nguyên Tử/i }).click();
    await page.getByRole("button", { name: /Thêm C/i }).click();
    await expect(page.getByText(/Kiểm định Cấu trúc & Hóa trị/i)).toBeVisible();
    await expect(page.getByText(/CH2O/)).toBeVisible();
    await page.screenshot({ path: "test-results/molecules-sandbox.png", fullPage: false });

    // Geometry 3D (Three.js viewport + Net unfolding)
    await page.goto("/geometry");
    await expect(page.getByRole("heading", { name: /Hình học Không gian 3D/i })).toBeVisible();
    await page.getByRole("button", { name: "Hình trụ" }).click();
    await page.screenshot({ path: "test-results/geometry-3d.png", fullPage: false });
    await page.getByRole("button", { name: /Trải hình phẳng/i }).click();
    await expect(page.getByRole("img", { name: /Lưới trải phẳng/i })).toBeVisible();

    // Pythagoras animated dissection proof
    await page.goto("/simulations/pythagorean-theorem");
    await page.getByRole("button", { name: /Hoạt ảnh chứng minh ghép hình/i }).click();
    await expect(page.getByText(/Chạy chứng minh tự động/i)).toBeVisible();

    // Upgraded Parametric Physics (Hooke's Spring SVG), Chemistry (Galvanic Cell), Math (Unit Circle)
    await page.goto("/simulations/hookes-law-spring");
    await expect(page.getByRole("img", { name: /Mô hình lò xo đàn hồi/i })).toBeVisible();

    await page.goto("/simulations/galvanic-cell");
    await expect(page.getByText("Sức điện động chuẩn E°_pin")).toBeVisible();
    await expect(page.getByText("1.1 V")).toBeVisible();

    await page.goto("/simulations/unit-circle");
    await expect(page.getByRole("img", { name: /Đường tròn lượng giác tương tác/i })).toBeVisible();

    // Verify Archimedes Buoyancy, Inclined Plane, Formula Battle arena & Science Detective repair
    await page.goto("/simulations/archimedes-buoyancy");
    await expect(page.getByRole("img", { name: /Bể thí nghiệm lực đẩy Archimedes/i })).toBeVisible();

    await page.goto("/explore/formula-battle");
    await page.getByRole("button", { name: /Bắn đồng thời/i }).click();
    await expect(page.getByText(/Tầm xa/i).first()).toBeVisible();

    await page.goto("/explore/science-detective");
    await expect(page.getByRole("heading", { name: /Thám Tử Khoa Học/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("ALL 135 Simulation routes return HTTP 200 without errors", async ({ request }) => {
    expect(SIMULATION_CATALOG).toHaveLength(135);
    for (const sim of SIMULATION_CATALOG) {
      const res = await request.get(`/simulations/${sim.slug}`);
      expect(res.status(), `Simulation /simulations/${sim.slug} must return HTTP 200`).toBe(200);
    }
  });

  test("Expanded 213 Lessons Library & 1,050+ Instant Practice Bank work live", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/library");
    await expect(page.getByRole("heading", { name: /Bài học tương tác \(21\d\)/i })).toBeVisible();

    await page.goto("/practice");
    await expect(page.getByText(/1\.05\d câu hỏi chuẩn xác/i)).toBeVisible();
    // Filter to Physics and verify interactive instant check works
    await page.getByLabel("Lọc theo môn học").selectOption("physics");
    const firstInput = page.getByPlaceholder("Nhập đáp số...").first();
    await firstInput.fill("2");
    await page.getByRole("button", { name: /^Kiểm tra$/i }).first().click();
    await expect(page.getByText(/Chính xác|Chưa chính xác/i).first()).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("Responsive layout check across all 7 required viewports (360x800 to 1920x1080) with no horizontal overflow", async ({ page }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `No horizontal overflow at ${vp.name}`).toBeLessThanOrEqual(4);
      if (vp.name === "390x844") {
        await page.screenshot({ path: "test-results/landing-mobile-390.png", fullPage: false });
      }
    }
  });

  test("Accessibility & Landmark audit across flagship routes", async ({ page }) => {
    const auditRoutes = ["/", "/simulations/newton-second-law", "/formulas/newton-second-law", "/periodic-table", "/practice", "/academy", "/explore/stem-workshop"];
    for (const r of auditRoutes) {
      await page.goto(r);
      const h1Count = await page.locator("h1").count();
      expect(h1Count, `Route ${r} must have exactly 1 <h1>`).toBe(1);
      const mainCount = await page.locator("main").count();
      expect(mainCount, `Route ${r} must have a <main> landmark`).toBeGreaterThanOrEqual(1);
    }
  });

  test("All 52 routes respond HTTP 200 + Full-Stack API Persistence, Anti-Farming XP, Quiz, Classroom & Admin Audit", async ({ request }) => {
    const routes = [
      "/", "/login", "/register", "/forgot-password", "/onboarding",
      "/dashboard", "/academy", "/library", "/subjects", "/physics",
      "/chemistry", "/mathematics", "/biology", "/astronomy",
      "/chapters/dong-luc-hoc-newton", "/lessons/dinh-luat-ii-newton",
      "/laboratory", "/simulations/newton-second-law", "/formulas",
      "/formulas/newton-second-law", "/periodic-table", "/molecules",
      "/graphing", "/geometry", "/history", "/scientists/isaac-newton",
      "/knowledge-map", "/practice", "/quiz/quiz-newton-laws",
      "/exam-preparation", "/notebook", "/experiments", "/achievements",
      "/tutor", "/progress", "/profile", "/classrooms", "/teacher",
      "/teacher/assignments", "/teacher/students", "/presentation",
      "/admin", "/admin/content", "/admin/simulations", "/settings",
      "/explore/stem-workshop",
      "/explore/formula-to-world", "/explore/what-if", "/explore/time-machine",
      "/explore/formula-battle", "/explore/science-detective", "/explore/reverse-simulation",
      "/api/health",
    ];
    for (const r of routes) {
      const res = await request.get(r);
      expect(res.status(), `Route ${r} must return HTTP 200`).toBe(200);
    }

    // 1. Register unique user + verify authenticated /api/auth/me
    const uniqueEmail = `test-${Date.now()}@aetheria.edu.vn`;
    const reg = await request.post("/api/auth/register", {
      data: {
        email: uniqueEmail,
        password: "Password123!",
        displayName: "Học sinh Kiểm thử",
        role: "student",
        grade: 10,
      },
    });
    expect(reg.status()).toBe(201);
    const me = await request.get("/api/auth/me");
    const meJson = await me.json();
    expect(meJson.user.email).toBe(uniqueEmail);

    // 2. Save Experiment + Verify XP Anti-Farming Deduplication
    const expPayload = {
      name: "Kiểm thử Định luật Hooke",
      simulationId: "hookes-law-spring",
      subject: "physics",
      hypothesis: "F tỉ lệ thuận Δl",
      initialParameters: { k: 100, dx: 0.2 },
      finalParameters: { k: 100, dx: 0.2 },
      results: { force: 20 },
      relatedFormulas: ["hookes-law"],
    };
    const save1 = await request.post("/api/experiments", { data: expPayload });
    expect(save1.status()).toBe(201);
    const save1Json = await save1.json();
    expect(save1Json.xp.awarded).toBe(true);
    expect(save1Json.xp.newXp).toBeGreaterThanOrEqual(15);

    const save2 = await request.post("/api/experiments", { data: expPayload });
    expect(save2.status()).toBe(201);
    const save2Json = await save2.json();
    expect(save2Json.xp.awarded).toBe(false); // Anti-farming confirmed!
    expect(save2Json.xp.newXp).toBe(save1Json.xp.newXp);

    // Clean up saved test experiments
    await request.delete(`/api/experiments?id=${save1Json.experiment.id}`);
    await request.delete(`/api/experiments?id=${save2Json.experiment.id}`);

    // 3. Notebook Create + Delete
    const noteRes = await request.post("/api/notebooks", {
      data: {
        title: "Ghi chú Kiểm thử",
        folder: "Vật lý 10",
        subject: "physics",
        content: "F = m * a",
        formulas: ["newton-second-law"],
        tags: ["test"],
      },
    });
    expect(noteRes.status()).toBe(201);
    const noteJson = await noteRes.json();
    const delNote = await request.delete(`/api/notebooks?id=${noteJson.note.id}`);
    expect(delNote.status()).toBe(200);

    // 4. Quiz Submission & Misconception Detection
    const quizRes = await request.post("/api/quizzes", {
      data: {
        quizId: "quiz-newton-laws",
        answers: [
          { questionId: "q-n1-mc", selectedIndex: 2 },
          { questionId: "q-n2-num", numericAnswer: 4 },
          { questionId: "q-n3-tf", booleanAnswer: true }, // intentional misconception
        ],
      },
    });
    expect(quizRes.status()).toBe(200);
    const quizJson = await quizRes.json();
    expect(quizJson.report.correctCount).toBe(2);
    expect(quizJson.report.detectedMisconceptions).toContain("action-reaction-cancel");

    // 5. Classroom Create -> Join -> Assignment -> Poll -> Vote -> Reveal
    const clsRes = await request.post("/api/classrooms", {
      data: { name: "Lớp Kiểm thử 10A9", grade: 10, subject: "physics", description: "Lớp kiểm thử tự động" },
    });
    expect(clsRes.status()).toBe(201);
    const cls = (await clsRes.json()).classroom;
    const joinRes = await request.post("/api/classrooms", { data: { action: "join", inviteCode: cls.inviteCode } });
    expect(joinRes.status()).toBe(200);

    const pollRes = await request.post("/api/classrooms", {
      data: { action: "create_poll", classroomId: cls.id, questionVi: "Dự đoán rơi tự do?", options: ["Cùng lúc", "Nặng trước"] },
    });
    expect(pollRes.status()).toBe(201);
    const poll = (await pollRes.json()).poll;
    const voteRes = await request.post("/api/classrooms", { data: { action: "vote_poll", pollId: poll.id, optionIndex: 0 } });
    expect(voteRes.status()).toBe(200);
    const revRes = await request.post("/api/classrooms", { data: { action: "reveal_poll", pollId: poll.id } });
    expect((await revRes.json()).poll.revealed).toBe(true);

    // 6. Admin Content Publish & Audit Log Verification
    const admRes = await request.post("/api/admin/content", {
      data: {
        slug: "test-verified-entry",
        titleVi: "Bài học Kiểm thử Tự động",
        subject: "physics",
        grade: 10,
        status: "implemented",
        summaryVi: "Kiểm tra ghi nhật ký kiểm toán quản trị.",
      },
    });
    expect(admRes.status()).toBe(201);
    const admList = await (await request.get("/api/admin/content")).json();
    expect(admList.auditLogs.some((a: { targetRef: string }) => a.targetRef === "test-verified-entry")).toBe(true);

    // 7. Lumi AI Deterministic Calculation Check
    const tutorRes = await request.post("/api/tutor", {
      data: {
        message: "Tại sao tăng khối lượng xe lại chạy chậm hơn?",
        context: { grade: 10, subject: "physics", lesson: "newton-second-law", parameters: { mass: 10, netForce: 20 } },
      },
    });
    expect(tutorRes.status()).toBe(200);
    expect((await tutorRes.json()).message.content).toContain("2 m/s²");
  });

  test("Global Quick-Search Palette (Ctrl+K) searches 700 items live and navigates cleanly", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await page.getByRole("button", { name: /Mở hộp tra cứu nhanh/i }).click();
    await expect(page.getByRole("dialog", { name: /Tra cứu nhanh toàn Học viện/i })).toBeVisible();

    const searchInput = page.getByLabel("Từ khóa tra cứu nhanh");
    await searchInput.fill("Phổ ánh sáng");
    await page.getByRole("link", { name: /Phổ ánh sáng nguyên tử Hydro/i }).first().click();
    await expect(page).toHaveURL(/\/simulations\/atomic-spectra/);
    await expect(page.getByRole("img", { name: /Phổ vạch phát xạ nguyên tử Hydro Bohr/i })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("Bespoke Visual Models render & interact across Chemistry, Math, Biology, Physics and Astronomy", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    // Chemistry Aufbau orbitals & Electrolyte conductivity
    await page.goto("/simulations/electron-configuration");
    await expect(page.getByRole("img", { name: /Giản đồ ô lượng tử/i })).toBeVisible();
    await page.goto("/simulations/ionic-dissociation");
    await expect(page.getByRole("img", { name: /Thiết bị thử độ dẫn điện/i })).toBeVisible();

    // Math Algebra balance scale auto-solve + Limits magnifier + Box Plot stats
    await page.goto("/simulations/linear-equation");
    await page.getByRole("button", { name: /Cân bằng tự động/i }).click();
    await expect(page.getByText(/CÂN BẰNG!/i)).toBeVisible();
    await page.goto("/simulations/limits-explorer");
    await expect(page.getByRole("img", { name: /Phóng to lân cận giới hạn/i })).toBeVisible();
    await page.goto("/simulations/statistics-explorer");
    await expect(page.getByRole("img", { name: /Biểu đồ hộp Box Plot/i })).toBeVisible();

    // Biology DNA -> mRNA -> Protein interactive preset & mutation
    await page.goto("/simulations/basic-genetics");
    await page.getByRole("button", { name: /Đột biến vô nghĩa/i }).click();
    await expect(page.getByText("KẾT THÚC", { exact: true })).toBeVisible();

    // Physics wave interference, phase change & mechanical power crane
    await page.goto("/simulations/wave-interference");
    await expect(page.getByRole("img", { name: /Giao thoa sóng hai nguồn kết hợp/i })).toBeVisible();
    await page.goto("/simulations/phase-change");
    await expect(page.getByRole("img", { name: /Đồ thị đường cong nóng chảy/i })).toBeVisible();
    await page.goto("/simulations/mechanical-power");
    await expect(page.getByRole("img", { name: /Cần trục nâng tải/i })).toBeVisible();

    // Astronomy Day-Night with full city names + Kepler revolution
    await page.goto("/simulations/day-and-night");
    await expect(page.getByText("Hà Nội", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("New York", { exact: true }).first()).toBeVisible();
    await page.goto("/simulations/planet-revolution");
    await expect(page.getByRole("img", { name: /Định luật III Kepler/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("Upgraded Landing Professors Showcase, FAQ Accordion & History Scientist Filter work interactively", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await page.getByRole("button", { name: /Giáo sư Rosalie/i }).click();
    await expect(page.getByRole("link", { name: /Vào Phòng Hóa học/i }).first()).toBeVisible();
    await page.getByRole("button", { name: /Chúc mừng/i }).click();

    // Toggle FAQ item 2
    const faqBtn = page.getByRole("button", { name: /Học sinh có cần đăng nhập hoặc trả phí/i });
    await faqBtn.click();
    await expect(faqBtn).toHaveAttribute("aria-expanded", "true");

    // History timeline & scientist filter
    await page.goto("/history");
    await page.getByRole("button", { name: "Hóa học" }).click();
    await expect(page.getByRole("heading", { name: /Hồ sơ/i })).toBeVisible();
    await page.getByLabel("Tìm nhà khoa học lịch sử").fill("Mendeleev");
    await expect(page.getByText(/Mendeleev/i).first()).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("Upgraded Campus Map (Day/Night & Zoom) and Dashboard Daily Discovery Vacuum Drop", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/academy");
    await page.getByRole("button", { name: /Chế độ Đêm sao/i }).click();
    await expect(page.getByRole("button", { name: /Chế độ Ban ngày/i })).toBeVisible();
    await page.getByLabel("Phóng to bản đồ").click();

    await page.goto("/dashboard");
    await page.getByRole("button", { name: /chạm đất cùng một lúc/i }).click();
    await expect(page.getByRole("button", { name: /Thả kiểm chứng ngay/i })).toBeVisible();
    await page.getByRole("button", { name: /Thả kiểm chứng ngay/i }).click();
    await expect(page.getByRole("img", { name: /Ống chân không/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("Periodic Table 7 Color Modes, Dynamic Legend & 118-Element Search (including s/p/d/f quantum blocks)", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/periodic-table");
    await expect(page.getByText("Kim loại kiềm")).toBeVisible();

    // Switch to Electron Configuration s/p/d/f block mode
    await page.getByRole("button", { name: /Cấu hình e⁻/i }).click();
    await expect(page.getByText("Khối s (Nhóm 1–2, He)")).toBeVisible();
    await expect(page.getByText("Khối f (Lantan & Actini)")).toBeVisible();

    // Switch to Atomic Number Z progression mode
    await page.getByRole("button", { name: /Số hiệu Z/i }).click();
    await expect(page.getByText("Nhẹ (Z = 1–30)")).toBeVisible();
    await expect(page.getByText("Nặng & Siêu nặng (Z = 71–118)")).toBeVisible();

    // Switch to Discovery History mode
    await page.getByRole("button", { name: /Lịch sử phát hiện/i }).click();
    await expect(page.getByText("Cổ đại – Trước 1700")).toBeVisible();

    // Search for Gold (Au, Z=79) and open its detail panel
    await page.getByPlaceholder(/Tìm nguyên tố/i).fill("Vàng");
    await page.getByRole("button", { name: /79\s*Au/i }).click();
    await expect(page.getByRole("heading", { name: /Vàng \(Au/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("Notebook Handwriting Mode, Quick LaTeX Chips, Live KaTeX Preview & Lesson One-Click Save", async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/notebook");
    await expect(page.getByRole("heading", { name: /Sổ Tay Khoa Học Cá Nhân/i })).toBeVisible();

    // Click quick-insert Ohm's Law formula chip & verify live KaTeX preview
    await page.getByRole("button", { name: "+ Định luật Ohm" }).click();
    await expect(page.getByText("Xem trước KaTeX trực tiếp")).toBeVisible();
    await expect(page.getByPlaceholder("Mã LaTeX...")).toHaveValue("I = \\frac{U}{R}");

    // Toggle classic handwriting font mode
    await page.getByRole("button", { name: /Chữ viết tay cổ điển/i }).click();
    await expect(page.getByRole("button", { name: /Phông tiêu chuẩn/i })).toBeVisible();

    // Create a note and verify it renders, then delete it cleanly
    const uniqueTitle = `Ghi chú E2E Ohm ${Date.now()}`;
    await page.getByPlaceholder("Tiêu đề ghi chú...").fill(uniqueTitle);
    await page.getByPlaceholder(/Ghi lại hiện tượng/i).fill("Cường độ dòng điện tỉ lệ thuận với hiệu điện thế.");
    await page.getByRole("button", { name: /Lưu vào Sổ tay/i }).click();
    await expect(page.getByRole("heading", { name: uniqueTitle })).toBeVisible();

    // Clean up test note via API
    const notesAfterCreate = await (await request.get("/api/notebooks")).json();
    for (const n of notesAfterCreate.notes ?? []) {
      if (n.title === uniqueTitle) {
        await request.delete(`/api/notebooks?id=${encodeURIComponent(n.id)}`);
      }
    }

    // Lesson Reader: progress bar + 1-click "Lưu bước này vào Sổ tay"
    await page.goto("/lessons/dinh-luat-ii-newton");
    await expect(page.getByText(/Bước 1 \//)).toBeVisible();
    await page.getByRole("button", { name: /Lưu bước này vào Sổ tay/i }).click();
    await expect(page.getByRole("button", { name: /✓ Đã lưu vào Sổ tay!/i })).toBeVisible();

    // Clean up lesson-saved note via API
    const notesAfterLesson = await (await request.get("/api/notebooks")).json();
    for (const n of notesAfterLesson.notes ?? []) {
      if (typeof n.title === "string" && n.title.startsWith("Định luật II Newton —")) {
        await request.delete(`/api/notebooks?id=${encodeURIComponent(n.id)}`);
      }
    }

    expect(errors).toEqual([]);
  });

  test("Knowledge Map Exploration Trail, Achievements Filters & Teacher Copy Invite / Quick Poll", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    // Knowledge Map: search & exploration breadcrumb trail
    await page.goto("/knowledge-map");
    await expect(page.getByText("Đường khám phá:")).toBeVisible();
    const firstNeighborBtn = page.locator("button", { hasText: /^→ / }).first();
    await firstNeighborBtn.click();
    await expect(page.locator("span", { hasText: /^→$/ }).first()).toBeVisible();

    // Achievements Hall: unlocked/locked filter tabs & live search
    await page.goto("/achievements");
    await expect(page.getByRole("heading", { name: /Đại Sảnh Thành Tích & Danh Hiệu/i })).toBeVisible();
    await page.getByRole("button", { name: /Đã mở khóa/i }).click();
    await page.getByRole("button", { name: /Chưa mở/i }).click();
    await page.getByLabel("Tìm huy hiệu thành tích").fill("Newton");

    // Teacher Dashboard: 1-click copy invite code & inline prediction poll launcher
    await page.goto("/teacher");
    await expect(page.getByRole("heading", { name: /Bảng Điều Khiển Giáo Viên/i })).toBeVisible();
    const copyBtn = page.getByRole("button", { name: /Sao chép mã mời/i }).first();
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(page.getByText("Đã chép!")).toBeVisible();

    await page.getByRole("button", { name: /Mở bình chọn trực tiếp/i }).click();
    await expect(page.getByText(/Đã phát câu hỏi dự đoán tới lớp học/i)).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("Upgraded Scientific Models across Physics, Chemistry Mole-Scale, Biology Pyramid & Astronomy Orbitals render cleanly", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/simulations/pulley-system");
    await expect(page.getByRole("img", { name: /Hệ thống ròng rọc cố định và ròng rọc động/i })).toBeVisible();

    await page.goto("/simulations/pressure-solids-fluids");
    await expect(page.getByRole("img", { name: /Áp suất chất rắn p = F\/S và áp suất thủy tĩnh/i })).toBeVisible();

    await page.goto("/simulations/ideal-gas-law");
    await expect(page.getByRole("img", { name: /Xi-lanh khí lý tưởng và áp kế Bourdon/i })).toBeVisible();

    await page.goto("/simulations/photoelectric-effect");
    await expect(page.getByRole("img", { name: /Hiệu ứng quang điện ngoài và phổ bước sóng ánh sáng/i })).toBeVisible();

    await page.goto("/simulations/electric-field");
    await expect(page.getByRole("img", { name: /Điện trường tĩnh và cường độ E tại điểm thử/i })).toBeVisible();

    await page.goto("/simulations/mole-molar-mass");
    await expect(page.getByRole("img", { name: /Cân mol hóa học và bóng khí thể tích chuẩn ĐKC/i })).toBeVisible();

    await page.goto("/simulations/food-chains");
    await expect(page.getByRole("img", { name: /Tháp năng lượng sinh thái và quy tắc truyền 10%/i })).toBeVisible();

    await page.goto("/simulations/orbital-mechanics-sandbox");
    await page.getByRole("button", { name: /Elip dẹt \(0\.78×\)/i }).click();
    await expect(page.getByText(/Quỹ đạo Elip gần sao chủ hơn/i)).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("Simulation Study Support Deck (Cheat-Sheet, Quick Note Save, Mini Check) & Virtual Chem Lab Notebook Log work live", async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/simulations/ohm-law");
    await expect(page.getByText(/Phiếu Tóm Tắt Lý Thuyết, Ghi Chép Nhanh/i)).toBeVisible();
    await page.getByRole("button", { name: /Điền tự động thông số đang đo/i }).click();
    await page.getByRole("button", { name: /Lưu ghi chú nhanh/i }).click();
    await expect(page.getByRole("button", { name: /✓ Đã lưu vào Sổ tay!/i })).toBeVisible();

    await page.goto("/simulations/virtual-chemistry-lab");
    await expect(page.getByText(/Nhật ký quan sát trong buổi thực hành/i)).toBeVisible();
    await page.getByRole("button", { name: /Lưu kết quả phản ứng vào Sổ tay/i }).click();
    await expect(page.getByRole("button", { name: /✓ Đã ghi vào Sổ tay!/i })).toBeVisible();

    // Clean up notes created by E2E
    const notesJson = await (await request.get("/api/notebooks")).json();
    for (const n of notesJson.notes ?? []) {
      if (
        typeof n.title === "string" &&
        (n.title.startsWith("Ghi chú Định luật Ohm") || n.title.startsWith("Phản ứng ảo:"))
      ) {
        await request.delete(`/api/notebooks?id=${encodeURIComponent(n.id)}`);
      }
    }

    expect(errors).toEqual([]);
  });

  test("Exam Prep Active Recall Flashcards + Timed Sprint, Practice Search/Hints & Lumi Tutor Deep-Link + Save", async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    // Exam Prep Flashcards & Sprint
    await page.goto("/exam-preparation");
    await expect(page.getByText(/Thẻ Ghi Nhớ Công Thức Chủ Động/i)).toBeVisible();
    await page.getByRole("button", { name: /Lật thẻ xem công thức/i }).click();
    await expect(page.getByRole("button", { name: /Úp thẻ lại/i })).toBeVisible();
    await page.getByRole("button", { name: /✓ Đã thuộc/i }).click();
    await expect(page.getByText(/Đã thuộc: 1 \//)).toBeVisible();

    await page.getByRole("button", { name: /Đề mới \(Bấm giờ\)/i }).click();
    await page.getByRole("button", { name: /Nộp bài thi tốc độ/i }).click();
    await expect(page.getByText(/Kết quả:/i)).toBeVisible();

    // Practice Keyword Search, Formula Hint & Lumi Deep-Link
    await page.goto("/practice");
    await page.getByLabel("Tìm câu hỏi luyện tập").fill("Ohm");
    await expect(page.getByText(/PHIÊN NÀY:/i)).toBeVisible();
    await page.getByRole("button", { name: /Gợi ý phương pháp/i }).first().click();

    // Lumi Tutor Deep-Link & Save to Notebook
    await page.goto("/tutor?subject=chemistry&grade=9&q=Thang%20pH");
    await expect(page.getByRole("button", { name: /Lưu giải thích vào Sổ tay/i }).first()).toBeVisible();
    await page.getByRole("button", { name: /Lưu giải thích vào Sổ tay/i }).first().click();
    await expect(page.getByRole("button", { name: /✓ Đã lưu lời giải thích vào Sổ tay!/i }).first()).toBeVisible();

    // Clean up Tutor-saved note
    const notesJson = await (await request.get("/api/notebooks")).json();
    for (const n of notesJson.notes ?? []) {
      if (typeof n.title === "string" && n.title.startsWith("Giải đáp từ Lumi AI")) {
        await request.delete(`/api/notebooks?id=${encodeURIComponent(n.id)}`);
      }
    }

    expect(errors).toEqual([]);
  });

  test("Hands-On STEM Practical Studio (4 Kits) & Upgraded Physics Cutaway Illustrations work interactively", async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/explore/stem-workshop");
    await expect(page.getByRole("heading", { level: 1, name: /Xưởng Thực hành STEM/i })).toBeVisible();

    // Kit 1: Truss Bridge — test failure without truss vs engineer pass config
    await page.getByRole("button", { name: /Thử lỗi: Không dùng giàn/i }).click();
    await expect(page.getByText(/GÃY DẦM GIỮA NHỊP/i)).toBeVisible();
    await page.getByRole("button", { name: /Cấu hình Chuẩn Kỹ sư/i }).click();
    await expect(page.getByText(/✓ Vượt Thử thách: Tải ≥ 250kg/i)).toBeVisible();
    await page.getByRole("button", { name: /Lưu Báo cáo/i }).click();
    await expect(page.getByText(/Đã lưu bản vẽ & kết quả đo STEM/i)).toBeVisible();

    // Kit 2: Water Rocket — optimize launch
    await page.getByRole("button", { name: /2\. Tên Lửa Nước Áp Suất/i }).click();
    await page.getByRole("button", { name: /Phóng tối ưu/i }).click();
    await expect(page.getByText(/✓ Vượt Thử thách: Hmax ≥ 32 m/i)).toBeVisible();

    // Kit 3: 5-Layer Water Filtration — inverted clog fault vs standard order
    await page.getByRole("button", { name: /3\. Cột Lọc Nước 5 Tầng/i }).click();
    await page.getByRole("button", { name: /Thử lỗi: Xếp ngược tầng/i }).click();
    await expect(page.getByText(/Thứ tự tầng bị ngược!/i)).toBeVisible();
    await page.getByRole("button", { name: /Sắp xếp Chuẩn STEM/i }).click();
    await expect(page.getByText(/✓ Đạt chuẩn STEM!/i)).toBeVisible();

    // Kit 4: Wind Turbine Generator — Betz efficiency & LED lighting
    await page.getByRole("button", { name: /4\. Tuabin Gió Phát Điện/i }).click();
    await page.getByRole("button", { name: /Cấu hình Hiệu suất cao/i }).click();
    await expect(page.getByText(/✓ Vượt Thử thách: ≥ 10 LED/i)).toBeVisible();

    // Kit 5: Elastic Racer — slip fault vs ramp climb
    await page.getByRole("button", { name: /5\. Xe Dây Cót & Đường Dốc/i }).click();
    await page.getByRole("button", { name: /Thử lỗi: Bánh trượt trên dốc/i }).click();
    await expect(page.getByText(/TRƯỢT BÁNH!/i)).toBeVisible();
    await page.getByRole("button", { name: /Cấu hình Leo dốc Khỏe/i }).click();
    await expect(page.getByText(/✓ Vượt Thử thách: ≥ 0\.8kg/i)).toBeVisible();

    // Kit 6: Smart Greenhouse — chlorophyll green reflection vs purple grow
    await page.getByRole("button", { name: /6\. Nhà Kính Quang Hợp/i }).click();
    await page.getByRole("button", { name: /Thử lỗi: Chỉ chiếu ánh sáng Lục/i }).click();
    await expect(page.getByText(/di?ệp lục phản xạ/i)).toBeVisible();
    await page.getByRole("button", { name: /Điều kiện Nhà kính Vàng/i }).click();
    await expect(page.getByText(/✓ Vượt Thử thách: Hiệu suất ≥ 82%/i)).toBeVisible();

    // Kit 7: Optical Instruments — Periscope off-45 angle vs Telescope 20x
    await page.getByRole("button", { name: /7\. Kính Thiên Văn & Tiềm Vọng/i }).click();
    await page.getByRole("button", { name: /Thử lỗi: Lệch gương 38°/i }).click();
    await expect(page.getByText(/Tia sáng lệch khỏi thị kính!/i)).toBeVisible();
    await page.getByRole("button", { name: /Tiêu chuẩn G = 20×/i }).click();
    await expect(page.getByText(/✓ Vượt Thử thách Quang học!/i)).toBeVisible();

    // Kit 8: NTC Thermistor Alarm — False alarm 32C vs Calibrated Fire Alarm ~64C
    await page.getByRole("button", { name: /8\. Mạch Báo Cháy Nhiệt NTC/i }).click();
    await page.getByRole("button", { name: /Thử lỗi: Báo cháy giả ở 32°C/i }).click();
    await expect(page.getByText(/quá nhạy/i)).toBeVisible();
    await page.getByRole("button", { name: /Chuẩn Kích Hoạt ~64°C/i }).click();
    await expect(page.getByText(/✓ Vượt Thử thách: Báo cháy chuẩn 58–75°C!/i)).toBeVisible();

    // Kit 9: Archimedes Buoyancy Crane — Floating Pine vs Brine Overflow >= 2000mL
    await page.getByRole("button", { name: /9\. Bể Nhúng Lực Đẩy & Lực Kế/i }).click();
    await page.getByRole("button", { name: /Thử Vật Nổi \(Gỗ thông\)/i }).click();
    await expect(page.getByText(/Dây lực kế chùng về 0 N/i)).toBeVisible();
    await page.getByRole("button", { name: /Tràn ≥ 2000 mL/i }).click();
    await expect(page.getByText(/✓ Vượt Thử thách: Tràn ≥ 2000 mL/i)).toBeVisible();

    // Kit 10: Lever Workbench — Unbalanced vs 3:1 Equilibrium
    await page.getByRole("button", { name: /10\. Bàn Cân Đòn Bẩy Đa Quả/i }).click();
    await page.getByRole("button", { name: /Thử mất cân bằng/i }).click();
    await expect(page.getByText(/Đòn bẩy nghiêng về BÊN PHẢI/i)).toBeVisible();
    await page.getByRole("button", { name: /Cân bằng 3:1/i }).click();
    await expect(page.getByText(/✓ Vượt Thử thách: Dùng ≤ 500g cân ≥ 1200g!/i)).toBeVisible();

    // Upgraded Flagship Physics & Chemistry Cutaways
    await page.goto("/simulations/newton-first-law");
    await expect(page.getByText(/Giải thích Định luật I Newton/i)).toBeVisible();

    await page.goto("/simulations/newton-third-law");
    await expect(page.getByText(/Vì sao cặp lực Trực đối/i)).toBeVisible();

    await page.goto("/simulations/free-fall");
    await expect(page.getByRole("img", { name: /Ống rơi tự do có vector trọng lực và lực cản/i })).toBeVisible();
    await expect(page.getByText(/VAN HÚT CHÂN KHÔNG/i)).toBeVisible();

    await page.goto("/simulations/simple-pendulum");
    await expect(page.getByRole("img", { name: /Con lắc đơn RK4 có thước đo góc và vector lực kéo về/i })).toBeVisible();
    await expect(page.getByText(/Vì sao đổi khối lượng m mà chu kỳ T không đổi/i)).toBeVisible();

    await page.goto("/simulations/projectile-motion");
    await expect(page.getByRole("img", { name: /Quỹ đạo ném xiên bóng rổ với phân tích vận tốc vx và vy/i })).toBeVisible();
    await expect(page.getByText(/Giải thích Tam giác Vận tốc/i)).toBeVisible();

    await page.goto("/simulations/ohm-law");
    await expect(page.getByText(/Mô hình Hạt Tải Điện/i)).toBeVisible();

    await page.goto("/simulations/ph-scale");
    await expect(page.getByText(/Tỉ lệ ion H⁺ \(Axit\)/i)).toBeVisible();

    // Clean up STEM-saved note via API
    const notesJson = await (await request.get("/api/notebooks")).json();
    for (const n of notesJson.notes ?? []) {
      if (typeof n.title === "string" && n.title.startsWith("Báo cáo STEM")) {
        await request.delete(`/api/notebooks?id=${encodeURIComponent(n.id)}`);
      }
    }

    expect(errors).toEqual([]);
  });

  test("Practical Classroom Teaching UI: Smartboard Presentation, Teacher Packs, Assignments, Students & Lesson Worksheet", async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    // 1. Smartboard Presentation Studio
    await page.goto("/presentation");
    await expect(page.getByRole("heading", { level: 1, name: /Giảng dạy Tương tác Lớp học/i })).toBeVisible();
    await page.getByRole("button", { name: /Ẩn công thức để Dự đoán/i }).click();
    await expect(page.getByText(/Đang Che Công Thức/i)).toBeVisible();
    await page.getByRole("button", { name: /Mở khóa & Đối chiếu Công thức ngay/i }).click();

    await page.getByRole("button", { name: /Vẽ chú thích lên Bảng/i }).click();
    await expect(page.getByRole("img", { name: /Lớp vẽ chú thích giảng dạy/i })).toBeVisible();
    await page.getByRole("button", { name: /Tắt bút để bấm mô phỏng/i }).click();

    await page.getByRole("button", { name: /Xưởng STEM \(10 Bộ Kit\)/i }).click();
    await expect(page.getByText(/Kit 1: Xưởng Chế Tạo Cầu Giàn/i)).toBeVisible();

    // 2. Teacher Dashboard: 1-Click Lesson Packs & Misconceptions Radar
    await page.goto("/teacher");
    await expect(page.getByText(/Bộ Sưu Tập Giáo Án Thực Hành Nhanh/i)).toBeVisible();
    await expect(page.getByText(/Radar Sai Lầm Phổ Biến/i)).toBeVisible();

    // 3. Teacher Assignments: 1-Click Preset & Type Filter
    await page.goto("/teacher/assignments");
    await page.getByRole("button", { name: /Mẫu 1: Định luật II Newton/i }).click();
    await expect(page.getByPlaceholder("Tiêu đề bài tập...")).toHaveValue(/Định luật II Newton/i);
    await page.getByRole("button", { name: /Xem chi tiết bài nộp/i }).first().click();

    // 4. Teacher Student Management: Search, Grade Filter & Parent Comment Copy
    await page.goto("/teacher/students");
    await page.getByLabel("Tìm học sinh").fill("Nguyên");
    await expect(page.getByText(/Phiếu Hồ Sơ Học Sinh/i)).toBeVisible();
    await page.getByRole("button", { name: /Sao chép nhận xét học tập/i }).click();
    await expect(page.getByRole("button", { name: /✓ Đã chép lời nhận xét!/i })).toBeVisible();

    // 5. Lesson Detail: Teacher Pedagogy Mode + Interactive Lab Worksheet Save
    await page.goto("/lessons/dinh-luat-ii-newton");
    await page.getByRole("button", { name: /Chế độ Giảng dạy \(GV\)/i }).click();
    await expect(page.getByText(/Gợi ý Sư phạm cho Giáo viên/i)).toBeVisible();

    await page.getByPlaceholder(/Em dự đoán hiện tượng/i).fill("Tăng khối lượng gấp đôi thì gia tốc giảm 2 lần.");
    await page.getByRole("button", { name: /Lưu Phiếu Thực Hành vào Sổ tay/i }).click();
    await expect(page.getByRole("button", { name: /✓ Đã lưu Phiếu Thực Hành vào Sổ tay!/i })).toBeVisible();

    // Clean up worksheet test note
    const notesAfter = await (await request.get("/api/notebooks")).json();
    for (const n of notesAfter.notes ?? []) {
      if (typeof n.title === "string" && n.title.startsWith("Phiếu thực hành:")) {
        await request.delete(`/api/notebooks?id=${encodeURIComponent(n.id)}`);
      }
    }

    expect(errors).toEqual([]);
  });

  test("Deep Detailed Educational Guides: Formula SI Table, Simulation Comparison Delta, 3D Euler Check & Kepler Verification", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    // Formula Playground: Full SI Variable Table & Before/After Ratio Comparison
    await page.goto("/formulas/newton-second-law");
    await expect(page.getByText(/Ý nghĩa & Điều kiện/i)).toBeVisible();
    await page.getByRole("button", { name: /So sánh/i }).click();
    await expect(page.getByText(/Phân tích so sánh hai kịch bản/i)).toBeVisible();

    // Simulation Workspace: 4-Step Concrete Guide + Comparison A/B Delta Table + Quick Lumi Prompts
    await page.goto("/simulations/newton-second-law");
    await expect(page.getByText(/Bước 1 · Quan sát/i)).toBeVisible();
    await page.getByRole("tab", { name: /So sánh/i }).click();
    await page.getByRole("button", { name: /Chụp Kịch bản A/i }).click();
    await page.getByRole("button", { name: /Chụp Kịch bản B/i }).click();
    await expect(page.getByText(/Chênh lệch \(Δ = B − A\)/i)).toBeVisible();

    // 3D Geometry Euler Check & Biology Component Checklist & Astronomy Kepler III
    await page.goto("/simulations/geometry-3d-solids");
    await expect(page.getByText(/Công thức Euler đa diện lồi/i)).toBeVisible();

    await page.goto("/simulations/animal-cell");
    await expect(page.getByText(/Danh sách 6 thành phần/i)).toBeVisible();

    await page.goto("/simulations/solar-system-observatory");
    await expect(page.getByText(/Kiểm chứng Định luật III Kepler/i)).toBeVisible();

    // Virtual Chemistry Lab Hands-on Instruments (Stirrer, Litmus Pipette, Spirit Lamp)
    await page.goto("/simulations/virtual-chemistry-lab");
    await page.getByRole("button", { name: /Khuấy đũa thủy tinh/i }).click();
    await expect(page.getByRole("button", { name: /Đang khuấy đều/i })).toBeVisible();
    await page.getByRole("button", { name: /Nhỏ Quỳ tím \(Pipet\)/i }).click();
    await expect(page.getByText(/Quỳ tím chuyển màu:/i)).toBeVisible();
    await page.getByRole("button", { name: /Bật Đèn cồn đun nhẹ/i }).click();
    await expect(page.getByRole("button", { name: /Tắt Đèn cồn \(\+22°C\)/i })).toBeVisible();
    await expect(page.getByText(/Nhiệt kế: 44\.6 °C/i)).toBeVisible();

    expect(errors).toEqual([]);
  });
});

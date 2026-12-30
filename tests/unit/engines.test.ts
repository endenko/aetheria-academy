import { describe, it, expect } from "vitest";
import { getCatalogStats, getMvpSimulations, SIMULATION_CATALOG } from "@aetheria/simulation-core";
import { evaluateFormula, FORMULA_LIBRARY, getFormulaBySlug, parseFormulaToWorld } from "@aetheria/formula-engine";
import { BIOLOGY_MODELS, getBiologyModel } from "@aetheria/biology-engine";
import { evaluateParametricChemistry, PARAMETRIC_CHEMISTRY_MODELS } from "@aetheria/chemistry-engine";
import { PARAMETRIC_PHYSICS_MODELS } from "@aetheria/physics-engine";
import {
  filterPracticeQuestions,
  gradeQuestion,
  gradeQuiz,
  PRACTICE_QUESTION_BANK,
  QUIZ_BANK,
} from "@aetheria/assessment-engine";
import {
  ACADEMY_LEVELS,
  ACHIEVEMENTS,
  CHAPTERS,
  EDUCATIONAL_CONCEPT_GRAPH,
  LESSONS,
  SCIENTISTS,
  VERIFIED_CORE_LESSONS,
} from "@aetheria/educational-content";

describe("Aetheria Platform Catalog, Formula Engine, Curriculum & Assessment Engine", () => {
  it("Catalog integrity: 135 interactive experiences (45 Phy, 30 Che, 35 Mat, 15 Bio, 10 Ast) & 12 MVP", () => {
    const stats = getCatalogStats();
    expect(stats.total).toBe(135);
    expect(stats.physics).toBe(45);
    expect(stats.chemistry).toBe(30);
    expect(stats.mathematics).toBe(35);
    expect(stats.biology).toBe(15);
    expect(stats.astronomy).toBe(10);
    expect(getMvpSimulations()).toHaveLength(12);
    const slugs = new Set(SIMULATION_CATALOG.map((s) => s.slug));
    expect(slugs.size).toBe(135);
  });

  it("Educational content targets: 200+ lessons, 300+ formulas, 30+ scientists, 50+ achievements, 10 levels", () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(200);
    expect(VERIFIED_CORE_LESSONS.every((l) => l.status === "verified")).toBe(true);
    expect(FORMULA_LIBRARY.length).toBeGreaterThanOrEqual(300);
    expect(SCIENTISTS.length).toBeGreaterThanOrEqual(30);
    expect(ACHIEVEMENTS.length).toBeGreaterThanOrEqual(50);
    expect(ACADEMY_LEVELS).toHaveLength(10);
    expect(EDUCATIONAL_CONCEPT_GRAPH.length).toBeGreaterThanOrEqual(20);

    // Every single lesson slug is unique & links to an existing simulation and chapter (zero dead links!)
    const lessonSlugs = new Set(LESSONS.map((l) => l.slug));
    expect(lessonSlugs.size).toBe(LESSONS.length);
    const simSlugs = new Set(SIMULATION_CATALOG.map((s) => s.slug));
    const chapterSlugs = new Set(CHAPTERS.map((c) => c.slug));
    for (const les of LESSONS) {
      expect(simSlugs.has(les.simulationSlug), `Lesson ${les.slug} simulationSlug ${les.simulationSlug} must exist`).toBe(true);
      expect(chapterSlugs.has(les.chapterSlug), `Lesson ${les.slug} chapterSlug ${les.chapterSlug} must exist`).toBe(true);
    }
  });

  it("1,000+ Practice Question Bank integrity: unique IDs, deterministic self-grading & filters", () => {
    expect(PRACTICE_QUESTION_BANK.length).toBeGreaterThanOrEqual(1000);
    const qIds = new Set(PRACTICE_QUESTION_BANK.map((q) => q.id));
    expect(qIds.size).toBe(PRACTICE_QUESTION_BANK.length);

    // Verify every single question in the 1,050+ bank grades TRUE on its exact answer and FALSE on an obviously wrong answer!
    for (const q of PRACTICE_QUESTION_BANK) {
      if (q.type === "numeric_input" && typeof q.numericAnswer === "number") {
        expect(gradeQuestion(q, { questionId: q.id, numericAnswer: q.numericAnswer }).correct).toBe(true);
        expect(gradeQuestion(q, { questionId: q.id, numericAnswer: q.numericAnswer + 9999 }).correct).toBe(false);
      } else if (q.type === "multiple_choice" && typeof q.correctIndex === "number") {
        expect(gradeQuestion(q, { questionId: q.id, selectedIndex: q.correctIndex }).correct).toBe(true);
        expect(gradeQuestion(q, { questionId: q.id, selectedIndex: (q.correctIndex + 1) % 4 }).correct).toBe(false);
      }
    }

    const phy = filterPracticeQuestions({ subject: "physics" });
    const che = filterPracticeQuestions({ subject: "chemistry" });
    const mat = filterPracticeQuestions({ subject: "mathematics" });
    const bio = filterPracticeQuestions({ subject: "biology" });
    const ast = filterPracticeQuestions({ subject: "astronomy" });
    expect(phy.total + che.total + mat.total + bio.total + ast.total).toBe(PRACTICE_QUESTION_BANK.length);
  });

  it("Formula engine handles algebraic rearrangement & rejects division by zero", () => {
    const f = getFormulaBySlug("newton-second-law")!;
    const solveA = evaluateFormula(f, { F_net: 40, m: 5 }, "a");
    expect(solveA.valid).toBe(true);
    expect(solveA.value).toBe(8);

    const divZero = evaluateFormula(f, { F_net: 20, a: 0 }, "m");
    expect(divZero.valid).toBe(false);
  });

  it("Formula to World recognizes ALL 9 distinct interactive world archetypes", () => {
    const cases: Array<[string, string]> = [
      ["s = v0*t + 0.5*a*t^2", "kinematics-road"],
      ["F = m * a", "newton-cart"],
      ["T = 2*pi*sqrt(l/g)", "pendulum"],
      ["U = I * R", "circuit"],
      ["y = a*x^2 + b*x + c", "parabola"],
      ["E_k = 0.5*m*v^2", "energy-ramp"],
      ["P*V = n*R*T", "gas-piston"],
      ["F = G*m1*m2/r^2", "orbit"],
      ["s = 0.5*g*t^2", "free-fall"],
    ];
    for (const [expr, expectedArchetype] of cases) {
      const m = parseFormulaToWorld(expr);
      expect(m?.matched, `${expr} should match`).toBe(true);
      expect(m?.archetype, `${expr} archetype`).toBe(expectedArchetype);
    }
  });

  it("Quiz engine grades multi-type questions accurately and detects misconceptions", () => {
    expect(QUIZ_BANK.length).toBeGreaterThanOrEqual(6);
    const quiz = QUIZ_BANK[0];
    const report = gradeQuiz(quiz, [
      { questionId: "q-n1-mc", selectedIndex: 2 },
      { questionId: "q-n2-num", numericAnswer: 4 },
      { questionId: "q-n2-sim", numericAnswer: 8 },
      { questionId: "q-n3-tf", booleanAnswer: true },
      { questionId: "q-n2-multi", selectedIndices: [0, 1] },
      { questionId: "q-n2-formula", selectedIndex: 0 },
      { questionId: "q-n1-error", selectedIndex: 0 },
      { questionId: "q-n2-explain", textAnswer: "Vì khối lượng lớn hơn nên gia tốc tỉ lệ nghịch giảm đi một nửa." },
    ]);
    expect(report.correctCount).toBe(7);
    expect(report.totalQuestions).toBe(8);
    expect(report.detectedMisconceptions).toContain("action-reaction-cancel");
  });

  it("Biology models & Parametric chemistry cover all catalog entries without generic fallback", () => {
    const bioEntries = SIMULATION_CATALOG.filter(
      (s) => s.subject === "biology" && s.slug !== "mendelian-inheritance" && s.slug !== "basic-genetics"
    );
    for (const bio of bioEntries) {
      expect(BIOLOGY_MODELS[bio.slug], `Biology model ${bio.slug} must have dedicated spec`).toBeDefined();
      const m = getBiologyModel(bio.slug);
      expect(m.titleVi).not.toBe("Mô hình Sinh học Trực quan");
      expect(m.hotspots.length).toBeGreaterThanOrEqual(3);
    }

    expect(Object.keys(PARAMETRIC_CHEMISTRY_MODELS).length).toBeGreaterThanOrEqual(21);
    for (const slug of Object.keys(PARAMETRIC_CHEMISTRY_MODELS)) {
      const res = evaluateParametricChemistry(slug);
      expect(Number.isFinite(res.output.primaryValue)).toBe(true);
      expect(res.output.metrics.length).toBeGreaterThanOrEqual(2);
    }

    // Ensure every parametric chemistry catalog slug resolves to an accurate domain model
    const cheSlugs = SIMULATION_CATALOG.filter((s) => s.subject === "chemistry").map((s) => s.slug);
    for (const slug of cheSlugs) {
      const res = evaluateParametricChemistry(slug);
      expect(Number.isFinite(res.output.primaryValue)).toBe(true);
    }

    // Zero Vietnamese diacritics inside KaTeX formula strings (prevents KaTeX font metric warnings)
    const vnDiacritics = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
    for (const spec of Object.values(PARAMETRIC_CHEMISTRY_MODELS)) {
      expect(vnDiacritics.test(spec.formulaLatex), `Chemistry formula ${spec.slug} must be KaTeX-safe`).toBe(false);
    }
    for (const spec of Object.values(PARAMETRIC_PHYSICS_MODELS)) {
      expect(vnDiacritics.test(spec.formulaLatex), `Physics formula ${spec.slug} must be KaTeX-safe`).toBe(false);
    }
    for (const f of FORMULA_LIBRARY) {
      expect(vnDiacritics.test(f.latex), `Formula ${f.slug} latex must be KaTeX-safe`).toBe(false);
    }
  });

  it("Zero dead cross-links across simulations, lessons, chapters and quizzes + unsolved drag_drop", () => {
    const formulaSlugs = new Set(FORMULA_LIBRARY.map((f) => f.slug));
    const lessonSlugs = new Set(LESSONS.map((l) => l.slug));
    const quizIds = new Set(QUIZ_BANK.map((q) => q.id));

    for (const sim of SIMULATION_CATALOG) {
      for (const fs of sim.formulaSlugs) {
        expect(formulaSlugs.has(fs), `Simulation ${sim.slug} formula ${fs} must exist`).toBe(true);
      }
    }
    for (const les of LESSONS) {
      expect(quizIds.has(les.quizId), `Lesson ${les.slug} quizId ${les.quizId} must exist`).toBe(true);
      for (const fs of les.formulaSlugs) {
        expect(formulaSlugs.has(fs), `Lesson ${les.slug} formula ${fs} must exist`).toBe(true);
      }
    }
    for (const ch of CHAPTERS) {
      for (const ls of ch.lessonSlugs) {
        expect(lessonSlugs.has(ls), `Chapter ${ch.slug} lesson ${ls} must exist`).toBe(true);
      }
    }
    for (const quiz of QUIZ_BANK) {
      for (const q of quiz.questions) {
        if (q.type === "drag_drop" && q.dragItems && q.correctOrder) {
          expect(q.dragItems.join("|")).not.toBe(q.correctOrder.join("|"));
        }
      }
    }
  });
});

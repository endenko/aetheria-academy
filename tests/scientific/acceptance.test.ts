import { describe, it, expect } from "vitest";
import {
  computePendulumExactPeriod,
  computePendulumSmallAnglePeriod,
  evaluateParametricPhysics,
  FreeFallEngine,
  NewtonFirstLawEngine,
  NewtonSecondLawEngine,
  NewtonThirdLawEngine,
  OhmLawEngine,
  PARAMETRIC_PHYSICS_MODELS,
  PendulumEngine,
  ProjectileMotionEngine,
} from "@aetheria/physics-engine";
import {
  calculateMolarMass,
  CHEMICAL_EQUATIONS,
  evaluateEquationBalance,
  evaluateParametricChemistry,
  evaluatePhState,
  PARAMETRIC_CHEMISTRY_MODELS,
  PERIODIC_ELEMENTS,
  simulateLabMix,
} from "@aetheria/chemistry-engine";
import {
  analyzeQuadratic,
  computePythagoras,
  computeSolid3D,
  safeEvaluateExpression,
  type Solid3DType,
} from "@aetheria/mathematics-engine";
import { evaluateFormula, getFormulaBySlug } from "@aetheria/formula-engine";
import { computeMendelianPunnett } from "@aetheria/biology-engine";
import { computeMoonPhase, createInitialOrbit, stepOrbitRK4 } from "@aetheria/astronomy-engine";

describe("Section 26 — Mandatory Scientific Acceptance Tests", () => {
  it("Newton I: F = 0 N, v0 = 5 m/s, friction = 0 => v remains 5 m/s", () => {
    const engine = new NewtonFirstLawEngine({
      mass: 5,
      initialVelocity: 5,
      frictionCoeff: 0,
      appliedForce: 0,
      scenario: "constant-motion",
    });
    for (let i = 0; i < 240; i++) engine.step(1 / 120);
    const res = engine.getResults();
    expect(res.velocity).toBeCloseTo(5, 4);
    expect(res.acceleration).toBeCloseTo(0, 4);
    expect(res.position).toBeCloseTo(10, 2);
  });

  it("Newton I Friction Safety: friction stops cart smoothly and NEVER reverses velocity", () => {
    const engine = new NewtonFirstLawEngine({
      mass: 5,
      initialVelocity: 4,
      frictionCoeff: 0.4,
      appliedForce: 0,
      scenario: "friction-stop",
    });
    for (let i = 0; i < 600; i++) engine.step(1 / 120);
    const res = engine.getResults();
    expect(res.velocity).toBe(0);
    expect(res.acceleration).toBe(0);
  });

  it("Newton II: F = 20 N, m = 5 kg => a = 4 m/s² AND m = 10 kg => a = 2 m/s²", () => {
    const engine = new NewtonSecondLawEngine({
      massA: 5,
      appliedForceA: 20,
      massB: 10,
      appliedForceB: 20,
      frictionCoeff: 0,
      compareMode: true,
    });
    engine.step(0.1);
    const res = engine.getResults();
    expect(res.acceleration).toBeCloseTo(4, 4);
    expect(res.accelerationB).toBeCloseTo(2, 4);
  });

  it("Newton III: F_AB = -F_BA and total linear momentum is conserved (p_total = 0)", () => {
    const engine = new NewtonThirdLawEngine({ massA: 40, massB: 80, pushForce: 80, pushDuration: 0.5 });
    for (let i = 0; i < 120; i++) engine.step(1 / 120);
    const res = engine.getResults();
    expect(res.accelerationA).toBeCloseTo(2, 3);
    expect(res.accelerationB).toBeCloseTo(1, 3);
    expect(res.totalMomentum).toBeCloseTo(0, 3);
  });

  it("Free Fall: g = 9.8 m/s², t = 2 s, v0 = 0 => s = 19.6 m, v = 19.6 m/s (vacuum)", () => {
    const engine = new FreeFallEngine({
      height: 50,
      gravity: 9.8,
      initialVelocity: 0,
      airResistance: false,
      objectA: "metal-ball",
      objectB: "feather",
    });
    for (let i = 0; i < 240; i++) engine.step(1 / 120);
    const res = engine.getResults();
    expect(res.distance).toBeCloseTo(19.6, 2);
    expect(res.velocity).toBeCloseTo(19.6, 2);
    expect(res.distanceB).toBeCloseTo(res.distance, 4);
  });

  it("Ohm's Law: U = 12 V, R = 6 Ω => I = 2 A, P = 24 W", () => {
    const engine = new OhmLawEngine({ voltage: 12, resistance: 6, circuitMode: "single" });
    const res = engine.getResults();
    expect(res.current).toBeCloseTo(2, 4);
    expect(res.power).toBeCloseTo(24, 4);
  });

  it("Kinetic Energy: m = 2 kg, v = 3 m/s => E_k = 9 J", () => {
    const keFormula = getFormulaBySlug("kinetic-energy")!;
    const out = evaluateFormula(keFormula, { m: 2, v: 3 }, "E_k");
    expect(out.valid).toBe(true);
    expect(out.value).toBeCloseTo(9, 4);
  });

  it("Potential Energy: m = 2 kg, g = 9.8 m/s², h = 5 m => E_p = 98 J", () => {
    const peFormula = getFormulaBySlug("potential-energy")!;
    const out = evaluateFormula(peFormula, { m: 2, g: 9.8, h: 5 }, "E_p");
    expect(out.valid).toBe(true);
    expect(out.value).toBeCloseTo(98, 4);
  });

  it("Small-Angle Pendulum: l = 1 m, g = 9.8 m/s² => T ≈ 2.007 s; RK4 conserves energy with damping = 0", () => {
    const tSmall = computePendulumSmallAnglePeriod(1, 9.8);
    expect(tSmall).toBeCloseTo(2.007, 2);
    const tLarge = computePendulumExactPeriod(1, 9.8, 60);
    expect(tLarge).toBeGreaterThan(tSmall);

    const engine = new PendulumEngine({ length: 1, mass: 1, initialAngleDeg: 30, gravity: 9.8, damping: 0 });
    const e0 = engine.getResults().totalEnergy;
    for (let i = 0; i < 360; i++) engine.step(1 / 120);
    const e1 = engine.getResults().totalEnergy;
    expect(e1).toBeCloseTo(e0, 2);
  });

  it("Projectile Motion: 45 deg, v0 = 14.142 m/s, g = 9.8 => range ≈ 20.41 m", () => {
    const engine = new ProjectileMotionEngine({ initialSpeed: 14.142, launchAngleDeg: 45, initialHeight: 0, gravity: 9.8, dragCoeff: 0 });
    expect(engine.getResults().range).toBeCloseTo(20.408, 1);
  });

  it("ALL 38 Parametric Physics models (PHY07-PHY45) compute valid SI outputs & domain checks", () => {
    const slugs = Object.keys(PARAMETRIC_PHYSICS_MODELS);
    expect(slugs.length).toBeGreaterThanOrEqual(38);
    for (const slug of slugs) {
      const { spec, output } = evaluateParametricPhysics(slug, undefined, 2.5);
      expect(spec.slug).toBe(slug);
      expect(Number.isFinite(output.primaryValue), `${slug} finite primaryValue`).toBe(true);
      expect(output.visualProgress).toBeGreaterThanOrEqual(0);
      expect(output.visualProgress).toBeLessThanOrEqual(1);
      expect(output.metrics.length).toBeGreaterThanOrEqual(1);
    }

    // Spot-check exact SI equations
    const hooke = evaluateParametricPhysics("hookes-law-spring", { k: 100, dx: 0.25 }, 1);
    expect(hooke.output.primaryValue).toBeCloseTo(25, 3);

    const archFloat = evaluateParametricPhysics("archimedes-buoyancy", { rhoFluid: 1000, volume: 0.05, rhoObj: 700 }, 1);
    expect(archFloat.output.primaryValue).toBeCloseTo(343, 1); // floating equilibrium F_A = Weight = 700*0.05*9.8

    const archSink = evaluateParametricPhysics("archimedes-buoyancy", { rhoFluid: 1000, volume: 0.05, rhoObj: 1500 }, 1);
    expect(archSink.output.primaryValue).toBeCloseTo(490, 1); // fully submerged F_A = 1000*0.05*9.8

    // Photoelectric threshold check: red light 650 nm (< work function 2.3 eV) => 0 eV; UV 250 nm => > 2.5 eV
    const peBelow = evaluateParametricPhysics("photoelectric-effect", { wavelengthNm: 650, workFunctionEv: 2.3 }, 1);
    expect(peBelow.output.primaryValue).toBe(0);
    const peAbove = evaluateParametricPhysics("photoelectric-effect", { wavelengthNm: 250, workFunctionEv: 2.3 }, 1);
    expect(peAbove.output.primaryValue).toBeGreaterThan(2.5);
  });

  it("ALL Parametric Chemistry models compute accurate stoichiometry, molarity & electrochemistry", () => {
    const chemKeys = Object.keys(PARAMETRIC_CHEMISTRY_MODELS);
    expect(chemKeys.length).toBeGreaterThanOrEqual(7);
    for (const key of chemKeys) {
      const { output } = evaluateParametricChemistry(key);
      expect(Number.isFinite(output.primaryValue), `${key} finite primaryValue`).toBe(true);
      expect(output.metrics.length).toBeGreaterThanOrEqual(2);
    }

    const molar = evaluateParametricChemistry("mole-molar-mass", { m: 36, M: 18 });
    expect(molar.output.primaryValue).toBeCloseTo(2, 3);

    const conc = evaluateParametricChemistry("solution-concentration", { n: 0.5, V: 0.25 });
    expect(conc.output.primaryValue).toBeCloseTo(2, 3);

    const cell = evaluateParametricChemistry("galvanic-cell", { eAno: -0.76, eCat: 0.34 });
    expect(cell.output.primaryValue).toBeCloseTo(1.1, 2);
  });

  it("Pythagoras: a = 3, b = 4 => c = 5", () => {
    const res = computePythagoras(3, 4);
    expect(res.c).toBeCloseTo(5, 5);
    expect(res.areaA + res.areaB).toBeCloseTo(res.areaC, 5);
  });

  it("Quadratic Function: x² - 5x + 6 = 0 => x = 2 and x = 3; handles a = 0 degenerate case", () => {
    const q = analyzeQuadratic(1, -5, 6);
    expect(q.roots).toEqual([2, 3]);
    expect(q.discriminant).toBe(1);

    const lin = analyzeQuadratic(0, 2, -6);
    expect(lin.isDegenerateLinear).toBe(true);
    expect(lin.roots).toEqual([3]);
  });

  it("ALL 8 3D Solids: exact volume, surface area & Euler formula V - E + F = 2 on polyhedra", () => {
    const cube = computeSolid3D("cube", 3);
    expect(cube.volume).toBe(27);
    expect(cube.surfaceArea).toBe(54);

    const allSolids: Solid3DType[] = [
      "cube", "rectangular-prism", "pyramid", "sphere", "cone", "cylinder", "triangular-prism", "tetrahedron",
    ];
    for (const s of allSolids) {
      const m = computeSolid3D(s, 3, 4, 5, 0.5);
      expect(m.volume).toBeGreaterThan(0);
      expect(m.surfaceArea).toBeGreaterThan(0);
      expect(m.crossSectionArea).toBeGreaterThan(0);
    }

    const polyhedra: Solid3DType[] = ["cube", "rectangular-prism", "pyramid", "triangular-prism", "tetrahedron"];
    for (const p of polyhedra) {
      const m = computeSolid3D(p, 4, 5, 6);
      expect(m.vertices - m.edges + m.faces, `Euler V-E+F=2 for ${p}`).toBe(2);
    }
  });

  it("Molar Mass H2O: H = 1, O = 16 => 18 g/mol", () => {
    const h2o = calculateMolarMass("H2O");
    expect(h2o.valid).toBe(true);
    expect(h2o.molarMass).toBe(18);
  });

  it("Chemistry: 118 IUPAC elements, pH scale, equation balancing & safe virtual lab", () => {
    expect(PERIODIC_ELEMENTS).toHaveLength(118);
    expect(PERIODIC_ELEMENTS[0].symbol).toBe("H");
    expect(PERIODIC_ELEMENTS[117].symbol).toBe("Og");

    const ph7 = evaluatePhState(7, "universal");
    expect(ph7.regionVi).toContain("Trung tính");

    const waterEq = CHEMICAL_EQUATIONS[0];
    expect(evaluateEquationBalance(waterEq, [1, 1, 1]).isBalanced).toBe(false);
    expect(evaluateEquationBalance(waterEq, [2, 1, 2]).isBalanced).toBe(true);

    const reaction = simulateLabMix("vinegar", "baking-soda");
    expect("unsupported" in reaction).toBe(false);
    const unsupported = simulateLabMix("nacl", "phenolphthalein");
    expect("unsupported" in unsupported).toBe(true);
  });

  it("Security: Math expression evaluator blocks arbitrary code injection", () => {
    const bad = safeEvaluateExpression("process.exit(1)", { x: 2 });
    expect(bad.value).toBeNull();
    const ok = safeEvaluateExpression("2 * x^2 + 3", { x: 4 });
    expect(ok.value).toBe(35);
  });

  it("Biology & Astronomy: Mendelian Punnett 3:1 ratio, Moon phases & RK4 orbit stability", () => {
    const p = computeMendelianPunnett("Aa", "Aa");
    expect(p.dominantCount).toBe(3);
    expect(p.recessiveCount).toBe(1);

    const fullMoon = computeMoonPhase(14.76);
    expect(fullMoon.illuminationPct).toBeGreaterThanOrEqual(98);

    let orb = createInitialOrbit(1.0, 1.0, 1.0);
    for (let i = 0; i < 200; i++) orb = stepOrbitRK4(orb, 1.0, 0.005);
    const r = Math.hypot(orb.x, orb.y);
    expect(r).toBeCloseTo(1.0, 2);
  });
});

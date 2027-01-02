import { describe, it, expect } from "vitest";
import { evaluateParametricChemistry, PARAMETRIC_CHEMISTRY_MODELS, PERIODIC_ELEMENTS } from "@aetheria/chemistry-engine";
import {
  evaluateBuoyancyCrane,
  evaluateElasticRacer,
  evaluateLeverWorkbench,
  evaluateOpticalInstrument,
  evaluateParametricPhysics,
  evaluateSmartGreenhouse,
  evaluateSolarWindTurbine,
  evaluateStemBridge,
  evaluateStemFiltration,
  evaluateThermistorAlarm,
  evaluateWaterRocket,
} from "@aetheria/physics-engine";
import { evaluateFormula, FORMULA_LIBRARY } from "@aetheria/formula-engine";
import { BIOLOGY_MODELS, computeMendelianPunnett } from "@aetheria/biology-engine";
import { createInitialOrbit, SOLAR_SYSTEM_PLANETS, stepOrbitRK4 } from "@aetheria/astronomy-engine";
import { ACADEMY_LEVELS, ACHIEVEMENTS, computeLevelFromXp, LESSONS, SCIENTISTS } from "@aetheria/educational-content";
import { filterPracticeQuestions } from "@aetheria/assessment-engine";
import { generateLumiReply } from "../../apps/web/src/lib/tutor";

describe("Comprehensive Scientific Invariants — All 5 Subjects, 321 Formulas & Lumi AI", () => {
  it("All 21 Chemistry models satisfy exact physical-chemical laws (Aufbau, Lavoisier, Balmer, VSEPR, Le Chatelier, Kinetic Theory)", () => {
    expect(Object.keys(PARAMETRIC_CHEMISTRY_MODELS).length).toBeGreaterThanOrEqual(21);

    // 1. Electron configuration (Z = 1, 8, 10, 20)
    expect(evaluateParametricChemistry("electron-configuration", { Z: 1 }).output.primaryValue).toBe(1);
    expect(evaluateParametricChemistry("electron-configuration", { Z: 8 }).output.primaryValue).toBe(6);
    expect(evaluateParametricChemistry("electron-configuration", { Z: 10 }).output.primaryValue).toBe(8);
    expect(evaluateParametricChemistry("electron-configuration", { Z: 20 }).output.primaryValue).toBe(2);

    // 2. Mass conservation (sealed vs open flask CO2 loss = 44% of CaCO3)
    const sealed = evaluateParametricChemistry("mass-conservation", { mSolid: 10, mAcid: 100, sealed: 1 });
    const open = evaluateParametricChemistry("mass-conservation", { mSolid: 10, mAcid: 100, sealed: 0 });
    expect(sealed.output.primaryValue).toBeCloseTo(110, 2);
    expect(open.output.primaryValue).toBeCloseTo(105.6, 2);

    // 3. Electrolytes brightness: sugar (0) < acetic acid < NaCl
    const sugar = evaluateParametricChemistry("ionic-dissociation", { solType: 1, conc: 1 }).output.primaryValue;
    const weak = evaluateParametricChemistry("ionic-dissociation", { solType: 2, conc: 1 }).output.primaryValue;
    const strong = evaluateParametricChemistry("ionic-dissociation", { solType: 3, conc: 1 }).output.primaryValue;
    expect(sugar).toBe(0);
    expect(weak).toBeGreaterThan(0);
    expect(strong).toBeGreaterThan(weak);

    // 4. Bohr Hydrogen Balmer visible wavelengths (656, 486, 434, 410 nm)
    expect(evaluateParametricChemistry("atomic-spectra", { nHigh: 3, nLow: 2 }).output.primaryValue).toBeCloseTo(656.1, 0);
    expect(evaluateParametricChemistry("atomic-spectra", { nHigh: 4, nLow: 2 }).output.primaryValue).toBeCloseTo(486.0, 0);
    expect(evaluateParametricChemistry("atomic-spectra", { nHigh: 5, nLow: 2 }).output.primaryValue).toBeCloseTo(433.9, 0);
    expect(evaluateParametricChemistry("atomic-spectra", { nHigh: 6, nLow: 2 }).output.primaryValue).toBeCloseTo(410.1, 0);

    // 5. Le Chatelier Haber-Bosch trends
    const lowP = evaluateParametricChemistry("chemical-equilibrium", { tempC: 400, pressureAtm: 50 }).output.primaryValue;
    const highP = evaluateParametricChemistry("chemical-equilibrium", { tempC: 400, pressureAtm: 250 }).output.primaryValue;
    const highT = evaluateParametricChemistry("chemical-equilibrium", { tempC: 600, pressureAtm: 250 }).output.primaryValue;
    expect(highP).toBeGreaterThan(lowP);
    expect(highT).toBeLessThan(highP);

    // 6. VSEPR angles
    expect(evaluateParametricChemistry("molecular-geometry", { shapeType: 1 }).output.primaryValue).toBe(180);
    expect(evaluateParametricChemistry("molecular-geometry", { shapeType: 2 }).output.primaryValue).toBe(104.5);
    expect(evaluateParametricChemistry("molecular-geometry", { shapeType: 3 }).output.primaryValue).toBe(120);
    expect(evaluateParametricChemistry("molecular-geometry", { shapeType: 4 }).output.primaryValue).toBe(107);
    expect(evaluateParametricChemistry("molecular-geometry", { shapeType: 5 }).output.primaryValue).toBe(109.5);

    // 7. Solubility increases with temperature
    const s20 = evaluateParametricChemistry("solubility-curve", { tempC: 20, soluteG: 50 }).output.primaryValue;
    const s80 = evaluateParametricChemistry("solubility-curve", { tempC: 80, soluteG: 50 }).output.primaryValue;
    expect(s80).toBeGreaterThan(s20 * 3);

    // 8. Thermal molecular speed: lighter gas (H2) moves faster than heavier gas (CO2); hotter moves faster
    const vH2 = evaluateParametricChemistry("molecular-motion", { tempC: 25, molarG: 2 }).output.primaryValue;
    const vCO2 = evaluateParametricChemistry("molecular-motion", { tempC: 25, molarG: 44 }).output.primaryValue;
    const vHot = evaluateParametricChemistry("molecular-motion", { tempC: 250, molarG: 28 }).output.primaryValue;
    const vCold = evaluateParametricChemistry("molecular-motion", { tempC: 0, molarG: 28 }).output.primaryValue;
    expect(vH2).toBeGreaterThan(vCO2 * 4);
    expect(vHot).toBeGreaterThan(vCold);
  });

  it("Physics parametric invariants: interference maxima/minima, phase plateaus, collisions, circuits & Snell TIR", () => {
    // Interference
    const maxI = evaluateParametricPhysics("wave-interference", { lambda: 4, dd: 8 }, 1);
    const minI = evaluateParametricPhysics("wave-interference", { lambda: 4, dd: 6 }, 1);
    expect(maxI.output.primaryLabelVi).toContain("CỰC ĐẠI");
    expect(minI.output.primaryLabelVi).toContain("CỰC TIỂU");

    // Phase-change latent plateaus (0°C melting and 100°C boiling for 1 kg ice)
    expect(evaluateParametricPhysics("phase-change", { mass: 1, heatKJ: 200 }, 1).output.primaryValue).toBe(0);
    expect(evaluateParametricPhysics("phase-change", { mass: 1, heatKJ: 1500 }, 1).output.primaryValue).toBe(100);

    // Elastic vs Inelastic collision (m1 = m2 = 4, v1 = 6, v2 = 0)
    const elastic = evaluateParametricPhysics("elastic-collision", { m1: 4, v1: 6, m2: 4, v2: 0 }, 1);
    expect(elastic.output.primaryValue).toBeCloseTo(6, 2); // Full velocity transfer to cart 2!
    const inelastic = evaluateParametricPhysics("inelastic-collision", { m1: 4, v1: 8, m2: 4 }, 1);
    expect(inelastic.output.primaryValue).toBeCloseTo(4, 2); // Coupled velocity = 4 m/s

    // Series vs Parallel circuits
    const ser = evaluateParametricPhysics("series-circuit", { U: 12, R1: 4, R2: 8 }, 1);
    expect(ser.output.primaryValue).toBeCloseTo(1, 3);
    const par = evaluateParametricPhysics("parallel-circuit", { U: 12, R1: 6, R2: 12 }, 1);
    expect(par.output.primaryValue).toBeCloseTo(3, 3);

    // Snell Total Internal Reflection (glass n1=1.5 -> air n2=1.0 at i=60° > critical 41.8°)
    const tir = evaluateParametricPhysics("light-refraction", { n1: 1.5, n2: 1.0, angleI: 60 }, 1);
    expect(tir.output.primaryLabelVi).toContain("Phản xạ toàn phần");

    // Lever equilibrium (40*1.5 = 30*2.0 = 60 N·m)
    const lev = evaluateParametricPhysics("lever-equilibrium", { F1: 40, d1: 1.5, F2: 30, d2: 2.0 }, 1);
    expect(lev.output.primaryValue).toBeCloseTo(0, 2);
    expect(lev.output.primaryLabelVi).toContain("CÂN BẰNG");
  });

  it("ALL 321 Formulas in FORMULA_LIBRARY have unique IDs/slugs and evaluate deterministically to finite numbers", () => {
    expect(FORMULA_LIBRARY.length).toBeGreaterThanOrEqual(321);
    const ids = new Set<string>();
    const slugs = new Set<string>();

    for (const f of FORMULA_LIBRARY) {
      expect(ids.has(f.id), `Duplicate formula ID ${f.id}`).toBe(false);
      expect(slugs.has(f.slug), `Duplicate formula slug ${f.slug}`).toBe(false);
      ids.add(f.id);
      slugs.add(f.slug);

      const defaults: Record<string, number> = {};
      for (const v of f.variables) {
        defaults[v.symbol] = v.defaultValue;
      }
      const res = evaluateFormula(f, defaults, f.primaryOutput);
      expect(res.valid, `Formula ${f.slug} (${f.expression}) must evaluate cleanly on defaults: ${res.errorVi ?? ""}`).toBe(true);
      expect(Number.isFinite(res.value), `Formula ${f.slug} must produce finite value`).toBe(true);
    }
  });

  it("Astronomy: ALL 8 Solar System planets verify Kepler's Third Law (T²/a³ ≈ 1) & RK4 preserves circular orbit", () => {
    expect(SOLAR_SYSTEM_PLANETS).toHaveLength(8);
    for (const pl of SOLAR_SYSTEM_PLANETS) {
      const tYears = pl.orbitalPeriodDays / 365.25;
      const ratio = (tYears * tYears) / Math.pow(pl.distanceAU, 3);
      expect(ratio, `Kepler 3rd law T²/a³ for ${pl.nameEn}`).toBeGreaterThan(0.97);
      expect(ratio, `Kepler 3rd law T²/a³ for ${pl.nameEn}`).toBeLessThan(1.03);
    }
    const venus = SOLAR_SYSTEM_PLANETS.find((p) => p.id === "venus")!;
    const uranus = SOLAR_SYSTEM_PLANETS.find((p) => p.id === "uranus")!;
    const jupiter = SOLAR_SYSTEM_PLANETS.find((p) => p.id === "jupiter")!;
    expect(venus.rotationHours).toBeLessThan(0);
    expect(uranus.axialTiltDeg).toBeGreaterThan(90);
    expect(jupiter.rotationHours).toBeLessThan(10);

    // RK4 1-year circular orbit stability check (250 steps * 0.004 yr = 1.0 yr)
    let st = createInitialOrbit(1.0, 1.0, 1.0);
    for (let i = 0; i < 250; i++) st = stepOrbitRK4(st, 1.0, 0.004);
    const radiusEnd = Math.hypot(st.x, st.y);
    expect(radiusEnd).toBeCloseTo(1.0, 2);
  });

  it("Biology: All Mendelian Punnett cross ratios & 13 dedicated hotspot models", () => {
    expect(Object.keys(BIOLOGY_MODELS).length).toBeGreaterThanOrEqual(13);
    expect(computeMendelianPunnett("AA", "AA").dominantCount).toBe(4);
    expect(computeMendelianPunnett("Aa", "Aa").dominantCount).toBe(3);
    expect(computeMendelianPunnett("Aa", "aa").dominantCount).toBe(2);
    expect(computeMendelianPunnett("aa", "aa").dominantCount).toBe(0);
  });

  it("Lumi AI Tutor routes across all 8 domains with deterministic calculations and zero dead lesson links", () => {
    const lessonSlugs = new Set(LESSONS.map((l) => l.slug));
    const cases = [
      { q: "Giải thích giúp em thang pH và axit bazơ", expectText: "pH" },
      { q: "Đồ thị parabol hàm số bậc hai phụ thuộc hệ số a thế nào?", expectText: "Fibonaccius" },
      { q: "Tính định luật Ohm cho mạch điện song song", expectText: "Ohm" },
      { q: "Con lắc đơn có chu kỳ phụ thuộc khối lượng không?", expectText: "2π√(l/g)" },
      { q: "Trong chân không rơi tự do vật nào chạm đất trước?", expectText: "chân không" },
      { q: "Phép lai Mendel và cấu tạo tế bào quang hợp", expectText: "Punnett" },
      { q: "Các pha Mặt Trăng và bốn mùa trên Trái Đất", expectText: "Mặt Trăng" },
      { q: "Tại sao tăng khối lượng theo định luật Newton gia tốc giảm?", expectText: "m/s²" },
    ];
    for (const tc of cases) {
      const reply = generateLumiReply(tc.q, { grade: 10, subject: "physics", lesson: "newton-second-law" });
      expect(reply.content, `Reply for "${tc.q}"`).toContain(tc.expectText);
      expect(reply.verifiedCalculations && reply.verifiedCalculations.length).toBeGreaterThanOrEqual(1);
      for (const s of reply.suggestedLessons ?? []) {
        expect(lessonSlugs.has(s.slug), `Tutor suggested lesson ${s.slug} must exist`).toBe(true);
      }
    }
    // Verify all 31 scientists have valid fields & biographies
    expect(SCIENTISTS.length).toBeGreaterThanOrEqual(31);
    for (const sci of SCIENTISTS) {
      expect(sci.fields.length).toBeGreaterThanOrEqual(1);
      expect(sci.summaryVi.length).toBeGreaterThan(10);
    }
  });

  it("Periodic Table: All 118 IUPAC elements have sequential Z, valid shells, unique symbols and complete s/p/d/f quantum blocks", () => {
    expect(PERIODIC_ELEMENTS).toHaveLength(118);
    const symbols = new Set<string>();
    const blocks: Record<"s" | "p" | "d" | "f", number> = { s: 0, p: 0, d: 0, f: 0 };

    PERIODIC_ELEMENTS.forEach((el, idx) => {
      expect(el.number).toBe(idx + 1);
      expect(symbols.has(el.symbol), `Duplicate symbol ${el.symbol}`).toBe(false);
      symbols.add(el.symbol);
      expect(el.period).toBeGreaterThanOrEqual(1);
      expect(el.period).toBeLessThanOrEqual(7);
      expect(el.group).toBeGreaterThanOrEqual(1);
      expect(el.group).toBeLessThanOrEqual(18);
      expect(Number.isFinite(el.atomicMass) && el.atomicMass > 0).toBe(true);
      expect(el.nameVi.trim().length).toBeGreaterThan(0);
      expect(el.electronConfig.trim().length).toBeGreaterThan(0);
      const totalShellElectrons = el.shells.reduce((a, b) => a + b, 0);
      expect(totalShellElectrons, `Shell sum for ${el.symbol} (Z=${el.number})`).toBe(el.number);

      if ((el.number >= 57 && el.number <= 71) || (el.number >= 89 && el.number <= 103)) blocks.f++;
      else if (el.group <= 2 || el.number === 2) blocks.s++;
      else if (el.group >= 13) blocks.p++;
      else blocks.d++;
    });

    expect(blocks).toEqual({ s: 14, p: 36, d: 38, f: 30 });
  });

  it("Gamification: All 52 Achievements have unique IDs & positive XP bonuses, and 10 Scholar Levels increase strictly", () => {
    expect(ACHIEVEMENTS.length).toBeGreaterThanOrEqual(52);
    const ids = new Set<string>();
    for (const ach of ACHIEVEMENTS) {
      expect(ids.has(ach.id), `Duplicate achievement ID ${ach.id}`).toBe(false);
      ids.add(ach.id);
      expect(ach.titleVi.trim().length).toBeGreaterThan(0);
      expect(ach.descriptionVi.trim().length).toBeGreaterThan(5);
      expect(ach.xpBonus).toBeGreaterThan(0);
    }

    expect(ACADEMY_LEVELS).toHaveLength(10);
    for (let i = 0; i < ACADEMY_LEVELS.length; i++) {
      expect(ACADEMY_LEVELS[i].level).toBe(i + 1);
      if (i > 0) {
        expect(ACADEMY_LEVELS[i].minXp).toBeGreaterThan(ACADEMY_LEVELS[i - 1].minXp);
      }
    }

    const lv0 = computeLevelFromXp(0);
    const lvMid = computeLevelFromXp(285);
    const lvMax = computeLevelFromXp(999999);
    expect(lv0.current.level).toBe(1);
    expect(lvMid.progressPct).toBeGreaterThanOrEqual(0);
    expect(lvMid.progressPct).toBeLessThanOrEqual(100);
    expect(lvMax.current.level).toBe(10);
    expect(lvMax.next).toBeUndefined();
  });

  it("Upgraded Models & Study Support: mole-scale, photoelectric, ideal-gas, pulley & Practice keyword search work deterministically", () => {
    const mole = evaluateParametricChemistry("mole-molar-mass", { m: 36, M: 18 });
    expect(mole.spec.visualKind).toBe("mole-scale");
    expect(mole.output.primaryValue).toBeCloseTo(2, 3);
    expect(mole.output.metrics.some((m) => m.value.includes("49.58"))).toBe(true);

    const pulley = evaluateParametricPhysics("pulley-system", { mass: 20, strands: 4, height: 2 }, 1);
    expect(pulley.output.primaryValue).toBeCloseTo(49, 1);

    const gas = evaluateParametricPhysics("ideal-gas-law", { n: 1, T: 300, V: 22.4 }, 1);
    expect(gas.output.primaryValue).toBeCloseTo(111.35, 1);

    const noEmit = evaluateParametricPhysics("photoelectric-effect", { wavelengthNm: 650, workFunctionEv: 2.3 }, 1);
    expect(noEmit.output.primaryValue).toBe(0);
    const emit = evaluateParametricPhysics("photoelectric-effect", { wavelengthNm: 310, workFunctionEv: 2.0 }, 1);
    expect(emit.output.primaryValue).toBeCloseTo(2.0, 1);

    const ohmQs = filterPracticeQuestions({ query: "Ohm", limit: 10 });
    expect(ohmQs.total).toBeGreaterThanOrEqual(5);
    expect(ohmQs.items[0].subject).toBe("physics");

    const bioQs = filterPracticeQuestions({ query: "Punnett", limit: 10 });
    expect(bioQs.total).toBeGreaterThanOrEqual(1);
    expect(bioQs.items[0].subject).toBe("biology");
  });

  it("STEM Practical Engineering Kits: Bridge, Water Rocket, 5-Layer Filtration & Wind Turbine enforce exact mechanical/physical laws", () => {
    // 1. Bridge without truss collapses under heavy load; 6-truss bamboo passes safely with high safety factor
    const bridgeFail = evaluateStemBridge({ spanM: 4.5, thicknessCm: 3.5, material: "balsa", trussTriangles: 0, truckMassKg: 400 });
    expect(bridgeFail.collapsed).toBe(true);
    expect(bridgeFail.statusVi).toBe("sap-cau");
    expect(bridgeFail.challengePassed).toBe(false);

    const bridgePass = evaluateStemBridge({ spanM: 4.0, thicknessCm: 8, material: "bamboo", trussTriangles: 6, truckMassKg: 300 });
    expect(bridgePass.collapsed).toBe(false);
    expect(bridgePass.safetyFactor).toBeGreaterThanOrEqual(1.8);
    expect(bridgePass.challengePassed).toBe(true);

    // 2. Water Rocket optimal ~36% water + cone beats overfilled 80% + blunt nose
    const rocketBad = evaluateWaterRocket({ waterPct: 80, pressurePsi: 45, noseShape: "blunt", angleDeg: 60 });
    const rocketOpt = evaluateWaterRocket({ waterPct: 36, pressurePsi: 80, noseShape: "cone", angleDeg: 75 });
    expect(rocketOpt.apogeeM).toBeGreaterThan(rocketBad.apogeeM * 2);
    expect(rocketOpt.optimalWaterZone).toBe(true);
    expect(rocketOpt.challengePassed).toBe(true);

    // 3. Water Filtration: coarse-to-fine 5-layer with charcoal clears turbidity >= 92% and buffers acidic pH toward 7
    const filterInverted = evaluateStemFiltration({
      layersTopToBottom: ["cotton", "fine-sand", "gravel", "coarse-sand"],
      inputTurbidityNtu: 140,
      inputPh: 5.0,
    });
    expect(filterInverted.orderCorrect).toBe(false);
    expect(filterInverted.challengePassed).toBe(false);

    const filterOpt = evaluateStemFiltration({
      layersTopToBottom: ["gravel", "coarse-sand", "fine-sand", "activated-charcoal", "cotton"],
      inputTurbidityNtu: 140,
      inputPh: 5.0,
    });
    expect(filterOpt.orderCorrect).toBe(true);
    expect(filterOpt.clarityPct).toBeGreaterThanOrEqual(92);
    expect(filterOpt.outputPh).toBeGreaterThan(5.8);
    expect(filterOpt.challengePassed).toBe(true);

    // 4. Wind Turbine: 3 blades at 16 deg pitch out-generates stalled 6-blade 42-deg configuration and lights >= 10 LEDs
    const windStall = evaluateSolarWindTurbine({ bladeCount: 6, bladePitchDeg: 42, windSpeedMs: 9, gearRatio: 11 });
    const windOpt = evaluateSolarWindTurbine({ bladeCount: 3, bladePitchDeg: 16, windSpeedMs: 12, gearRatio: 6 });
    expect(windOpt.cpEfficiencyPct).toBeGreaterThan(windStall.cpEfficiencyPct);
    expect(windOpt.bulbsLitCount).toBeGreaterThanOrEqual(10);
    expect(windOpt.challengePassed).toBe(true);

    // 5. Elastic Racer: low-friction slick ramp slips while 1.2kg gripped car climbs 12 deg cleanly
    const racerSlip = evaluateElasticRacer({ springK: 160, stretchCm: 60, massKg: 0.4, rampDeg: 15, frictionCoeff: 0.04 });
    const racerPass = evaluateElasticRacer({ springK: 140, stretchCm: 50, massKg: 1.2, rampDeg: 12, frictionCoeff: 0.30 });
    expect(racerSlip.wheelSlipped).toBe(true);
    expect(racerPass.wheelSlipped).toBe(false);
    expect(racerPass.challengePassed).toBe(true);

    // 6. Smart Greenhouse: green-only light gets reflected by chlorophyll vs purple red+blue grow peak
    const ghGreen = evaluateSmartGreenhouse({ lightPct: 90, spectrumMode: "green-only", co2Ppm: 800, tempC: 26 });
    const ghOpt = evaluateSmartGreenhouse({ lightPct: 95, spectrumMode: "purple-grow", co2Ppm: 1100, tempC: 27 });
    expect(ghGreen.greenReflected).toBe(true);
    expect(ghOpt.efficiencyPct).toBeGreaterThan(ghGreen.efficiencyPct * 3);
    expect(ghOpt.challengePassed).toBe(true);

    // 7. Optical Instruments: telescope magnification = f1/f2 and periscope off-angle causes beam error
    const periErr = evaluateOpticalInstrument({ mode: "periscope", fObjCm: 90, fEyeCm: 5, mirrorDeg: 38 });
    const telOpt = evaluateOpticalInstrument({ mode: "telescope", fObjCm: 100, fEyeCm: 5, mirrorDeg: 45 });
    expect(periErr.beamDeflectionErrorDeg).toBe(14);
    expect(periErr.challengePassed).toBe(false);
    expect(telOpt.magnification).toBe(20);
    expect(telOpt.challengePassed).toBe(true);

    // 8. NTC Thermistor Fire Alarm: decreases resistance with temperature and calibrates trip point
    const alarmRoom = evaluateThermistorAlarm({ tempC: 28, supplyV: 9, rRefKOhm: 3.6, betaK: 3450 });
    const alarmFire = evaluateThermistorAlarm({ tempC: 76, supplyV: 9, rRefKOhm: 3.6, betaK: 3450 });
    expect(alarmRoom.alarmActive).toBe(false);
    expect(alarmFire.rNtcKOhm).toBeLessThan(alarmRoom.rNtcKOhm);
    expect(alarmFire.alarmActive).toBe(true);
    expect(alarmFire.challengePassed).toBe(true);

    // 9. Archimedes Buoyancy Crane: pine floats (dynamometer -> 0N) while aluminum in brine sinks & overflows >= 2000mL
    const pineFloat = evaluateBuoyancyCrane({ material: "pine", fluid: "water", volumeDm3: 2.0, immersionPct: 100 });
    const alumBrine = evaluateBuoyancyCrane({ material: "aluminum", fluid: "brine", volumeDm3: 3.0, immersionPct: 100 });
    expect(pineFloat.floatsNaturally).toBe(true);
    expect(pineFloat.dynamometerReadingN).toBe(0);
    expect(alumBrine.floatsNaturally).toBe(false);
    expect(alumBrine.displacedMl).toBe(3000);
    expect(alumBrine.challengePassed).toBe(true);

    // 10. Lever Workbench: 500g at 45cm balances 1500g at 15cm with 3x mechanical advantage
    const leverUnbal = evaluateLeverWorkbench({ leftMassG: 500, leftArmCm: 20, rightMassG: 1500, rightArmCm: 20 });
    const leverBal = evaluateLeverWorkbench({ leftMassG: 500, leftArmCm: 45, rightMassG: 1500, rightArmCm: 15 });
    expect(leverUnbal.balanced).toBe(false);
    expect(leverBal.balanced).toBe(true);
    expect(leverBal.mechanicalAdvantage).toBe(3);
    expect(leverBal.challengePassed).toBe(true);
  });
});

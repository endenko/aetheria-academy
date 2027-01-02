import { STANDARD_GRAVITY } from "./index";

/* ============================================================================
 * STEM PRACTICAL KIT 01 — Cầu Giàn & Kết Cấu Chịu Lực (Truss Bridge Builder)
 * ==========================================================================*/
export type BridgeMaterialKey = "balsa" | "bamboo" | "steel";

export interface StemBridgeParams {
  spanM: number; // 1.0 - 6.0 m (desktop / prototype model scale)
  thicknessCm: number; // 2 - 12 cm beam height
  material: BridgeMaterialKey;
  trussTriangles: number; // 0 - 8 truss bays supporting bending moment
  truckMassKg: number; // 20 - 600 kg test load
}

export interface StemBridgeResult {
  loadNewton: number;
  bendingMomentNm: number;
  stressMpa: number;
  yieldLimitMpa: number;
  safetyFactor: number;
  deflectionMm: number;
  collapsed: boolean;
  statusVi: "an-toan" | "canh-bao" | "sap-cau";
  explanationVi: string;
  challengePassed: boolean;
}

export const BRIDGE_MATERIALS: Record<
  BridgeMaterialKey,
  { nameVi: string; youngGpa: number; yieldMpa: number; costIndex: number; color: string }
> = {
  balsa: { nameVi: "Gỗ Balsa (que kem STEM)", youngGpa: 3.4, yieldMpa: 18, costIndex: 1, color: "#D7A96B" },
  bamboo: { nameVi: "Tre già ghép thanh", youngGpa: 15.0, yieldMpa: 58, costIndex: 2, color: "#7AA874" },
  steel: { nameVi: "Thép hợp kim rèn", youngGpa: 200.0, yieldMpa: 210, costIndex: 5, color: "#64748B" },
};

export function evaluateStemBridge(params: StemBridgeParams): StemBridgeResult {
  const mat = BRIDGE_MATERIALS[params.material];
  const L = Math.max(0.5, Math.min(8, params.spanM));
  const hM = Math.max(0.015, params.thicknessCm / 100);
  const bM = 0.22; // standard model bridge deck width
  const nTruss = Math.max(0, Math.min(10, Math.round(params.trussTriangles)));

  const loadN = params.truckMassKg * STANDARD_GRAVITY;
  // Classical simply-supported midspan bending moment M = P*L/4 reduced by truss triangulation
  const trussStiffnessGain = 1 + nTruss * 0.55;
  const effectiveMomentNm = (loadN * L) / (4 * (1 + nTruss * 0.42));

  // Rectangular beam section modulus Wz = b * h^2 / 6 and moment of inertia I = b * h^3 / 12
  const sectionModulus = (bM * hM * hM) / 6;
  const momentOfInertia = (bM * hM * hM * hM) / 12;

  const stressPa = effectiveMomentNm / sectionModulus;
  const stressMpa = stressPa / 1e6;
  const safetyFactor = stressMpa > 0.001 ? mat.yieldMpa / stressMpa : 99;

  // Deflection delta = P*L^3 / (48 * E * I * trussStiffnessGain) in millimeters
  const youngPa = mat.youngGpa * 1e9;
  const deflectionMm = ((loadN * L * L * L) / (48 * youngPa * momentOfInertia * trussStiffnessGain)) * 1000;

  const collapsed = safetyFactor < 1.0 || deflectionMm > 85;
  const statusVi: StemBridgeResult["statusVi"] = collapsed
    ? "sap-cau"
    : safetyFactor < 1.8
    ? "canh-bao"
    : "an-toan";

  let explanationVi = "";
  if (collapsed) {
    explanationVi =
      nTruss === 0
        ? `Dầm phẳng không có giàn tam giác khiến mô-men uốn tập trung toàn bộ ở giữa nhịp (${stressMpa.toFixed(1)} MPa > giới hạn ${mat.yieldMpa} MPa). Hãy thêm các khung tam giác để phân tán lực kéo - nén!`
        : `Ứng suất uốn đạt ${stressMpa.toFixed(1)} MPa vượt quá ngưỡng chịu tải của ${mat.nameVi} (${mat.yieldMpa} MPa). Hãy tăng độ dày dầm hoặc chọn vật liệu bền hơn.`;
  } else if (statusVi === "canh-bao") {
    explanationVi = `Cầu đứng vững nhưng hệ số an toàn chỉ đạt ${safetyFactor.toFixed(2)} (khuyến nghị ≥ 1.8). Giảm tải hoặc thêm 1-2 nhịp giàn tam giác để giảm võng.`;
  } else {
    explanationVi = `Kết cấu phân bố ứng suất hài hòa! Hệ giàn ${nTruss} tam giác giảm mạnh mô-men uốn, giữ độ võng chỉ ${deflectionMm.toFixed(1)} mm với hệ số an toàn ${safetyFactor.toFixed(2)}.`;
  }

  // Challenge target: carry >= 250 kg over >= 3.5 m span with bamboo or balsa safely (SF >= 1.8)
  const challengePassed =
    !collapsed &&
    safetyFactor >= 1.8 &&
    params.truckMassKg >= 250 &&
    params.spanM >= 3.5;

  return {
    loadNewton: Number(loadN.toFixed(1)),
    bendingMomentNm: Number(effectiveMomentNm.toFixed(1)),
    stressMpa: Number(stressMpa.toFixed(2)),
    yieldLimitMpa: mat.yieldMpa,
    safetyFactor: Number(Math.min(99, safetyFactor).toFixed(2)),
    deflectionMm: Number(Math.min(140, deflectionMm).toFixed(2)),
    collapsed,
    statusVi,
    explanationVi,
    challengePassed,
  };
}

/* ============================================================================
 * STEM PRACTICAL KIT 02 — Tên Lửa Nước Áp Suất (Water Rocket Aerodynamics)
 * ==========================================================================*/
export type NoseConeShape = "blunt" | "cone";

export interface WaterRocketParams {
  waterPct: number; // 5 - 85 % bottle volume
  pressurePsi: number; // 15 - 90 PSI gauge pressure
  noseShape: NoseConeShape;
  angleDeg: number; // 30 - 90 degrees
}

export interface WaterRocketResult {
  effectiveDeltaV: number;
  apogeeM: number;
  rangeM: number;
  flightTimeS: number;
  optimalWaterZone: boolean;
  trajectory: Array<{ x: number; y: number }>;
  verdictVi: string;
  challengePassed: boolean;
}

export function evaluateWaterRocket(params: WaterRocketParams): WaterRocketResult {
  const waterFrac = Math.max(0.05, Math.min(0.85, params.waterPct / 100));
  const airFrac = 1 - waterFrac;
  const psi = Math.max(10, Math.min(100, params.pressurePsi));
  const pressurePa = psi * 6894.76;

  // Optimal water reaction mass vs compressed air cushion occurs near 33%–40% fill
  // Efficiency factor captures adiabatic expansion work * reaction mass balance
  const waterBalance = Math.max(0.18, 1 - Math.pow((waterFrac - 0.36) / 0.42, 2));
  const dryBoost = Math.sqrt(airFrac) * Math.sqrt(waterFrac);
  const nozzleMassFlowGain = 1 + 0.85 * waterBalance * dryBoost * 2;

  const baseSpeed = Math.sqrt((2 * pressurePa * 0.0014) / 0.35) * 0.27 * nozzleMassFlowGain;
  const dragPenalty = params.noseShape === "cone" ? 0.92 : 0.64;
  const v0 = baseSpeed * dragPenalty;

  const rad = (Math.max(25, Math.min(90, params.angleDeg)) * Math.PI) / 180;
  const vx = v0 * Math.cos(rad);
  const vy = v0 * Math.sin(rad);

  // Aerodynamic drag height & range reduction
  const airDragFactor = params.noseShape === "cone" ? 0.9 : 0.72;
  const flightTimeS = Math.max(0.2, ((2 * vy) / STANDARD_GRAVITY) * Math.sqrt(airDragFactor));
  const apogeeM = ((vy * vy) / (2 * STANDARD_GRAVITY)) * airDragFactor;
  const rangeM = vx * flightTimeS * airDragFactor;

  const trajectory: Array<{ x: number; y: number }> = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const x = rangeM * f;
    // Skewed parabola slightly under drag
    const y = Math.max(0, 4 * apogeeM * f * (1 - f));
    trajectory.push({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
  }

  const optimalWaterZone = params.waterPct >= 30 && params.waterPct <= 42;
  let verdictVi = "";
  if (params.waterPct < 18) {
    verdictVi =
      "Quá ít nước! Khoang khí nén nhiều nhưng thiếu khối lượng nước phụt ra theo định luật III Newton nên xung lực đẩy yếu.";
  } else if (params.waterPct > 60) {
    verdictVi =
      "Quá nhiều nước! Tên lửa nặng và thể tích khí nén còn lại quá nhỏ, áp suất tụt nhanh trước khi đẩy hết nước.";
  } else if (params.noseShape === "blunt") {
    verdictVi =
      "Tỉ lệ nước tốt, nhưng đầu chai phẳng tạo lực cản không khí lớn (Cd ≈ 0.72). Gắn chóp nón khí động học để tăng tầm cao!";
  } else {
    verdictVi = `Tối ưu khí động học! Tỉ lệ ${params.waterPct}% nước + ${100 - params.waterPct}% khí nén kết hợp chóp nhọn đạt đỉnh ${apogeeM.toFixed(1)} m.`;
  }

  // Challenge target: reach apogee >= 32 m cleanly
  const challengePassed = apogeeM >= 32 && params.noseShape === "cone";

  return {
    effectiveDeltaV: Number(v0.toFixed(2)),
    apogeeM: Number(apogeeM.toFixed(2)),
    rangeM: Number(rangeM.toFixed(2)),
    flightTimeS: Number(flightTimeS.toFixed(2)),
    optimalWaterZone,
    trajectory,
    verdictVi,
    challengePassed,
  };
}

/* ============================================================================
 * STEM PRACTICAL KIT 03 — Cột Lọc Nước & Cân Bằng pH (Water Filtration Column)
 * ==========================================================================*/
export type FilterLayerId =
  | "gravel"
  | "coarse-sand"
  | "fine-sand"
  | "activated-charcoal"
  | "cotton";

export interface StemFiltrationParams {
  layersTopToBottom: FilterLayerId[]; // 3 - 5 ordered layers from top inlet to bottom outlet
  inputTurbidityNtu: number; // 20 - 200 NTU muddy dirty input
  inputPh: number; // 4.0 - 9.5 raw water pH
}

export interface StemFiltrationResult {
  outputTurbidityNtu: number;
  clarityPct: number;
  outputPh: number;
  flowRateLpm: number;
  orderCorrect: boolean;
  hasCharcoal: boolean;
  potableGradeVi: string;
  diagnosisVi: string;
  challengePassed: boolean;
}

export const FILTER_LAYERS: Record<
  FilterLayerId,
  { nameVi: string; poreOrder: number; color: string; dotColor: string; roleVi: string }
> = {
  gravel: {
    nameVi: "Sỏi cuội thô",
    poreOrder: 1,
    color: "#8E877E",
    dotColor: "#5C564E",
    roleVi: "Chặn rác lớn, lá cây và phân tán dòng chảy đều.",
  },
  "coarse-sand": {
    nameVi: "Cát vàng hạt to",
    poreOrder: 2,
    color: "#D9B97C",
    dotColor: "#9A7A42",
    roleVi: "Giữ bùn đất kích thước trung bình trước khi xuống tầng mịn.",
  },
  "fine-sand": {
    nameVi: "Cát thạch anh mịn",
    poreOrder: 3,
    color: "#F0DFB9",
    dotColor: "#C5A872",
    roleVi: "Lọc huyền phù hạt sét siêu nhỏ gây đục nước.",
  },
  "activated-charcoal": {
    nameVi: "Than hoạt tính",
    poreOrder: 4,
    color: "#2C3036",
    dotColor: "#14161A",
    roleVi: "Hấp phụ tạp chất hòa tan, khử mùi hôi và ổn định pH về ~7.",
  },
  cotton: {
    nameVi: "Bông y tế / gạc mịn",
    poreOrder: 5,
    color: "#FAF8F2",
    dotColor: "#D6CFC0",
    roleVi: "Chặn bụi than hoạt tính rơi ra ngoài đáy chai.",
  },
};

export function evaluateStemFiltration(params: StemFiltrationParams): StemFiltrationResult {
  const layers = params.layersTopToBottom.length > 0 ? params.layersTopToBottom : (["gravel"] as FilterLayerId[]);

  // Verify coarse-to-fine grading: poreOrder should monotonically increase from top to bottom
  let orderInversions = 0;
  for (let i = 1; i < layers.length; i++) {
    if (FILTER_LAYERS[layers[i]].poreOrder < FILTER_LAYERS[layers[i - 1]].poreOrder) {
      orderInversions += 1;
    }
  }
  const orderCorrect = orderInversions === 0 && layers.length >= 4;
  const hasCharcoal = layers.includes("activated-charcoal");
  const hasFineSand = layers.includes("fine-sand");
  const hasCottonBottom = layers[layers.length - 1] === "cotton";
  const uniqueCount = new Set(layers).size;

  // Turbidity reduction factor depends on unique layer coverage and order
  let removalEfficiency = 0.25 + uniqueCount * 0.12;
  if (hasFineSand) removalEfficiency += 0.16;
  if (hasCharcoal) removalEfficiency += 0.1;
  if (hasCottonBottom) removalEfficiency += 0.08;
  if (orderInversions > 0) removalEfficiency -= orderInversions * 0.18;

  removalEfficiency = Math.max(0.15, Math.min(0.975, removalEfficiency));
  const outputTurbidityNtu = Math.max(0.8, params.inputTurbidityNtu * (1 - removalEfficiency));
  const clarityPct = Math.max(5, Math.min(99.5, 100 - (outputTurbidityNtu / Math.max(20, params.inputTurbidityNtu)) * 100));

  // Activated charcoal & mineral gravel slightly buffer pH toward neutral 7.0
  const bufferPull = (hasCharcoal ? 0.65 : 0.15) + (layers.includes("gravel") ? 0.1 : 0);
  const outputPh = params.inputPh + (7.0 - params.inputPh) * Math.min(0.85, bufferPull);

  // If cotton or fine-sand is near top, clogging happens and flow drops sharply
  const prematureClogPenalty = layers[0] === "cotton" || layers[0] === "fine-sand" ? 0.35 : 1.0;
  const flowRateLpm = Math.max(0.12, (2.2 - uniqueCount * 0.24) * prematureClogPenalty);

  let potableGradeVi = "Chưa đạt — Nước còn đục";
  if (clarityPct >= 93 && Math.abs(outputPh - 7) <= 1.2) {
    potableGradeVi = "Đạt chuẩn nước sinh hoạt STEM (Trong vắt)";
  } else if (clarityPct >= 75) {
    potableGradeVi = "Tạm sạch — Cần bổ sung tầng lọc tinh";
  }

  let diagnosisVi = "";
  if (orderInversions > 0) {
    diagnosisVi =
      "Thứ tự tầng bị ngược! Lớp mịn nằm phía trên lớp sỏi thô sẽ bị tắc bùn rất nhanh (lưu lượng giảm mạnh) và làm nước cuốn theo cát.";
  } else if (!hasCharcoal) {
    diagnosisVi =
      "Thiếu Than hoạt tính! Nước lọc cơ học hết cặn thô nhưng không khử được mùi, màu hữu cơ và không kéo độ pH về mức trung tính.";
  } else if (!hasCottonBottom) {
    diagnosisVi =
      "Đặt Bông lọc/gạc ở tầng cuối cùng dưới đáy để giữ vụn than hoạt tính và cát mịn không lọt vào bình hứng.";
  } else {
    diagnosisVi = `Cấu trúc chuẩn 5 tầng từ thô đến mịn giúp giữ ${clarityPct.toFixed(1)}% cặn bẩn và đưa pH từ ${params.inputPh.toFixed(1)} về ${outputPh.toFixed(1)}.`;
  }

  const challengePassed = orderCorrect && hasCharcoal && hasCottonBottom && clarityPct >= 92;

  return {
    outputTurbidityNtu: Number(outputTurbidityNtu.toFixed(1)),
    clarityPct: Number(clarityPct.toFixed(1)),
    outputPh: Number(outputPh.toFixed(2)),
    flowRateLpm: Number(flowRateLpm.toFixed(2)),
    orderCorrect,
    hasCharcoal,
    potableGradeVi,
    diagnosisVi,
    challengePassed,
  };
}

/* ============================================================================
 * STEM PRACTICAL KIT 04 — Tuabin Gió & Mạch Phát Điện (Wind Generator Kit)
 * ==========================================================================*/
export interface StemWindTurbineParams {
  bladeCount: number; // 2 - 6 blades
  bladePitchDeg: number; // 5 - 45 degrees
  windSpeedMs: number; // 2 - 15 m/s
  gearRatio: number; // 1 - 12 (generator multiplier)
}

export interface StemWindTurbineResult {
  sweptPowerW: number;
  cpEfficiencyPct: number;
  electricalPowerW: number;
  rotorRpm: number;
  generatorVoltageV: number;
  bulbsLitCount: number; // 0 - 12 LEDs
  statusVi: string;
  challengePassed: boolean;
}

export function evaluateSolarWindTurbine(params: StemWindTurbineParams): StemWindTurbineResult {
  const airDensity = 1.225;
  const radiusM = 0.42; // 84 cm classroom STEM rotor diameter
  const sweptArea = Math.PI * radiusM * radiusM;
  const v = Math.max(0, Math.min(20, params.windSpeedMs));
  const sweptPowerW = 0.5 * airDensity * sweptArea * v * v * v;

  // Aerodynamic Cp peaks at 3 blades and pitch 15-20 deg; Betz limit cap is 59.3%, practical STEM max ~41%
  const bladeFactor =
    params.bladeCount === 3
      ? 1.0
      : params.bladeCount === 4
      ? 0.92
      : params.bladeCount === 2
      ? 0.82
      : Math.max(0.55, 1.0 - (params.bladeCount - 3) * 0.14);

  const pitchPenalty = Math.exp(-Math.pow((params.bladePitchDeg - 16) / 16, 2));
  const gearTorquePenalty = params.gearRatio > 9 ? Math.max(0.55, 1 - (params.gearRatio - 9) * 0.1) : 1.0;

  const cp = 0.42 * bladeFactor * pitchPenalty;
  const cpEfficiencyPct = cp * 100;

  const genEfficiency = 0.84 * gearTorquePenalty;
  const electricalPowerW = sweptPowerW * cp * genEfficiency;

  const rotorRpm = v < 2.2 ? 0 : ((v * 60) / (2 * Math.PI * radiusM)) * 4.2 * pitchPenalty * Math.min(1.1, 3 / Math.max(2, params.bladeCount));
  const generatorRpm = rotorRpm * params.gearRatio;
  const generatorVoltageV = Math.min(24, (generatorRpm / 180) * 1.15);
  const bulbsLitCount = Math.min(12, Math.floor(electricalPowerW / 3.5));

  let statusVi = "";
  if (v < 2.5) {
    statusVi = "Gió quá yếu chưa thắng được mô-men cản ban đầu của hộp số máy phát.";
  } else if (params.bladePitchDeg > 35) {
    statusVi = "Góc nghiêng cánh quá lớn (hiện tượng thất tốc - stall): gió đập trực diện gây cản quay nhiều hơn nâng!";
  } else if (params.bladeCount > 4) {
    statusVi = "Quá nhiều cánh gây nhiễu dòng khí của nhau (độ đặc cánh cao), làm giảm hiệu suất Cp.";
  } else if (params.gearRatio >= 10) {
    statusVi = "Hộp số tăng tốc quá cao tạo mô-men cản lớn lên trục cánh quạt; giảm nhẹ tỷ số truyền để cân bằng tải.";
  } else {
    statusVi = `Tuabin 3–4 cánh nghiêng ${params.bladePitchDeg}° đạt hiệu suất khí động ${cpEfficiencyPct.toFixed(1)}% (Giới hạn Betz = 59.3%), thắp sáng ${bulbsLitCount}/12 bóng LED mô hình.`;
  }

  const challengePassed = bulbsLitCount >= 10 && cpEfficiencyPct >= 34;

  return {
    sweptPowerW: Number(sweptPowerW.toFixed(2)),
    cpEfficiencyPct: Number(cpEfficiencyPct.toFixed(1)),
    electricalPowerW: Number(electricalPowerW.toFixed(2)),
    rotorRpm: Number(rotorRpm.toFixed(0)),
    generatorVoltageV: Number(generatorVoltageV.toFixed(2)),
    bulbsLitCount,
    statusVi,
    challengePassed,
  };
}

/* ============================================================================
 * STEM PRACTICAL KIT 05 — Xe Thế Năng Dây Cót & Đường Dốc (Elastic Racer Kit)
 * ==========================================================================*/
export interface ElasticRacerParams {
  springK: number; // 20 - 140 N/m (twisted rubber band stiffness)
  stretchCm: number; // 5 - 35 cm wind-up deflection
  massKg: number; // 0.3 - 2.5 kg chassis + payload
  rampDeg: number; // 0 - 25 degrees incline
  frictionCoeff: number; // 0.02 - 0.45 wheel/surface rolling & tire grip
}

export interface ElasticRacerResult {
  storedElasticEnergyJ: number;
  maxDriveForceN: number;
  tractionLimitN: number;
  wheelSlipped: boolean;
  effectiveEnergyJ: number;
  travelDistanceM: number;
  peakSpeedMs: number;
  potentialSharePct: number;
  frictionHeatPct: number;
  diagnosisVi: string;
  challengePassed: boolean;
}

export function evaluateElasticRacer(params: ElasticRacerParams): ElasticRacerResult {
  const k = Math.max(10, Math.min(200, params.springK));
  const xM = Math.max(0.02, Math.min(0.65, params.stretchCm / 100));
  const m = Math.max(0.2, Math.min(4, params.massKg));
  const rad = (Math.max(0, Math.min(30, params.rampDeg)) * Math.PI) / 180;
  const mu = Math.max(0.01, Math.min(0.6, params.frictionCoeff));

  const storedElasticEnergyJ = 0.5 * k * xM * xM;
  // Mechanical wheel-to-axle gear ratio (7.5:1) converts spring tension into ground traction force
  const maxDriveForceN = (k * xM) / 7.5;
  const normalForceN = m * STANDARD_GRAVITY * Math.cos(rad);
  // Rubber wheel static grip against ramp surface
  const tireGripMu = Math.max(0.16, Math.min(0.85, mu * 2.2 + 0.14));
  const tractionLimitN = tireGripMu * normalForceN;

  const wheelSlipped = maxDriveForceN > tractionLimitN * 1.25;
  const slipRetention = wheelSlipped ? Math.max(0.42, (tractionLimitN * 1.25) / maxDriveForceN) : 0.94;
  const effectiveEnergyJ = storedElasticEnergyJ * slipRetention;

  const rollingLossN = mu * normalForceN * 0.22;
  const gravityClimbN = m * STANDARD_GRAVITY * Math.sin(rad);
  const resistingForceN = Math.max(0.25, rollingLossN + gravityClimbN);

  const travelDistanceM = effectiveEnergyJ / resistingForceN;
  const peakSpeedMs = Math.sqrt((2 * effectiveEnergyJ) / m);

  const climbedHeight = travelDistanceM * Math.sin(rad);
  const climbedPotentialJ = m * STANDARD_GRAVITY * climbedHeight;
  const potentialSharePct = Math.round(Math.min(100, (climbedPotentialJ / Math.max(0.01, storedElasticEnergyJ)) * 100));
  const frictionHeatPct = Math.max(0, 100 - potentialSharePct);

  let diagnosisVi = "";
  if (wheelSlipped) {
    diagnosisVi = `Bánh xe bị trượt tại chỗ! Lực kéo tiếp xúc tại bánh (${maxDriveForceN.toFixed(1)} N) lớn hơn độ bám tối đa (${tractionLimitN.toFixed(1)} N). Hãy tăng nhẹ khối lượng đè trục hoặc chọn mặt đường nhám hơn.`;
  } else if (params.rampDeg >= 15 && travelDistanceM < 4) {
    diagnosisVi = `Dốc ${params.rampDeg}° khá cao khiến phần lớn thế năng đàn hồi (${storedElasticEnergyJ.toFixed(2)} J) phải thắng trọng lực m·g·sinθ. Hãy tăng độ giãn dây chun để leo xa hơn!`;
  } else {
    diagnosisVi = `Thế năng đàn hồi ${storedElasticEnergyJ.toFixed(2)} J chuyển hóa mượt thành động năng giúp xe đạt ${peakSpeedMs.toFixed(2)} m/s và đi được ${travelDistanceM.toFixed(2)} m.`;
  }

  // Challenge target: carry >= 0.8 kg up >= 10 deg ramp at least 4.5 m without wheel slip
  const challengePassed =
    !wheelSlipped && params.massKg >= 0.8 && params.rampDeg >= 10 && travelDistanceM >= 4.5;

  return {
    storedElasticEnergyJ: Number(storedElasticEnergyJ.toFixed(3)),
    maxDriveForceN: Number(maxDriveForceN.toFixed(2)),
    tractionLimitN: Number(tractionLimitN.toFixed(2)),
    wheelSlipped,
    effectiveEnergyJ: Number(effectiveEnergyJ.toFixed(3)),
    travelDistanceM: Number(travelDistanceM.toFixed(2)),
    peakSpeedMs: Number(peakSpeedMs.toFixed(2)),
    potentialSharePct,
    frictionHeatPct,
    diagnosisVi,
    challengePassed,
  };
}

/* ============================================================================
 * STEM PRACTICAL KIT 06 — Nhà Kính Thông Minh Quang Hợp (Smart Greenhouse)
 * ==========================================================================*/
export type SpectrumMode = "full-white" | "purple-grow" | "green-only";

export interface SmartGreenhouseParams {
  lightPct: number; // 10 - 100 % LED brightness
  spectrumMode: SpectrumMode;
  co2Ppm: number; // 200 - 1400 ppm
  tempC: number; // 10 - 46 °C
}

export interface SmartGreenhouseResult {
  photosynthesisRate: number; // mg CO2 / dm^2*h
  efficiencyPct: number; // 0 - 100 %
  o2BubblesPerMin: number;
  heatStress: boolean;
  greenReflected: boolean;
  diagnosisVi: string;
  challengePassed: boolean;
}

export function evaluateSmartGreenhouse(params: SmartGreenhouseParams): SmartGreenhouseResult {
  const lightFactor = Math.min(1.0, Math.sqrt(Math.max(0, params.lightPct) / 100));
  const spectrumGain =
    params.spectrumMode === "purple-grow"
      ? 1.0
      : params.spectrumMode === "full-white"
      ? 0.86
      : 0.14; // Chlorophyll a & b reflect green wavelengths (~520-560nm)!

  // Enzymatic temperature curve peaks near 27°C; shuts stomata above 37°C
  const tempOpt = Math.exp(-Math.pow((params.tempC - 27) / 10.5, 2));
  const heatPenalty = params.tempC > 37 ? Math.max(0.15, 1 - (params.tempC - 37) * 0.1) : 1.0;

  // CO2 Michaelis-Menten response above compensation threshold (~100 ppm)
  const effectiveCo2 = Math.max(0, params.co2Ppm - 100);
  const co2Factor = effectiveCo2 / (effectiveCo2 + 280);

  const normalizedRate = lightFactor * spectrumGain * tempOpt * heatPenalty * co2Factor;
  const maxTheoreticalRef = 1.0 * 1.0 * 1.0 * (1300 / 1580);
  const efficiencyPct = Math.min(100, (normalizedRate / maxTheoreticalRef) * 100);
  const photosynthesisRate = normalizedRate * 32; // up to ~28 mg CO2 / dm^2*h
  const o2BubblesPerMin = Math.round(photosynthesisRate * 2.4);

  const heatStress = params.tempC > 36;
  const greenReflected = params.spectrumMode === "green-only";

  let diagnosisVi = "";
  if (greenReflected) {
    diagnosisVi =
      "Ánh sáng lục bị diệp lục phản xạ gần như hoàn toàn (đó là lý do lá cây có màu xanh lục)! Đổi sang phổ Tím/Đỏ-Xanh hoặc Trắng toàn phổ để diệp lục hấp thụ mạnh.";
  } else if (heatStress) {
    diagnosisVi = `Nhiệt độ ${params.tempC}°C quá cao gây stress nhiệt: khí khổng lá đóng lại để tránh mất nước và enzyme RuBisCO suy giảm mạnh!`;
  } else if (params.co2Ppm < 320) {
    diagnosisVi =
      "Nồng độ CO₂ thấp đang trở thành nhân tố giới hạn pha tối chu trình Calvin dù đèn đã sáng mạnh.";
  } else {
    diagnosisVi = `Quang hợp cân bằng tối ưu! Lá hấp thụ phổ Đỏ–Xanh cùng ${params.co2Ppm} ppm CO₂ tạo tốc độ ${photosynthesisRate.toFixed(1)} mg CO₂/dm²·h (${o2BubblesPerMin} bọt O₂/phút).`;
  }

  const challengePassed = !heatStress && !greenReflected && efficiencyPct >= 82;

  return {
    photosynthesisRate: Number(photosynthesisRate.toFixed(2)),
    efficiencyPct: Number(efficiencyPct.toFixed(1)),
    o2BubblesPerMin,
    heatStress,
    greenReflected,
    diagnosisVi,
    challengePassed,
  };
}

/* ============================================================================
 * STEM PRACTICAL KIT 07 — Kính Tiềm Vọng & Thiên Văn Khúc Xạ (Optical Bench)
 * ==========================================================================*/
export type OpticalMode = "telescope" | "periscope";

export interface OpticalInstrumentParams {
  mode: OpticalMode;
  fObjCm: number; // 20 - 120 cm
  fEyeCm: number; // 2 - 15 cm
  mirrorDeg: number; // 35 - 55 degrees (45° ideal for 90° reflection)
}

export interface OpticalInstrumentResult {
  magnification: number;
  tubeLengthCm: number;
  beamDeflectionErrorDeg: number;
  alignmentPct: number;
  imageQualityVi: string;
  diagnosisVi: string;
  challengePassed: boolean;
}

export function evaluateOpticalInstrument(params: OpticalInstrumentParams): OpticalInstrumentResult {
  const f1 = Math.max(15, params.fObjCm);
  const f2 = Math.max(2, params.fEyeCm);
  const mirrorError = Math.abs(params.mirrorDeg - 45);
  const beamDeflectionErrorDeg = mirrorError * 2; // Reflected ray shifts by 2*deltaTheta

  const magnification = params.mode === "telescope" ? f1 / f2 : 1.0;
  const tubeLengthCm = params.mode === "telescope" ? f1 + f2 : 48;
  const alignmentPct = Math.max(10, Math.min(100, 100 - beamDeflectionErrorDeg * 4.5));

  const imageQualityVi =
    alignmentPct >= 95
      ? params.mode === "telescope"
        ? `Ảnh sắc nét · Độ bội giác G = ${magnification.toFixed(1)}×`
        : "Ảnh thẳng chiều rõ nét qua cặp gương 45°"
      : "Tia sáng lệch khỏi thị kính!";

  let diagnosisVi = "";
  if (params.mode === "periscope" && mirrorError > 1) {
    diagnosisVi = `Khi nghiêng gương ${params.mirrorDeg}° (lệch ${mirrorError}° khỏi chuẩn 45°), định luật phản xạ i = i' làm tia ló bị lệch ${beamDeflectionErrorDeg}° không đi song song vào mắt người quan sát!`;
  } else if (params.mode === "telescope" && magnification < 10) {
    diagnosisVi = `Độ bội giác G = f₁/f₂ = ${magnification.toFixed(1)}× còn nhỏ. Hãy tăng tiêu cự vật kính f₁ hoặc chọn thị kính f₂ ngắn hơn để phóng đại vật ở xa!`;
  } else {
    diagnosisVi =
      params.mode === "telescope"
        ? `Hệ kính Kepler hội tụ chuẩn: tiêu điểm vật kính trùng tiêu điểm thị kính (L = ${tubeLengthCm} cm) cho G = ${magnification.toFixed(1)}×.`
        : "Hai gương phẳng song song đặt đúng góc 45° phản xạ toàn phần ánh sáng qua hai góc vuông 90° giúp nhìn vượt vật cản.";
  }

  const challengePassed =
    params.mode === "telescope"
      ? magnification >= 15 && alignmentPct >= 95
      : alignmentPct >= 98;

  return {
    magnification: Number(magnification.toFixed(1)),
    tubeLengthCm: Number(tubeLengthCm.toFixed(1)),
    beamDeflectionErrorDeg: Number(beamDeflectionErrorDeg.toFixed(1)),
    alignmentPct: Number(alignmentPct.toFixed(0)),
    imageQualityVi,
    diagnosisVi,
    challengePassed,
  };
}

/* ============================================================================
 * STEM PRACTICAL KIT 08 — Mạch Báo Cháy Nhiệt Điện Trở NTC & Rơ-le Tự Động
 * ==========================================================================*/
export interface ThermistorAlarmParams {
  tempC: number; // 20 - 110 °C
  supplyV: number; // 5 - 12 V
  rRefKOhm: number; // 1 - 12 kOhm fixed divider resistor
  betaK: number; // 2800 - 4200 K NTC Beta constant
}

export interface ThermistorAlarmResult {
  rNtcKOhm: number;
  vOutV: number;
  thresholdV: number;
  tripTempC: number;
  alarmActive: boolean;
  diagnosisVi: string;
  challengePassed: boolean;
}

export function evaluateThermistorAlarm(params: ThermistorAlarmParams): ThermistorAlarmResult {
  const Tkelvin = params.tempC + 273.15;
  const T0 = 298.15; // 25°C reference
  const R0 = 10; // 10 kOhm @ 25°C
  const beta = Math.max(2000, Math.min(5000, params.betaK));
  const rRef = Math.max(0.5, params.rRefKOhm);

  const rNtcKOhm = R0 * Math.exp(beta * (1 / Tkelvin - 1 / T0));
  const vOutV = params.supplyV * (rRef / (rNtcKOhm + rRef));
  const thresholdV = params.supplyV * 0.6;
  const alarmActive = vOutV >= thresholdV;

  // Solve trip temperature where Vout = 0.6*U => Rntc(T_trip) = (2/3)*Rref
  const rTarget = ((1 - 0.6) / 0.6) * rRef; // (0.4/0.6)*Rref = 0.667*Rref
  const invTtrip = 1 / T0 + Math.log(rTarget / R0) / beta;
  const tripTempC = 1 / invTtrip - 273.15;

  let diagnosisVi = "";
  if (tripTempC < 45) {
    diagnosisVi = `Ngưỡng kích hoạt chỉ ở ${tripTempC.toFixed(1)}°C — quá nhạy! Vào ngày nắng nóng chuông sẽ báo cháy giả. Hãy giảm giá trị điện trở chia áp R_ref!`;
  } else if (tripTempC > 85) {
    diagnosisVi = `Ngưỡng kích hoạt tận ${tripTempC.toFixed(1)}°C — quá trễ! Hãy tăng R_ref để điện áp V_out vượt ngưỡng 60%·U sớm hơn trong khoảng an toàn 58–75°C.`;
  } else {
    diagnosisVi = alarmActive
      ? `CHUÔNG BÁO ĐANG KÊU! Nhiệt độ ${params.tempC}°C làm NTC giảm còn ${rNtcKOhm.toFixed(2)} kΩ ⇒ V_out = ${vOutV.toFixed(2)} V ≥ ${thresholdV.toFixed(2)} V hút cuộn Rơ-le!`
      : `Mạch canh gác ổn định (ngưỡng kích hoạt ${tripTempC.toFixed(1)}°C). Tăng nhiệt độ thử vượt ngưỡng để kiểm tra rơ-le hú còi!`;
  }

  const challengePassed = tripTempC >= 58 && tripTempC <= 75 && alarmActive;

  return {
    rNtcKOhm: Number(rNtcKOhm.toFixed(2)),
    vOutV: Number(vOutV.toFixed(2)),
    thresholdV: Number(thresholdV.toFixed(2)),
    tripTempC: Number(tripTempC.toFixed(1)),
    alarmActive,
    diagnosisVi,
    challengePassed,
  };
}

/* ============================================================================
 * STEM PRACTICAL KIT 09 — Bể Nhúng Lực Đẩy Archimedes & Cân Lực Kế Thực Hành
 * ==========================================================================*/
export type ArchimedesObjectMaterial = "pine" | "ice" | "aluminum" | "iron" | "copper";
export type ArchimedesFluidType = "water" | "seawater" | "oil" | "brine";

export const ARCHIMEDES_MATERIALS: Record<
  ArchimedesObjectMaterial,
  { nameVi: string; densityKgM3: number; color: string }
> = {
  pine: { nameVi: "Gỗ thông", densityKgM3: 650, color: "#D7A96B" },
  ice: { nameVi: "Nước đá", densityKgM3: 917, color: "#BCE3FA" },
  aluminum: { nameVi: "Nhôm", densityKgM3: 2700, color: "#CBD5E1" },
  iron: { nameVi: "Sắt rèn", densityKgM3: 7870, color: "#64748B" },
  copper: { nameVi: "Đồng đỏ", densityKgM3: 8960, color: "#C87D55" },
};

export const ARCHIMEDES_FLUIDS: Record<
  ArchimedesFluidType,
  { nameVi: string; densityKgM3: number; colorHex: string }
> = {
  water: { nameVi: "Nước ngọt", densityKgM3: 1000, colorHex: "#67B7DC" },
  seawater: { nameVi: "Nước biển mặn", densityKgM3: 1030, colorHex: "#3C8DAD" },
  oil: { nameVi: "Dầu thực vật", densityKgM3: 800, colorHex: "#E8C56B" },
  brine: { nameVi: "Nước muối bão hòa", densityKgM3: 1200, colorHex: "#559FB8" },
};

export interface BuoyancyCraneParams {
  material: ArchimedesObjectMaterial;
  fluid: ArchimedesFluidType;
  volumeDm3: number; // 0.5 - 5.0 dm^3 (Liters)
  immersionPct: number; // 0 - 100 % lowered into tank
}

export interface BuoyancyCraneResult {
  weightN: number;
  buoyantForceN: number;
  maxBuoyantN: number;
  dynamometerReadingN: number;
  displacedMl: number;
  floatsNaturally: boolean;
  naturalSubmergedPct: number;
  stateLabelVi: string;
  explanationVi: string;
  challengePassed: boolean;
}

export function evaluateBuoyancyCrane(params: BuoyancyCraneParams): BuoyancyCraneResult {
  const obj = ARCHIMEDES_MATERIALS[params.material];
  const fl = ARCHIMEDES_FLUIDS[params.fluid];
  const volM3 = Math.max(0.0005, params.volumeDm3 / 1000);
  const weightN = obj.densityKgM3 * volM3 * STANDARD_GRAVITY;
  const maxBuoyantN = fl.densityKgM3 * volM3 * STANDARD_GRAVITY;

  const floatsNaturally = obj.densityKgM3 < fl.densityKgM3;
  const naturalSubmergedPct = floatsNaturally ? (obj.densityKgM3 / fl.densityKgM3) * 100 : 100;

  // If object floats naturally once crane drops past equilibrium depth, tension becomes 0 and submerged cap stops at naturalSubmergedPct
  const effectiveImmersion = floatsNaturally
    ? Math.min(params.immersionPct, naturalSubmergedPct)
    : params.immersionPct;

  const submergedFrac = Math.max(0, Math.min(1, effectiveImmersion / 100));
  const buoyantForceN = maxBuoyantN * submergedFrac;
  const dynamometerReadingN = Math.max(0, weightN - buoyantForceN);
  const displacedMl = Math.round(params.volumeDm3 * 1000 * submergedFrac);

  let stateLabelVi = "Đang treo trong không khí";
  if (params.immersionPct === 0) stateLabelVi = "Đang treo ngoài không khí (F_A = 0)";
  else if (floatsNaturally && params.immersionPct >= naturalSubmergedPct - 0.5) stateLabelVi = "Vật NỔI tự do (Dây lực kế chùng về 0 N)";
  else if (floatsNaturally) stateLabelVi = "Đang hạ dần vào chất lỏng";
  else if (params.immersionPct >= 99) stateLabelVi = "Chìm hoàn toàn xuống bể (P > F_A max)";
  else stateLabelVi = "Đang nhúng một phần (Lực kế giảm dần)";

  const explanationVi =
    floatsNaturally && params.immersionPct >= naturalSubmergedPct - 0.5
      ? `${obj.nameVi} (${obj.densityKgM3} kg/m³) nhẹ hơn ${fl.nameVi} (${fl.densityKgM3} kg/m³) nên tự nổi cân bằng ở mức ${naturalSubmergedPct.toFixed(1)}% thể tích, lực đẩy F_A = ${buoyantForceN.toFixed(2)} N bằng đúng trọng lượng P!`
      : `Lực đẩy Archimedes F_A = d_lỏng · V_chìm = ${buoyantForceN.toFixed(2)} N đẩy hướng lên, giúp số chỉ lực kế giảm từ ${weightN.toFixed(2)} N xuống còn ${dynamometerReadingN.toFixed(2)} N (Nước tràn ra: ${displacedMl} mL).`;

  // Challenge: calibrate a dense metal block (or floating setup) displacing >= 2000 mL while observing reduced scale force or full float
  const challengePassed = displacedMl >= 2000 && buoyantForceN >= 19.0;

  return {
    weightN: Number(weightN.toFixed(2)),
    buoyantForceN: Number(buoyantForceN.toFixed(2)),
    maxBuoyantN: Number(maxBuoyantN.toFixed(2)),
    dynamometerReadingN: Number(dynamometerReadingN.toFixed(2)),
    displacedMl,
    floatsNaturally,
    naturalSubmergedPct: Number(naturalSubmergedPct.toFixed(1)),
    stateLabelVi,
    explanationVi,
    challengePassed,
  };
}

/* ============================================================================
 * STEM PRACTICAL KIT 10 — Bàn Thực Hành Cân Đòn Bẩy & Treo Quả Cân
 * ==========================================================================*/
export interface LeverWorkbenchParams {
  leftMassG: number; // 100 - 2000 g
  leftArmCm: number; // 10 - 60 cm
  rightMassG: number; // 100 - 2000 g
  rightArmCm: number; // 10 - 60 cm
}

export interface LeverWorkbenchResult {
  leftForceN: number;
  rightForceN: number;
  leftTorqueNm: number;
  rightTorqueNm: number;
  netTorqueNm: number;
  tiltDeg: number; // negative = left dips down; positive = right dips down
  balanced: boolean;
  mechanicalAdvantage: number;
  diagnosisVi: string;
  challengePassed: boolean;
}

export function evaluateLeverWorkbench(params: LeverWorkbenchParams): LeverWorkbenchResult {
  const mL = Math.max(0.05, params.leftMassG / 1000);
  const mR = Math.max(0.05, params.rightMassG / 1000);
  const dL = Math.max(0.05, params.leftArmCm / 100);
  const dR = Math.max(0.05, params.rightArmCm / 100);

  const leftForceN = mL * STANDARD_GRAVITY;
  const rightForceN = mR * STANDARD_GRAVITY;
  const leftTorqueNm = leftForceN * dL;
  const rightTorqueNm = rightForceN * dR;
  const netTorqueNm = rightTorqueNm - leftTorqueNm;

  const balanced = Math.abs(netTorqueNm) <= 0.04;
  const tiltDeg = balanced ? 0 : Math.max(-18, Math.min(18, netTorqueNm * 6.5));
  const mechanicalAdvantage = dL / dR;

  let diagnosisVi = "";
  if (balanced) {
    diagnosisVi = `CÂN BẰNG HOÀN HẢO! Mô-men trái (${leftTorqueNm.toFixed(2)} N·m) bằng mô-men phải (${rightTorqueNm.toFixed(2)} N·m). ${
      params.rightMassG > params.leftMassG
        ? `Cánh tay đòn dài hơn (${mechanicalAdvantage.toFixed(2)}×) giúp quả cân nhỏ nâng được tải nặng gấp ${mechanicalAdvantage.toFixed(2)} lần!`
        : "Hai bên tạo ngẫu lực cân đối qua điểm tựa O."
    }`;
  } else if (netTorqueNm < 0) {
    const neededRightCm = (leftTorqueNm / rightForceN) * 100;
    diagnosisVi = `Đòn bẩy nghiêng về BÊN TRÁI (M_trái = ${leftTorqueNm.toFixed(2)} > M_phải = ${rightTorqueNm.toFixed(2)} N·m). Để cân bằng, hãy dịch quả cân phải ra khoảng ${neededRightCm.toFixed(0)} cm hoặc giảm khoảng cách bên trái.`;
  } else {
    const neededLeftCm = (rightTorqueNm / leftForceN) * 100;
    diagnosisVi = `Đòn bẩy nghiêng về BÊN PHẢI (M_phải = ${rightTorqueNm.toFixed(2)} > M_trái = ${leftTorqueNm.toFixed(2)} N·m). Để cân bằng, hãy dịch quả cân trái ra ${neededLeftCm.toFixed(0)} cm!`;
  }

  // Challenge: balance a heavy >= 1200g right load using a lighter left weight <= 500g (mechanical advantage >= 2.4x)
  const challengePassed =
    balanced && params.rightMassG >= 1200 && params.leftMassG <= 500 && mechanicalAdvantage >= 2.4;

  return {
    leftForceN: Number(leftForceN.toFixed(2)),
    rightForceN: Number(rightForceN.toFixed(2)),
    leftTorqueNm: Number(leftTorqueNm.toFixed(2)),
    rightTorqueNm: Number(rightTorqueNm.toFixed(2)),
    netTorqueNm: Number(netTorqueNm.toFixed(2)),
    tiltDeg: Number(tiltDeg.toFixed(1)),
    balanced,
    mechanicalAdvantage: Number(mechanicalAdvantage.toFixed(2)),
    diagnosisVi,
    challengePassed,
  };
}

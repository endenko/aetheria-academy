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

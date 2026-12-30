export { PERIODIC_ELEMENTS, getElementBySymbol, getElementByNumber } from "./elements";
export type { ChemicalElement, ElementCategory, MatterState } from "./elements";
export { PARAMETRIC_CHEMISTRY_MODELS, evaluateParametricChemistry } from "./parametric";
export type { ParametricChemistrySpec, ChemistryVisualKind } from "./parametric";

/* ============================================================================
 * Molar Mass Calculator (strictly verified IUPAC atomic weights / textbook integer mode)
 * ==========================================================================*/
const STANDARD_ATOMIC_MASSES: Record<string, number> = {
  H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20,
  Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40,
  Fe: 56, Cu: 64, Zn: 65, Ag: 108, Ba: 137, Br: 80, I: 127, Mn: 55, Cr: 52, Pb: 207,
};

export function parseChemicalFormula(formula: string): Record<string, number> {
  const counts: Record<string, number> = {};
  const clean = formula.replace(/\s+/g, "");
  // Supports parentheses like Ca(OH)2 and element counts like H2O, CO2, Fe2(SO4)3
  const expand = (str: string, mult: number) => {
    let i = 0;
    while (i < str.length) {
      if (str[i] === "(") {
        let depth = 1;
        let j = i + 1;
        while (j < str.length && depth > 0) {
          if (str[j] === "(") depth++;
          else if (str[j] === ")") depth--;
          j++;
        }
        const inner = str.slice(i + 1, j - 1);
        let numStr = "";
        while (j < str.length && /\d/.test(str[j])) {
          numStr += str[j++];
        }
        const groupMult = numStr ? Number(numStr) : 1;
        expand(inner, mult * groupMult);
        i = j;
      } else if (/[A-Z]/.test(str[i])) {
        let sym = str[i++];
        while (i < str.length && /[a-z]/.test(str[i])) {
          sym += str[i++];
        }
        let numStr = "";
        while (i < str.length && /\d/.test(str[i])) {
          numStr += str[i++];
        }
        const count = numStr ? Number(numStr) : 1;
        counts[sym] = (counts[sym] ?? 0) + count * mult;
      } else {
        i++;
      }
    }
  };
  expand(clean, 1);
  return counts;
}

export function calculateMolarMass(formula: string): {
  molarMass: number;
  composition: Array<{ symbol: string; count: number; atomicMass: number; subtotal: number }>;
  valid: boolean;
} {
  const counts = parseChemicalFormula(formula);
  const entries = Object.entries(counts);
  if (entries.length === 0) return { molarMass: 0, composition: [], valid: false };
  let total = 0;
  const composition = [];
  for (const [symbol, count] of entries) {
    const atomicMass = STANDARD_ATOMIC_MASSES[symbol];
    if (atomicMass === undefined) {
      return { molarMass: 0, composition: [], valid: false };
    }
    const subtotal = atomicMass * count;
    total += subtotal;
    composition.push({ symbol, count, atomicMass, subtotal });
  }
  return { molarMass: Number(total.toFixed(2)), composition, valid: true };
}

/* ============================================================================
 * Interactive pH Scale & Indicator System (CHE14)
 * ==========================================================================*/
export type IndicatorId = "universal" | "litmus" | "phenolphthalein" | "red-cabbage";

export interface PhSample {
  id: string;
  nameVi: string;
  ph: number;
  descriptionVi: string;
}

export const PH_SAMPLES: PhSample[] = [
  { id: "lemon", nameVi: "Nước chanh", ph: 2.2, descriptionVi: "Chứa axit citric tự nhiên, vị chua rõ rệt." },
  { id: "vinegar", nameVi: "Giấm ăn", ph: 3.0, descriptionVi: "Dung dịch axit axetic loãng ~5%." },
  { id: "milk", nameVi: "Sữa tươi", ph: 6.6, descriptionVi: "Hơi axit nhẹ do chứa một lượng nhỏ axit lactic." },
  { id: "water", nameVi: "Nước cất tinh khiết", ph: 7.0, descriptionVi: "Môi trường trung tính ở 25 °C ([H⁺] = [OH⁻] = 10⁻⁷ M)." },
  { id: "baking-soda", nameVi: "Dung dịch muối nở (NaHCO₃)", ph: 8.3, descriptionVi: "Môi trường bazơ nhẹ, an toàn trong nấu ăn." },
  { id: "soap", nameVi: "Dung dịch xà phòng", ph: 10.5, descriptionVi: "Môi trường kiềm giúp nhũ hóa chất béo." },
];

export const PH_INDICATORS: Record<
  IndicatorId,
  { nameVi: string; transitionNoteVi: string; getColor: (ph: number) => string; getColorNameVi: (ph: number) => string }
> = {
  universal: {
    nameVi: "Chất chỉ thị vạn năng",
    transitionNoteVi: "Chuyển dải màu liên tục từ đỏ (axit mạnh) → vàng → lục (trung tính pH 7) → lam → tím (bazơ mạnh).",
    getColor: (ph) => {
      if (ph < 2) return "#D62828";
      if (ph < 4) return "#F77F00";
      if (ph < 6) return "#F4C430";
      if (ph <= 7.5) return "#4CAF50";
      if (ph < 9.5) return "#2A9D8F";
      if (ph < 11.5) return "#3A6EA5";
      return "#6A4C93";
    },
    getColorNameVi: (ph) => {
      if (ph < 2) return "Đỏ đậm (Axit mạnh)";
      if (ph < 4) return "Cam (Axit vừa)";
      if (ph < 6) return "Vàng (Axit yếu)";
      if (ph <= 7.5) return "Xanh lục (Trung tính)";
      if (ph < 9.5) return "Xanh ngọc (Bazơ yếu)";
      if (ph < 11.5) return "Xanh lam (Bazơ vừa)";
      return "Tím đậm (Bazơ mạnh)";
    },
  },
  litmus: {
    nameVi: "Giấy quỳ tím",
    transitionNoteVi: "Chuyển đỏ khi pH < 4.5, giữ tím quanh trung tính và chuyển xanh lam khi pH > 8.3.",
    getColor: (ph) => (ph < 5.5 ? "#D94E5A" : ph <= 8.2 ? "#8E6BA8" : "#3B74B8"),
    getColorNameVi: (ph) => (ph < 5.5 ? "Đỏ (Axit)" : ph <= 8.2 ? "Tím (Trung tính)" : "Xanh lam (Bazơ)"),
  },
  phenolphthalein: {
    nameVi: "Phenolphthalein",
    transitionNoteVi: "Không màu khi pH < 8.2; chuyển sang hồng cánh sen tươi trong môi trường bazơ (pH ≥ 8.2).",
    getColor: (ph) => (ph < 8.2 ? "#EDF3F7" : ph < 10 ? "#F28CB1" : "#D63384"),
    getColorNameVi: (ph) => (ph < 8.2 ? "Không màu" : ph < 10 ? "Hồng nhạt" : "Hồng đậm (Bazơ)"),
  },
  "red-cabbage": {
    nameVi: "Nước ép bắp cải tím (Anthocyanin)",
    transitionNoteVi: "Chất chỉ thị tự nhiên chuyển hồng đỏ trong axit, tím ở trung tính và xanh lục–vàng trong kiềm.",
    getColor: (ph) => {
      if (ph < 3.5) return "#E03E6A";
      if (ph < 6) return "#A64CA6";
      if (ph <= 7.8) return "#6C5CE7";
      if (ph < 10.5) return "#00A896";
      return "#C9B92B";
    },
    getColorNameVi: (ph) => {
      if (ph < 3.5) return "Hồng đỏ";
      if (ph < 6) return "Tím hồng";
      if (ph <= 7.8) return "Tím lam";
      if (ph < 10.5) return "Xanh lục lam";
      return "Vàng lục";
    },
  },
};

export function evaluatePhState(ph: number, indicator: IndicatorId) {
  const clamped = Math.max(0, Math.min(14, ph));
  const pOH = 14 - clamped;
  const hConc = Math.pow(10, -clamped);
  const ohConc = Math.pow(10, -pOH);
  const regionVi =
    clamped < 6.8 ? "Môi trường Axit" : clamped > 7.2 ? "Môi trường Bazơ (Kiềm)" : "Môi trường Trung tính";
  const ind = PH_INDICATORS[indicator];
  // Visual ratio of H+ vs OH- ions (16 illustrative particles)
  const hParticles = Math.max(1, Math.min(15, Math.round(((14 - clamped) / 14) * 16)));
  const ohParticles = 16 - hParticles;
  return {
    ph: Number(clamped.toFixed(1)),
    pOH: Number(pOH.toFixed(1)),
    hConc,
    ohConc,
    regionVi,
    colorHex: ind.getColor(clamped),
    colorNameVi: ind.getColorNameVi(clamped),
    transitionNoteVi: ind.transitionNoteVi,
    hParticles,
    ohParticles,
  };
}

/* ============================================================================
 * Chemical Equation Balancer (CHE08)
 * ==========================================================================*/
export interface ChemicalEquationItem {
  id: string;
  titleVi: string;
  reactants: Array<{ formula: string; nameVi: string }>;
  products: Array<{ formula: string; nameVi: string }>;
  solutionCoefficients: number[];
  explanationVi: string;
}

export const CHEMICAL_EQUATIONS: ChemicalEquationItem[] = [
  {
    id: "eq-water",
    titleVi: "Tổng hợp nước từ khí Hydro và Oxi",
    reactants: [
      { formula: "H2", nameVi: "Khí Hydro" },
      { formula: "O2", nameVi: "Khí Oxi" },
    ],
    products: [{ formula: "H2O", nameVi: "Nước" }],
    solutionCoefficients: [2, 1, 2],
    explanationVi: "2 phân tử H₂ (4 nguyên tử H) kết hợp 1 phân tử O₂ (2 nguyên tử O) tạo thành 2 phân tử H₂O.",
  },
  {
    id: "eq-ammonia",
    titleVi: "Tổng hợp Amoniac (Quy trình Haber)",
    reactants: [
      { formula: "N2", nameVi: "Khí Nitơ" },
      { formula: "H2", nameVi: "Khí Hydro" },
    ],
    products: [{ formula: "NH3", nameVi: "Amoniac" }],
    solutionCoefficients: [1, 3, 2],
    explanationVi: "1 phân tử N₂ và 3 phân tử H₂ tạo ra 2 phân tử NH₃ (bảo toàn 2 N và 6 H).",
  },
  {
    id: "eq-methane",
    titleVi: "Đốt cháy hoàn toàn khí Metan",
    reactants: [
      { formula: "CH4", nameVi: "Metan" },
      { formula: "O2", nameVi: "Khí Oxi" },
    ],
    products: [
      { formula: "CO2", nameVi: "Cacbon đioxit" },
      { formula: "H2O", nameVi: "Nước" },
    ],
    solutionCoefficients: [1, 2, 1, 2],
    explanationVi: "1 C, 4 H và 4 O được bảo toàn ở cả hai vế: CH₄ + 2O₂ → CO₂ + 2H₂O.",
  },
  {
    id: "eq-neutralization",
    titleVi: "Trung hòa axit – bazơ tạo muối ăn và nước",
    reactants: [
      { formula: "HCl", nameVi: "Axit clohiđric" },
      { formula: "NaOH", nameVi: "Natri hiđroxit" },
    ],
    products: [
      { formula: "NaCl", nameVi: "Natri clorua" },
      { formula: "H2O", nameVi: "Nước" },
    ],
    solutionCoefficients: [1, 1, 1, 1],
    explanationVi: "Mỗi nguyên tố H, Cl, Na, O đều cân bằng ngay với hệ số 1:1:1:1.",
  },
  {
    id: "eq-iron-oxide",
    titleVi: "Oxi hóa sắt tạo sắt(III) oxit",
    reactants: [
      { formula: "Fe", nameVi: "Sắt" },
      { formula: "O2", nameVi: "Khí Oxi" },
    ],
    products: [{ formula: "Fe2O3", nameVi: "Sắt(III) oxit" }],
    solutionCoefficients: [4, 3, 2],
    explanationVi: "4 nguyên tử Fe kết hợp 3 phân tử O₂ (6 O) tạo thành 2 đơn vị Fe₂O₃.",
  },
];

export function evaluateEquationBalance(
  equation: ChemicalEquationItem,
  coefficients: number[]
) {
  const leftCounts: Record<string, number> = {};
  const rightCounts: Record<string, number> = {};

  equation.reactants.forEach((r, idx) => {
    const c = Math.max(0, coefficients[idx] ?? 1);
    const parsed = parseChemicalFormula(r.formula);
    for (const [el, n] of Object.entries(parsed)) {
      leftCounts[el] = (leftCounts[el] ?? 0) + n * c;
    }
  });

  equation.products.forEach((p, idx) => {
    const c = Math.max(0, coefficients[equation.reactants.length + idx] ?? 1);
    const parsed = parseChemicalFormula(p.formula);
    for (const [el, n] of Object.entries(parsed)) {
      rightCounts[el] = (rightCounts[el] ?? 0) + n * c;
    }
  });

  const elements = Array.from(new Set([...Object.keys(leftCounts), ...Object.keys(rightCounts)]));
  const rows = elements.map((symbol) => {
    const left = leftCounts[symbol] ?? 0;
    const right = rightCounts[symbol] ?? 0;
    return { symbol, left, right, balanced: left === right && left > 0 };
  });

  const allPositive = coefficients.every((c) => Number.isInteger(c) && c >= 1);
  const isBalanced = allPositive && rows.length > 0 && rows.every((r) => r.balanced);
  return { rows, isBalanced };
}

/* ============================================================================
 * Molecular Builder (CHE07)
 * ==========================================================================*/
export interface MoleculeTemplate {
  id: string;
  formula: string;
  nameVi: string;
  geometryVi: string;
  bondAngleDeg: number | null;
  polarityVi: string;
  atoms: Array<{ id: string; element: string; x: number; y: number; z: number; color: string; radius: number }>;
  bonds: Array<{ from: string; to: string; order: 1 | 2 | 3 }>;
  valenceNoteVi: string;
}

export const MOLECULE_TEMPLATES: MoleculeTemplate[] = [
  {
    id: "h2",
    formula: "H2",
    nameVi: "Phân tử Hydro (H₂)",
    geometryVi: "Đường thẳng",
    bondAngleDeg: 180,
    polarityVi: "Không phân cực",
    atoms: [
      { id: "a1", element: "H", x: -0.7, y: 0, z: 0, color: "#F5F7FA", radius: 0.35 },
      { id: "a2", element: "H", x: 0.7, y: 0, z: 0, color: "#F5F7FA", radius: 0.35 },
    ],
    bonds: [{ from: "a1", to: "a2", order: 1 }],
    valenceNoteVi: "Mỗi nguyên tử H góp 1 electron tạo 1 liên kết cộng hóa trị đơn đạt cấu hình bền giống Heli.",
  },
  {
    id: "o2",
    formula: "O2",
    nameVi: "Phân tử Oxi (O₂)",
    geometryVi: "Đường thẳng",
    bondAngleDeg: 180,
    polarityVi: "Không phân cực",
    atoms: [
      { id: "a1", element: "O", x: -0.9, y: 0, z: 0, color: "#D64545", radius: 0.5 },
      { id: "a2", element: "O", x: 0.9, y: 0, z: 0, color: "#D64545", radius: 0.5 },
    ],
    bonds: [{ from: "a1", to: "a2", order: 2 }],
    valenceNoteVi: "Hai nguyên tử O góp chung 2 cặp electron tạo liên kết đôi O=O (mô hình Lewis cơ bản).",
  },
  {
    id: "h2o",
    formula: "H2O",
    nameVi: "Phân tử Nước (H₂O)",
    geometryVi: "Hình chữ V (góc)",
    bondAngleDeg: 104.5,
    polarityVi: "Phân cực mạnh",
    atoms: [
      { id: "o", element: "O", x: 0, y: 0.3, z: 0, color: "#D64545", radius: 0.52 },
      { id: "h1", element: "H", x: -0.95, y: -0.45, z: 0, color: "#F5F7FA", radius: 0.34 },
      { id: "h2", element: "H", x: 0.95, y: -0.45, z: 0, color: "#F5F7FA", radius: 0.34 },
    ],
    bonds: [
      { from: "o", to: "h1", order: 1 },
      { from: "o", to: "h2", order: 1 },
    ],
    valenceNoteVi: "Oxi có hóa trị II và 2 cặp electron chưa liên kết đẩy hai liên kết O–H khép lại góc 104.5°.",
  },
  {
    id: "co2",
    formula: "CO2",
    nameVi: "Cacbon đioxit (CO₂)",
    geometryVi: "Đường thẳng đối xứng",
    bondAngleDeg: 180,
    polarityVi: "Không phân cực (hai lưỡng cực triệt tiêu)",
    atoms: [
      { id: "c", element: "C", x: 0, y: 0, z: 0, color: "#3A3F47", radius: 0.48 },
      { id: "o1", element: "O", x: -1.35, y: 0, z: 0, color: "#D64545", radius: 0.48 },
      { id: "o2", element: "O", x: 1.35, y: 0, z: 0, color: "#D64545", radius: 0.48 },
    ],
    bonds: [
      { from: "c", to: "o1", order: 2 },
      { from: "c", to: "o2", order: 2 },
    ],
    valenceNoteVi: "Cacbon có hóa trị IV tạo hai liên kết đôi đối xứng O=C=O.",
  },
  {
    id: "n2",
    formula: "N2",
    nameVi: "Phân tử Nitơ (N₂)",
    geometryVi: "Đường thẳng",
    bondAngleDeg: 180,
    polarityVi: "Không phân cực",
    atoms: [
      { id: "n1", element: "N", x: -0.85, y: 0, z: 0, color: "#3B74B8", radius: 0.48 },
      { id: "n2", element: "N", x: 0.85, y: 0, z: 0, color: "#3B74B8", radius: 0.48 },
    ],
    bonds: [{ from: "n1", to: "n2", order: 3 }],
    valenceNoteVi: "Liên kết ba N≡N rất bền năng lượng (945 kJ/mol) làm khí Nitơ khá trơ ở nhiệt độ thường.",
  },
  {
    id: "ch4",
    formula: "CH4",
    nameVi: "Phân tử Metan (CH₄)",
    geometryVi: "Tứ diện đều",
    bondAngleDeg: 109.5,
    polarityVi: "Không phân cực",
    atoms: [
      { id: "c", element: "C", x: 0, y: 0, z: 0, color: "#3A3F47", radius: 0.48 },
      { id: "h1", element: "H", x: 0, y: 1.1, z: 0, color: "#F5F7FA", radius: 0.34 },
      { id: "h2", element: "H", x: 1.03, y: -0.37, z: 0, color: "#F5F7FA", radius: 0.34 },
      { id: "h3", element: "H", x: -0.52, y: -0.37, z: 0.9, color: "#F5F7FA", radius: 0.34 },
      { id: "h4", element: "H", x: -0.52, y: -0.37, z: -0.9, color: "#F5F7FA", radius: 0.34 },
    ],
    bonds: [
      { from: "c", to: "h1", order: 1 },
      { from: "c", to: "h2", order: 1 },
      { from: "c", to: "h3", order: 1 },
      { from: "c", to: "h4", order: 1 },
    ],
    valenceNoteVi: "Bốn liên kết đơn C–H hướng về 4 đỉnh tứ diện đều với góc liên kết 109.5°.",
  },
  {
    id: "nh3",
    formula: "NH3",
    nameVi: "Phân tử Amoniac (NH₃)",
    geometryVi: "Chóp tam giác",
    bondAngleDeg: 107,
    polarityVi: "Phân cực",
    atoms: [
      { id: "n", element: "N", x: 0, y: 0.35, z: 0, color: "#3B74B8", radius: 0.48 },
      { id: "h1", element: "H", x: 0.95, y: -0.35, z: 0, color: "#F5F7FA", radius: 0.34 },
      { id: "h2", element: "H", x: -0.48, y: -0.35, z: 0.82, color: "#F5F7FA", radius: 0.34 },
      { id: "h3", element: "H", x: -0.48, y: -0.35, z: -0.82, color: "#F5F7FA", radius: 0.34 },
    ],
    bonds: [
      { from: "n", to: "h1", order: 1 },
      { from: "n", to: "h2", order: 1 },
      { from: "n", to: "h3", order: 1 },
    ],
    valenceNoteVi: "Nitơ hóa trị III tạo 3 liên kết đơn N–H và còn 1 cặp electron tự do đẩy góc liên kết còn ~107°.",
  },
];

/* ============================================================================
 * Virtual Safe Chemistry Lab Scenarios (strictly validated educational reactions)
 * ==========================================================================*/
export interface VirtualLabSubstance {
  id: string;
  nameVi: string;
  formula: string;
  stateVi: string;
  colorHex: string;
  molarMass: number;
  ph: number;
  safetyVi: string;
  descriptionVi: string;
}

export const VIRTUAL_LAB_SUBSTANCES: VirtualLabSubstance[] = [
  { id: "vinegar", nameVi: "Dung dịch Giấm (CH₃COOH loãng)", formula: "CH3COOH", stateVi: "Dung dịch lỏng", colorHex: "#F5F0D6", molarMass: 60, ph: 3.0, safetyVi: "An toàn trong lớp học; tránh bắn vào mắt.", descriptionVi: "Axit hữu cơ yếu quen thuộc trong đời sống." },
  { id: "baking-soda", nameVi: "Natri hiđrocacbonat (Muối nở)", formula: "NaHCO3", stateVi: "Chất rắn bột trắng / dung dịch", colorHex: "#FFFFFF", molarMass: 84, ph: 8.3, safetyVi: "An toàn thực phẩm; quan sát hiện tượng sủi bọt khí CO₂.", descriptionVi: "Muối axit yếu tác dụng nhẹ với giấm giải phóng khí CO₂." },
  { id: "limewater", nameVi: "Nước vôi trong Ca(OH)₂", formula: "Ca(OH)2", stateVi: "Dung dịch trong suốt", colorHex: "#E8F4FA", molarMass: 74, ph: 11.5, safetyVi: "Đeo kính bảo hộ ảo; dung dịch có tính bazơ.", descriptionVi: "Dùng để nhận biết khí CO₂ qua hiện tượng kết tủa trắng CaCO₃." },
  { id: "cuso4", nameVi: "Đồng(II) sunfat loãng", formula: "CuSO4", stateVi: "Dung dịch xanh lam", colorHex: "#4AA3DF", molarMass: 160, ph: 5.2, safetyVi: "Chỉ sử dụng trong mô phỏng thí nghiệm; không nếm thử.", descriptionVi: "Ion Cu²⁺ tạo màu xanh lam đặc trưng trong nước." },
  { id: "naoh", nameVi: "Natri hiđroxit loãng", formula: "NaOH", stateVi: "Dung dịch trong suốt", colorHex: "#F0F6FA", molarMass: 40, ph: 12.5, safetyVi: "Đeo găng tay và kính bảo hộ ảo; kiềm ăn mòn nhẹ.", descriptionVi: "Bazơ mạnh điển hình tạo kết tủa với nhiều muối kim loại." },
  { id: "phenolphthalein", nameVi: "Chất chỉ thị Phenolphthalein", formula: "C20H14O4", stateVi: "Dung dịch trong suốt", colorHex: "#F8FAFC", molarMass: 318, ph: 7.0, safetyVi: "Chất chỉ thị màu chuẩn trong phòng thí nghiệm.", descriptionVi: "Chuyển màu hồng cánh sen tươi khi gặp môi trường bazơ." },
  { id: "nacl", nameVi: "Dung dịch Muối ăn NaCl", formula: "NaCl", stateVi: "Dung dịch trong suốt", colorHex: "#F2F7FA", molarMass: 58.5, ph: 7.0, safetyVi: "Trung tính, an toàn.", descriptionVi: "Chất điện li mạnh phân li hoàn toàn thành ion Na⁺ và Cl⁻." },
];

export interface VirtualReactionScenario {
  pair: [string, string];
  titleVi: string;
  equation: string;
  phenomena: Array<"bubbles" | "precipitate" | "color-change" | "temp-change" | "dissolution">;
  resultColorHex: string;
  precipitateColorHex?: string;
  tempDeltaC: number;
  resultingPh: number;
  explanationVi: string;
}

export const APPROVED_LAB_SCENARIOS: VirtualReactionScenario[] = [
  {
    pair: ["vinegar", "baking-soda"],
    titleVi: "Phản ứng giải phóng khí CO₂ (Sủi bọt nhẹ)",
    equation: "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑",
    phenomena: ["bubbles", "temp-change"],
    resultColorHex: "#F4F8FB",
    tempDeltaC: -2.4,
    resultingPh: 6.4,
    explanationVi: "Axit axetic tác dụng với muối hiđrocacbonat tạo khí CO₂ không màu thoát ra dạng bọt khí và phản ứng thu nhiệt nhẹ làm nhiệt kế giảm khoảng 2.4 °C.",
  },
  {
    pair: ["cuso4", "naoh"],
    titleVi: "Tạo kết tủa xanh lam Đồng(II) hiđroxit",
    equation: "CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄",
    phenomena: ["precipitate", "color-change"],
    resultColorHex: "#CFE9F7",
    precipitateColorHex: "#1E78C8",
    tempDeltaC: +1.2,
    resultingPh: 9.2,
    explanationVi: "Ion Cu²⁺ kết hợp với OH⁻ tạo thành chất kết tủa xanh lam không tan Cu(OH)₂ lắng dần xuống đáy cốc.",
  },
  {
    pair: ["naoh", "phenolphthalein"],
    titleVi: "Đổi màu chất chỉ thị trong môi trường Bazơ",
    equation: "OH⁻ + Phenolphthalein (không màu) ⇌ Dạng bazơ (hồng đậm)",
    phenomena: ["color-change"],
    resultColorHex: "#E85D9C",
    tempDeltaC: 0,
    resultingPh: 12.2,
    explanationVi: "Phenolphthalein đổi cấu trúc phân tử khi pH > 8.2, làm dung dịch lập tức chuyển sang màu hồng cánh sen.",
  },
  {
    pair: ["limewater", "phenolphthalein"],
    titleVi: "Nhận biết tính kiềm của nước vôi trong",
    equation: "Ca(OH)₂ → Ca²⁺ + 2OH⁻ (làm hồng phenolphthalein)",
    phenomena: ["color-change"],
    resultColorHex: "#F077AD",
    tempDeltaC: 0,
    resultingPh: 11.4,
    explanationVi: "Nước vôi trong chứa ion OH⁻ nên làm chất chỉ thị phenolphthalein chuyển màu hồng rõ rệt.",
  },
  {
    pair: ["vinegar", "naoh"],
    titleVi: "Phản ứng trung hòa Axit – Bazơ (Tỏa nhiệt)",
    equation: "CH₃COOH + NaOH → CH₃COONa + H₂O",
    phenomena: ["temp-change"],
    resultColorHex: "#F3F7FA",
    tempDeltaC: +4.5,
    resultingPh: 7.5,
    explanationVi: "Phản ứng trung hòa giữa axit và bazơ tạo muối và nước, đồng thời tỏa nhiệt làm nhiệt kế tăng lên.",
  },
];

export function simulateLabMix(idA: string, idB: string): VirtualReactionScenario | { unsupported: true; messageVi: string } {
  if (idA === idB) {
    return {
      unsupported: true,
      messageVi: "Hai chất giống nhau không tạo ra phản ứng hóa học mới — chỉ làm tăng thể tích dung dịch.",
    };
  }
  const found = APPROVED_LAB_SCENARIOS.find(
    (sc) => (sc.pair[0] === idA && sc.pair[1] === idB) || (sc.pair[0] === idB && sc.pair[1] === idA)
  );
  if (found) return found;
  return {
    unsupported: true,
    messageVi: "Cặp chất này không xảy ra phản ứng hóa học rõ rệt trong điều kiện lớp học chuẩn (hoặc nằm ngoài danh mục kịch bản giáo dục được kiểm duyệt). Hãy thử Giấm + Muối nở, CuSO₄ + NaOH, hoặc NaOH + Phenolphthalein!",
  };
}

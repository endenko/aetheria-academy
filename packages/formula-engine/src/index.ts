import type { FormulaDefinition, FormulaRearrangement } from "@aetheria/shared-types";
import { create, all } from "mathjs";
import { FORMULA_LIBRARY } from "./catalog";

const math = create(all, {});
const safeEval = math.evaluate;
math.import(
  {
    import: () => { throw new Error("Disabled"); },
    createUnit: () => { throw new Error("Disabled"); },
    evaluate: () => { throw new Error("Disabled"); },
    parse: () => { throw new Error("Disabled"); },
  },
  { override: true }
);

export { FORMULA_LIBRARY };

export function getFormulaBySlug(slug: string): FormulaDefinition | undefined {
  return FORMULA_LIBRARY.find((f) => f.slug === slug || f.id === slug);
}

export function searchFormulas(filters: {
  query?: string;
  subject?: string;
  grade?: number;
  topic?: string;
}): FormulaDefinition[] {
  const q = filters.query?.trim().toLowerCase() ?? "";
  return FORMULA_LIBRARY.filter((f) => {
    if (filters.subject && filters.subject !== "all" && f.subject !== filters.subject) return false;
    if (filters.grade && !f.grades.includes(filters.grade as never)) return false;
    if (filters.topic && !f.topicVi.toLowerCase().includes(filters.topic.toLowerCase())) return false;
    if (q) {
      const hay = `${f.nameVi} ${f.latex} ${f.chapterVi} ${f.topicVi} ${f.explanationVi}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export interface FormulaEvaluationResult {
  valid: boolean;
  solveFor: string;
  value: number | null;
  unit: string;
  latexUsed: string;
  errorVi?: string;
  stepsVi: string[];
  comparisonNoteVi?: string;
}

export function evaluateFormula(
  formula: FormulaDefinition,
  values: Record<string, number>,
  solveFor?: string
): FormulaEvaluationResult {
  const targetSymbol = solveFor || formula.primaryOutput;
  const rearrangement: FormulaRearrangement | undefined = formula.rearrangements.find(
    (r) => r.solveFor === targetSymbol
  );

  const expr = rearrangement ? rearrangement.expression : formula.expression;
  const latexUsed = rearrangement ? rearrangement.latex : formula.latex;
  const targetVar = formula.variables.find((v) => v.symbol === targetSymbol);

  // Domain validation (division by zero, positive physical quantities)
  for (const v of formula.variables) {
    if (v.symbol === targetSymbol) continue;
    const val = values[v.symbol];
    if (val === undefined || !Number.isFinite(val)) {
      return {
        valid: false,
        solveFor: targetSymbol,
        value: null,
        unit: targetVar?.unit ?? "",
        latexUsed,
        errorVi: `Thiếu giá trị hợp lệ cho đại lượng ${v.nameVi} (${v.symbol}).`,
        stepsVi: [],
      };
    }
    if (v.mustBePositive && val <= 0) {
      return {
        valid: false,
        solveFor: targetSymbol,
        value: null,
        unit: targetVar?.unit ?? "",
        latexUsed,
        errorVi: `Đại lượng ${v.nameVi} (${v.symbol}) phải lớn hơn 0 theo điều kiện vật lý/toán học.`,
        stepsVi: [],
      };
    }
    if (v.nonZero && Math.abs(val) < 1e-12) {
      return {
        valid: false,
        solveFor: targetSymbol,
        value: null,
        unit: targetVar?.unit ?? "",
        latexUsed,
        errorVi: `Không thể chia cho 0: đại lượng ${v.nameVi} (${v.symbol}) phải khác 0.`,
        stepsVi: [],
      };
    }
  }

  try {
    const scope = { ...values, pi: Math.PI, e: Math.E, g_std: 9.8, G_const: 6.674e-11, R_gas: 8.314 };
    const raw = safeEval(expr, scope);
    if (typeof raw !== "number" || !Number.isFinite(raw)) {
      return {
        valid: false,
        solveFor: targetSymbol,
        value: null,
        unit: targetVar?.unit ?? "",
        latexUsed,
        errorVi: "Phép tính dẫn đến giá trị không xác định (chia cho 0 hoặc căn bậc hai số âm).",
        stepsVi: [],
      };
    }
    const rounded = Number(raw.toFixed(4));
    const givenList = formula.variables
      .filter((v) => v.symbol !== targetSymbol)
      .map((v) => `${v.symbol} = ${values[v.symbol]} ${v.unit}`.trim())
      .join(", ");

    const stepsVi = [
      `Bước 1: Xác định đại lượng cần tìm là ${targetVar?.nameVi ?? targetSymbol} (${targetSymbol}).`,
      `Bước 2: Sử dụng dạng công thức: ${rearrangement ? rearrangement.explanationVi : formula.nameVi}.`,
      `Bước 3: Thay các giá trị đã biết: ${givenList}.`,
      `Bước 4: Tính toán chính xác thu được ${targetSymbol} = ${rounded} ${targetVar?.unit ?? ""}.`,
    ];

    return {
      valid: true,
      solveFor: targetSymbol,
      value: rounded,
      unit: targetVar?.unit ?? "",
      latexUsed,
      stepsVi,
    };
  } catch {
    return {
      valid: false,
      solveFor: targetSymbol,
      value: null,
      unit: targetVar?.unit ?? "",
      latexUsed,
      errorVi: "Biểu thức không hợp lệ với bộ tham số hiện tại.",
      stepsVi: [],
    };
  }
}

export function describeScenarioChange(
  formula: FormulaDefinition,
  before: Record<string, number>,
  after: Record<string, number>,
  solveFor?: string
): string {
  const target = solveFor || formula.primaryOutput;
  const resA = evaluateFormula(formula, before, target);
  const resB = evaluateFormula(formula, after, target);
  if (!resA.valid || !resB.valid || resA.value === null || resB.value === null) {
    return "Chưa thể so sánh do một trong hai kịch bản vi phạm điều kiện miền xác định.";
  }
  const changedVars = formula.variables.filter(
    (v) => v.symbol !== target && before[v.symbol] !== after[v.symbol]
  );
  if (changedVars.length === 0) {
    return "Hai kịch bản có cùng thông số đầu vào nên cho cùng kết quả.";
  }
  const desc = changedVars
    .map((v) => `${v.nameVi} từ ${before[v.symbol]} lên/xuống ${after[v.symbol]} ${v.unit}`)
    .join(" và ");
  const ratio = resA.value !== 0 ? resB.value / resA.value : null;
  const ratioText =
    ratio !== null && Number.isFinite(ratio)
      ? Math.abs(ratio - 2) < 0.02
        ? "tăng gấp đôi"
        : Math.abs(ratio - 0.5) < 0.02
        ? "giảm đi một nửa"
        : `thay đổi ${Number(ratio.toFixed(2))} lần`
      : `thay đổi từ ${resA.value} thành ${resB.value}`;

  return `Khi thay đổi ${desc}, kết quả ${target} ${ratioText} (từ ${resA.value} thành ${resB.value} ${resB.unit}).`;
}

/* ============================================================================
 * Formula to World — Biến công thức thành thế giới sống động!
 * ==========================================================================*/
export interface FormulaToWorldMatch {
  matched: boolean;
  formulaSlug: string;
  formula: FormulaDefinition;
  archetype: NonNullable<FormulaDefinition["worldArchetype"]>;
  worldTitleVi: string;
  worldElementsVi: string[];
  applicationQuestionVi: string;
}

const WORLD_PATTERNS: Array<{
  regex: RegExp;
  slug: string;
  archetype: NonNullable<FormulaDefinition["worldArchetype"]>;
  worldTitleVi: string;
  worldElementsVi: string[];
  applicationQuestionVi: string;
}> = [
  {
    regex: /v0\s*\*?\s*t.*a\s*\*?\s*t\s*(\^2|\*\s*t)|s\s*=\s*v0/i,
    slug: "accelerated-motion",
    archetype: "kinematics-road",
    worldTitleVi: "Con đường Chuyển động Biến đổi đều",
    worldElementsVi: ["Con đường đo mét", "Chiếc xe cổ điển", "Đồng hồ bấm giờ", "Đồ thị tọa độ s(t)", "Bảng kết quả theo giây"],
    applicationQuestionVi: "Nếu đặt v₀ = 6 m/s và gia tốc a = -2 m/s², sau bao lâu chiếc xe dừng lại và đổi chiều?",
  },
  {
    regex: /f.*=.*m\s*\*?\s*a|a\s*=\s*f\s*\/\s*m/i,
    slug: "newton-second-law",
    archetype: "newton-cart",
    worldTitleVi: "Xưởng Cơ khí Định luật II Newton",
    worldElementsVi: ["Xe gỗ & hộp khối lượng", "Vector hợp lực F_net", "Vector gia tốc a", "Đồ thị vận tốc v(t)"],
    applicationQuestionVi: "Giữ lực F = 20 N không đổi, muốn gia tốc giảm từ 4 m/s² xuống 2 m/s² thì cần đặt khối lượng bằng bao nhiêu?",
  },
  {
    regex: /2\s*\*?\s*pi\s*\*?\s*sqrt\s*\(\s*l\s*\/\s*g\s*\)|t\s*=\s*2pi/i,
    slug: "pendulum-period",
    archetype: "pendulum",
    worldTitleVi: "Phòng Đồng hồ Con lắc Đơn",
    worldElementsVi: ["Giá treo đồng thau", "Quả lắc dao động RK4", "Thước đo chiều dài l", "Biểu đồ Động năng – Thế năng"],
    applicationQuestionVi: "Nếu mang con lắc dài 1 m lên Mặt Trăng (g = 1.62 m/s²), chu kỳ dao động sẽ nhanh hơn hay chậm hơn?",
  },
  {
    regex: /u\s*=\s*i\s*\*?\s*r|i\s*=\s*u\s*\/\s*r/i,
    slug: "ohm-law",
    archetype: "circuit",
    worldTitleVi: "Phòng Điện học Định luật Ohm",
    worldElementsVi: ["Nguồn điện điều chỉnh U", "Biến trở R", "Bóng đèn sáng theo công suất", "Ampe kế & Vôn kế kim"],
    applicationQuestionVi: "Khi tăng điện trở R gấp đôi nhưng giữ nguyên U = 12 V, độ sáng bóng đèn thay đổi thế nào?",
  },
  {
    regex: /a\s*\*?\s*x\s*\^\s*2|x\^2/i,
    slug: "quadratic-function",
    archetype: "parabola",
    worldTitleVi: "Thư viện Đồ thị Parabol",
    worldElementsVi: ["Hệ trục tọa độ Oxy", "Đường cong Parabol sống động", "Điểm đỉnh & Trục đối xứng", "Nghiệm cắt trục hoành"],
    applicationQuestionVi: "Điều gì xảy ra với hình dạng đồ thị khi kéo hệ số a về chính xác bằng 0?",
  },
  {
    regex: /0\.5\s*\*?\s*m\s*\*?\s*v\s*\^?\s*2|1\/2\s*\*?\s*m\s*\*?\s*v/i,
    slug: "kinetic-energy",
    archetype: "energy-ramp",
    worldTitleVi: "Đường trượt Động năng & Cơ năng",
    worldElementsVi: ["Xe trượt trên dốc", "Cột năng lượng W_đ", "Đồng hồ tốc độ", "Đồ thị năng lượng theo v²"],
    applicationQuestionVi: "Khi vận tốc tăng gấp 3 lần với cùng khối lượng, động năng tăng lên bao nhiêu lần?",
  },
  {
    regex: /p\s*\*?\s*v\s*=\s*n\s*\*?\s*r\s*\*?\s*t|pv\s*=\s*nrt/i,
    slug: "ideal-gas-law",
    archetype: "gas-piston",
    worldTitleVi: "Xi-lanh Khí Lý Tưởng & Chuyển động Phân tử",
    worldElementsVi: ["Xi-lanh thủy tinh & pít-tông", "Các hạt khí chuyển động theo T", "Áp kế đồng thau", "Đồ thị P–V đẳng nhiệt"],
    applicationQuestionVi: "Khi giữ nhiệt độ không đổi và nén thể tích giảm một nửa, áp suất thay đổi ra sao?",
  },
  {
    regex: /g\s*\*?\s*m1\s*\*?\s*m2\s*\/\s*r\^2|gm1m2/i,
    slug: "universal-gravitation",
    archetype: "orbit",
    worldTitleVi: "Đài Thiên văn Hấp dẫn & Quỹ đạo",
    worldElementsVi: ["Hành tinh & Ngôi sao", "Vector lực hấp dẫn", "Đường quỹ đạo thực", "Tốc độ vũ trụ cấp I"],
    applicationQuestionVi: "Nếu khoảng cách giữa hai thiên thể tăng gấp đôi, lực hấp dẫn giữa chúng giảm bao nhiêu lần?",
  },
  {
    regex: /0\.5\s*\*?\s*g\s*\*?\s*t\^2|1\/2\s*\*?\s*g\s*\*?\s*t\^2/i,
    slug: "free-fall-distance",
    archetype: "free-fall",
    worldTitleVi: "Tháp Rơi Tự Do Galileo",
    worldElementsVi: ["Tháp thả vật chuẩn mét", "Ống chân không", "Đồng hồ rơi tự do", "Đồ thị s(t) parabol"],
    applicationQuestionVi: "Sau 2 giây rơi tự do từ trạng thái đứng yên trên Trái Đất (g = 9.8 m/s²), vật rơi được bao nhiêu mét?",
  },
];

export function parseFormulaToWorld(input: string): FormulaToWorldMatch | null {
  const normalized = input.trim().replace(/\s+/g, " ");
  for (const pat of WORLD_PATTERNS) {
    if (pat.regex.test(normalized)) {
      const formula = getFormulaBySlug(pat.slug);
      if (formula) {
        return {
          matched: true,
          formulaSlug: pat.slug,
          formula,
          archetype: pat.archetype,
          worldTitleVi: pat.worldTitleVi,
          worldElementsVi: pat.worldElementsVi,
          applicationQuestionVi: pat.applicationQuestionVi,
        };
      }
    }
  }
  // Fallback fuzzy match against library names/slugs
  const lower = normalized.toLowerCase();
  const byName = FORMULA_LIBRARY.find(
    (f) => f.supportsFormulaToWorld && (f.nameVi.toLowerCase().includes(lower) || f.expression.toLowerCase().includes(lower))
  );
  if (byName && byName.worldArchetype) {
    return {
      matched: true,
      formulaSlug: byName.slug,
      formula: byName,
      archetype: byName.worldArchetype,
      worldTitleVi: `Thế giới tương tác: ${byName.nameVi}`,
      worldElementsVi: ["Bối cảnh mô phỏng trực quan", "Thanh trượt từng đại lượng", "Đồ thị biến thiên", "Bảng kết quả SI"],
      applicationQuestionVi: byName.workedExampleVi.statement,
    };
  }
  return null;
}

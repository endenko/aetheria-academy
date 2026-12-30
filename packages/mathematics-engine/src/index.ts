import { create, all } from "mathjs";

// Restricted safe mathjs instance — no arbitrary JS eval, no imports, no file/object mutation
const math = create(all, {});
const limitedEvaluate = math.evaluate;
math.import(
  {
    import: () => { throw new Error("Function import is disabled"); },
    createUnit: () => { throw new Error("Function createUnit is disabled"); },
    evaluate: () => { throw new Error("Nested evaluate is disabled"); },
    parse: () => { throw new Error("Nested parse is disabled"); },
    simplify: () => { throw new Error("Nested simplify is disabled"); },
    derivative: () => { throw new Error("Nested derivative is disabled"); },
  },
  { override: true }
);

const ALLOWED_EXPR_PATTERN = /^[0-9a-zA-Z_+\-*/^().,\s]+$/;

export function safeEvaluateExpression(
  expression: string,
  scope: Record<string, number>
): { value: number | null; error?: string } {
  const trimmed = expression.trim();
  if (!trimmed || trimmed.length > 160 || !ALLOWED_EXPR_PATTERN.test(trimmed)) {
    return { value: null, error: "Biểu thức chứa ký tự không hợp lệ hoặc quá dài." };
  }
  try {
    const result = limitedEvaluate(trimmed, { ...scope, pi: Math.PI, e: Math.E });
    if (typeof result === "number" && Number.isFinite(result)) {
      return { value: result };
    }
    return { value: null, error: "Kết quả không phải số thực hữu hạn." };
  } catch {
    return { value: null, error: "Không thể phân tích cú pháp biểu thức toán học." };
  }
}

export function sampleFunctionGraph(
  expression: string,
  xMin = -10,
  xMax = 10,
  samples = 160,
  extraScope: Record<string, number> = {}
): Array<{ x: number; y: number | null }> {
  const pts: Array<{ x: number; y: number | null }> = [];
  const step = (xMax - xMin) / samples;
  for (let i = 0; i <= samples; i++) {
    const x = xMin + i * step;
    const { value } = safeEvaluateExpression(expression, { ...extraScope, x });
    pts.push({
      x: Number(x.toFixed(4)),
      y: value !== null && Math.abs(value) < 1e4 ? Number(value.toFixed(4)) : null,
    });
  }
  return pts;
}

/* ============================================================================
 * MAT09 — Quadratic Function Analysis (y = a*x^2 + b*x + c, handles a = 0)
 * ==========================================================================*/
export interface QuadraticAnalysis {
  isDegenerateLinear: boolean;
  a: number;
  b: number;
  c: number;
  discriminant: number | null;
  roots: number[];
  vertex: { x: number; y: number } | null;
  axisOfSymmetry: number | null;
  yIntercept: number;
  directionVi: string;
  domainVi: string;
  rangeVi: string;
  monotonicityVi: string;
  explanationVi: string;
}

export function analyzeQuadratic(a: number, b: number, c: number): QuadraticAnalysis {
  const yIntercept = Number(c.toFixed(4));

  if (Math.abs(a) < 1e-9) {
    // Degenerate linear case y = bx + c
    const roots = Math.abs(b) > 1e-9 ? [Number((-c / b).toFixed(4))] : [];
    return {
      isDegenerateLinear: true,
      a: 0,
      b,
      c,
      discriminant: null,
      roots,
      vertex: null,
      axisOfSymmetry: null,
      yIntercept,
      directionVi: Math.abs(b) < 1e-9 ? "Đường thẳng nằm ngang y = c" : b > 0 ? "Đường thẳng đồng biến" : "Đường thẳng nghịch biến",
      domainVi: "ℝ (Mọi số thực)",
      rangeVi: Math.abs(b) < 1e-9 ? `{${c}}` : "ℝ (Mọi số thực)",
      monotonicityVi:
        Math.abs(b) < 1e-9
          ? "Hàm hằng trên toàn trục số."
          : b > 0
          ? "Đồng biến trên (−∞, +∞)."
          : "Nghịch biến trên (−∞, +∞).",
      explanationVi: "Khi a = 0, bậc hai biến mất và hàm số suy biến thành hàm bậc nhất y = bx + c có đồ thị là đường thẳng.",
    };
  }

  const delta = b * b - 4 * a * c;
  const vx = -b / (2 * a);
  const vy = a * vx * vx + b * vx + c;
  let roots: number[] = [];

  if (delta > 1e-9) {
    const sqrtD = Math.sqrt(delta);
    const r1 = (-b - sqrtD) / (2 * a);
    const r2 = (-b + sqrtD) / (2 * a);
    roots = [r1, r2].sort((u, v) => u - v).map((r) => Number(r.toFixed(4)));
  } else if (Math.abs(delta) <= 1e-9) {
    roots = [Number(vx.toFixed(4))];
  }

  const vxStr = Number(vx.toFixed(2));
  const vyStr = Number(vy.toFixed(2));
  const opensUp = a > 0;

  return {
    isDegenerateLinear: false,
    a,
    b,
    c,
    discriminant: Number(delta.toFixed(4)),
    roots,
    vertex: { x: Number(vx.toFixed(4)), y: Number(vy.toFixed(4)) },
    axisOfSymmetry: Number(vx.toFixed(4)),
    yIntercept,
    directionVi: opensUp ? "Bề lõm hướng lên trên (a > 0)" : "Bề lõm hướng xuống dưới (a < 0)",
    domainVi: "ℝ (Mọi số thực)",
    rangeVi: opensUp ? `[${vyStr}, +∞)` : `(−∞, ${vyStr}]`,
    monotonicityVi: opensUp
      ? `Nghịch biến trên (−∞, ${vxStr}) và đồng biến trên (${vxStr}, +∞).`
      : `Đồng biến trên (−∞, ${vxStr}) và nghịch biến trên (${vxStr}, +∞).`,
    explanationVi:
      `Parabol có đỉnh I(${vxStr}, ${vyStr}), trục đối xứng x = ${vxStr}, cắt trục tung tại (0, ${c}). ` +
      (roots.length === 2
        ? `Vì Δ = ${delta.toFixed(2)} > 0 nên có 2 nghiệm thực phân biệt x₁ = ${roots[0]}, x₂ = ${roots[1]}.`
        : roots.length === 1
        ? `Vì Δ = 0 nên đồ thị tiếp xúc trục hoành tại nghiệm kép x = ${roots[0]}.`
        : `Vì Δ = ${delta.toFixed(2)} < 0 nên đồ thị không cắt trục hoành.`),
  };
}

/* ============================================================================
 * MAT10 — Interactive Pythagorean Theorem (a^2 + b^2 = c^2)
 * ==========================================================================*/
export interface PythagorasResult {
  a: number;
  b: number;
  c: number;
  areaA: number;
  areaB: number;
  areaC: number;
  triangleArea: number;
  perimeter: number;
  angleADeg: number;
  angleBDeg: number;
  isExactIntegerTriple: boolean;
}

export function computePythagoras(a: number, b: number): PythagorasResult {
  const safeA = Math.max(0.5, a);
  const safeB = Math.max(0.5, b);
  const c = Math.hypot(safeA, safeB);
  const angleADeg = (Math.atan2(safeA, safeB) * 180) / Math.PI;
  const angleBDeg = 90 - angleADeg;
  const isTriple =
    Math.abs(safeA - Math.round(safeA)) < 1e-6 &&
    Math.abs(safeB - Math.round(safeB)) < 1e-6 &&
    Math.abs(c - Math.round(c)) < 1e-6;
  return {
    a: Number(safeA.toFixed(3)),
    b: Number(safeB.toFixed(3)),
    c: Number(c.toFixed(4)),
    areaA: Number((safeA * safeA).toFixed(3)),
    areaB: Number((safeB * safeB).toFixed(3)),
    areaC: Number((c * c).toFixed(3)),
    triangleArea: Number((0.5 * safeA * safeB).toFixed(3)),
    perimeter: Number((safeA + safeB + c).toFixed(3)),
    angleADeg: Number(angleADeg.toFixed(1)),
    angleBDeg: Number(angleBDeg.toFixed(1)),
    isExactIntegerTriple: isTriple,
  };
}

/* ============================================================================
 * MAT28 — Interactive 3D Solids Geometry (All 8 Required Solids)
 * ==========================================================================*/
export type Solid3DType =
  | "cube"
  | "rectangular-prism"
  | "pyramid"
  | "sphere"
  | "cone"
  | "cylinder"
  | "triangular-prism"
  | "tetrahedron";

export interface Solid3DMeasurement {
  type: Solid3DType;
  nameVi: string;
  volume: number;
  surfaceArea: number;
  vertices: number | string;
  edges: number | string;
  faces: number | string;
  crossSectionArea: number;
  crossSectionShapeVi: string;
  volumeFormulaLatex: string;
  surfaceFormulaLatex: string;
  netDescriptionVi: string;
}

export function computeSolid3D(
  type: Solid3DType,
  dim1: number,
  dim2 = 3,
  dim3 = 4,
  sliceRatio = 0.5
): Solid3DMeasurement {
  const a = Math.max(0.5, dim1);
  const b = Math.max(0.5, dim2);
  const h = Math.max(0.5, dim3);
  const s = Math.max(0.05, Math.min(0.95, sliceRatio));

  switch (type) {
    case "cube":
      return {
        type,
        nameVi: "Hình lập phương",
        volume: Number((a ** 3).toFixed(3)),
        surfaceArea: Number((6 * a * a).toFixed(3)),
        vertices: 8,
        edges: 12,
        faces: 6,
        crossSectionArea: Number((a * a).toFixed(3)),
        crossSectionShapeVi: "Hình vuông cạnh a",
        volumeFormulaLatex: "V = a^3",
        surfaceFormulaLatex: "S_{tp} = 6a^2",
        netDescriptionVi: "6 hình vuông bằng nhau xếp thành hình chữ thập trải phẳng.",
      };
    case "rectangular-prism":
      return {
        type,
        nameVi: "Hình hộp chữ nhật",
        volume: Number((a * b * h).toFixed(3)),
        surfaceArea: Number((2 * (a * b + b * h + a * h)).toFixed(3)),
        vertices: 8,
        edges: 12,
        faces: 6,
        crossSectionArea: Number((a * b).toFixed(3)),
        crossSectionShapeVi: "Hình chữ nhật a × b",
        volumeFormulaLatex: "V = a \\cdot b \\cdot h",
        surfaceFormulaLatex: "S_{tp} = 2(ab + bh + ah)",
        netDescriptionVi: "6 hình chữ nhật gồm 3 cặp mặt đối song song.",
      };
    case "pyramid": {
      const slant = Math.hypot(a / 2, h);
      const scale = 1 - s;
      return {
        type,
        nameVi: "Hình chóp tứ giác đều",
        volume: Number(((a * a * h) / 3).toFixed(3)),
        surfaceArea: Number((a * a + 2 * a * slant).toFixed(3)),
        vertices: 5,
        edges: 8,
        faces: 5,
        crossSectionArea: Number((a * a * scale * scale).toFixed(3)),
        crossSectionShapeVi: "Hình vuông đồng dạng tỉ lệ (1 − h_cắt/h)",
        volumeFormulaLatex: "V = \\frac{1}{3}a^2 h",
        surfaceFormulaLatex: "S_{tp} = a^2 + 2a\\sqrt{(a/2)^2+h^2}",
        netDescriptionVi: "1 hình vuông đáy ở giữa và 4 tam giác cân tỏa ra 4 cạnh.",
      };
    }
    case "sphere": {
      const yOffset = (s * 2 - 1) * a;
      const rSlice = Math.sqrt(Math.max(0, a * a - yOffset * yOffset));
      return {
        type,
        nameVi: "Hình cầu",
        volume: Number(((4 / 3) * Math.PI * a ** 3).toFixed(3)),
        surfaceArea: Number((4 * Math.PI * a * a).toFixed(3)),
        vertices: "0 (mặt cong)",
        edges: "0",
        faces: "1 mặt cầu",
        crossSectionArea: Number((Math.PI * rSlice * rSlice).toFixed(3)),
        crossSectionShapeVi: `Hình tròn bán kính r = ${rSlice.toFixed(2)}`,
        volumeFormulaLatex: "V = \\frac{4}{3}\\pi R^3",
        surfaceFormulaLatex: "S = 4\\pi R^2",
        netDescriptionVi: "Mặt cầu không trải phẳng chính xác được (xấp xỉ bằng các múi kinh tuyến).",
      };
    }
    case "cone": {
      const l = Math.hypot(a, h);
      const rSlice = a * (1 - s);
      return {
        type,
        nameVi: "Hình nón",
        volume: Number(((Math.PI * a * a * h) / 3).toFixed(3)),
        surfaceArea: Number((Math.PI * a * (a + l)).toFixed(3)),
        vertices: "1 đỉnh",
        edges: "1 đường tròn đáy",
        faces: "2 (đáy tròn + mặt xung quanh)",
        crossSectionArea: Number((Math.PI * rSlice * rSlice).toFixed(3)),
        crossSectionShapeVi: `Hình tròn bán kính ${rSlice.toFixed(2)}`,
        volumeFormulaLatex: "V = \\frac{1}{3}\\pi R^2 h",
        surfaceFormulaLatex: "S_{tp} = \\pi R(R + l)",
        netDescriptionVi: "1 hình tròn đáy và 1 hình quạt tròn có bán kính bằng đường sinh l.",
      };
    }
    case "cylinder":
      return {
        type,
        nameVi: "Hình trụ",
        volume: Number((Math.PI * a * a * h).toFixed(3)),
        surfaceArea: Number((2 * Math.PI * a * (a + h)).toFixed(3)),
        vertices: "0",
        edges: "2 đường tròn đáy",
        faces: "3 (2 đáy + mặt trụ)",
        crossSectionArea: Number((Math.PI * a * a).toFixed(3)),
        crossSectionShapeVi: `Hình tròn bán kính R = ${a.toFixed(2)}`,
        volumeFormulaLatex: "V = \\pi R^2 h",
        surfaceFormulaLatex: "S_{tp} = 2\\pi R(R + h)",
        netDescriptionVi: "1 hình chữ nhật chiều dài 2πR cùng 2 hình tròn đáy bán kính R.",
      };
    case "triangular-prism": {
      const baseArea = (Math.sqrt(3) / 4) * a * a;
      return {
        type,
        nameVi: "Lăng trụ tam giác đều",
        volume: Number((baseArea * h).toFixed(3)),
        surfaceArea: Number((2 * baseArea + 3 * a * h).toFixed(3)),
        vertices: 6,
        edges: 9,
        faces: 5,
        crossSectionArea: Number(baseArea.toFixed(3)),
        crossSectionShapeVi: "Tam giác đều cạnh a",
        volumeFormulaLatex: "V = \\frac{\\sqrt{3}}{4}a^2 h",
        surfaceFormulaLatex: "S_{tp} = \\frac{\\sqrt{3}}{2}a^2 + 3ah",
        netDescriptionVi: "3 hình chữ nhật mặt bên nối tiếp và 2 tam giác đều ở hai đầu.",
      };
    }
    case "tetrahedron": {
      const scale = 1 - s;
      const baseArea = (Math.sqrt(3) / 4) * a * a;
      return {
        type,
        nameVi: "Tứ diện đều",
        volume: Number(((a ** 3) / (6 * Math.sqrt(2))).toFixed(3)),
        surfaceArea: Number((Math.sqrt(3) * a * a).toFixed(3)),
        vertices: 4,
        edges: 6,
        faces: 4,
        crossSectionArea: Number((baseArea * scale * scale).toFixed(3)),
        crossSectionShapeVi: "Tam giác đều thu nhỏ theo độ cao cắt",
        volumeFormulaLatex: "V = \\frac{a^3\\sqrt{2}}{12}",
        surfaceFormulaLatex: "S_{tp} = a^2\\sqrt{3}",
        netDescriptionVi: "4 tam giác đều ghép thành một tam giác đều lớn cạnh 2a.",
      };
    }
  }
}

export function numericalDerivative(expression: string, x0: number, h = 1e-4): number | null {
  const f1 = safeEvaluateExpression(expression, { x: x0 + h }).value;
  const f2 = safeEvaluateExpression(expression, { x: x0 - h }).value;
  if (f1 === null || f2 === null) return null;
  return Number(((f1 - f2) / (2 * h)).toFixed(4));
}

export function riemannIntegral(expression: string, a: number, b: number, n = 40): number | null {
  const dx = (b - a) / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const mid = a + (i + 0.5) * dx;
    const val = safeEvaluateExpression(expression, { x: mid }).value;
    if (val === null) return null;
    sum += val * dx;
  }
  return Number(sum.toFixed(4));
}

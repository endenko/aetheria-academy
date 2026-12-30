import type { SimulationParameterSpec } from "@aetheria/shared-types";

export interface ParametricChemistrySpec {
  slug: string;
  titleVi: string;
  formulaLatex: string;
  visualKind: "atom" | "particles" | "solution" | "galvanic" | "enthalpy" | "equilibrium";
  parameters: SimulationParameterSpec[];
  compute: (params: Record<string, number>) => {
    primaryLabelVi: string;
    primaryValue: number;
    primaryUnit: string;
    metrics: Array<{ labelVi: string; value: string }>;
    explanationVi: string;
  };
}

const ELEMENT_BY_PROTON: Record<number, { sym: string; nameVi: string }> = {
  1: { sym: "H", nameVi: "Hydro" }, 2: { sym: "He", nameVi: "Heli" }, 3: { sym: "Li", nameVi: "Liti" },
  4: { sym: "Be", nameVi: "Beri" }, 5: { sym: "B", nameVi: "Bo" }, 6: { sym: "C", nameVi: "Cacbon" },
  7: { sym: "N", nameVi: "Nitơ" }, 8: { sym: "O", nameVi: "Oxi" }, 9: { sym: "F", nameVi: "Flo" },
  10: { sym: "Ne", nameVi: "Neon" }, 11: { sym: "Na", nameVi: "Natri" }, 12: { sym: "Mg", nameVi: "Magie" },
  13: { sym: "Al", nameVi: "Nhôm" }, 14: { sym: "Si", nameVi: "Silic" }, 15: { sym: "P", nameVi: "Photpho" },
  16: { sym: "S", nameVi: "Lưu huỳnh" }, 17: { sym: "Cl", nameVi: "Clo" }, 18: { sym: "Ar", nameVi: "Argon" },
};

export const PARAMETRIC_CHEMISTRY_MODELS: Record<string, ParametricChemistrySpec> = {
  "atomic-structure": {
    slug: "atomic-structure",
    titleVi: "Cấu tạo Nguyên tử — Hạt nhân & Lớp vỏ Electron",
    formulaLatex: "A = Z + N, \\quad q = p - e",
    visualKind: "atom",
    parameters: [
      { key: "p", labelVi: "Số Proton (Z)", symbol: "p", unit: "hạt", min: 1, max: 18, step: 1, defaultValue: 6, descriptionVi: "Quy định tên nguyên tố hóa học" },
      { key: "n", labelVi: "Số Neutron (N)", symbol: "n", unit: "hạt", min: 0, max: 22, step: 1, defaultValue: 6, descriptionVi: "Quy định đồng vị và số khối A" },
      { key: "e", labelVi: "Số Electron", symbol: "e", unit: "hạt", min: 0, max: 18, step: 1, defaultValue: 6, descriptionVi: "p = e: trung hòa; p ≠ e: ion" },
    ],
    compute: (p) => {
      const el = ELEMENT_BY_PROTON[Math.round(p.p)] ?? { sym: "?", nameVi: "Nguyên tố" };
      const massNum = Math.round(p.p + p.n);
      const charge = Math.round(p.p - p.e);
      const chargeStr = charge === 0 ? "Trung hòa (0)" : charge > 0 ? `Cation (+${charge})` : `Anion (${charge})`;
      return {
        primaryLabelVi: `Nguyên tố ${el.nameVi} (${el.sym}-${massNum})`,
        primaryValue: massNum,
        primaryUnit: "amu (Số khối A)",
        metrics: [
          { labelVi: "Ký hiệu nguyên tử", value: `${el.sym}-${massNum}` },
          { labelVi: "Trạng thái điện tích", value: chargeStr },
          { labelVi: "Lớp vỏ Bohr (đơn giản)", value: p.e <= 2 ? `[${p.e}]` : p.e <= 10 ? `[2, ${p.e - 2}]` : `[2, 8, ${p.e - 10}]` },
        ],
        explanationVi: `Số proton Z = ${p.p} xác định duy nhất nguyên tố ${el.nameVi}. Thay đổi neutron tạo đồng vị khác nhau, còn thay đổi electron tạo ion mang điện tích ${chargeStr}.`,
      };
    },
  },
  "mole-molar-mass": {
    slug: "mole-molar-mass",
    titleVi: "Mol, Khối lượng Mol & Thể tích Khí chuẩn",
    formulaLatex: "n = \\frac{m}{M}, \\quad V_{\\text{ĐKC}} = 24.79\\cdot n",
    visualKind: "solution",
    parameters: [
      { key: "m", labelVi: "Khối lượng mẫu chất", symbol: "m", unit: "g", min: 1, max: 200, step: 1, defaultValue: 36, descriptionVi: "Khối lượng cân đo" },
      { key: "M", labelVi: "Khối lượng mol M", symbol: "M", unit: "g/mol", min: 2, max: 180, step: 1, defaultValue: 18, descriptionVi: "H₂O = 18, CO₂ = 44, NaCl = 58.5" },
    ],
    compute: (p) => {
      const n = p.m / p.M;
      const particles = n * 6.022e23;
      const vol = n * 24.79;
      return {
        primaryLabelVi: "Số mol chất n",
        primaryValue: Number(n.toFixed(3)),
        primaryUnit: "mol",
        metrics: [
          { labelVi: "Số phân tử / nguyên tử", value: particles.toExponential(2) },
          { labelVi: "Thể tích khí ở ĐKC (25°C, 1 bar)", value: `${vol.toFixed(2)} L` },
        ],
        explanationVi: `${p.m} g chất có M = ${p.M} g/mol tương ứng với ${n.toFixed(3)} mol (chứa ${particles.toExponential(2)} hạt vi mô theo hằng số Avogadro).`,
      };
    },
  },
  "solution-concentration": {
    slug: "solution-concentration",
    titleVi: "Pha chế Dung dịch — Nồng độ Mol & Nồng độ Phần trăm",
    formulaLatex: "C_M = \\frac{n}{V}, \\quad C\\% = \\frac{m_{ct}}{m_{dd}}\\cdot 100\\%",
    visualKind: "solution",
    parameters: [
      { key: "n", labelVi: "Số mol chất tan", symbol: "n", unit: "mol", min: 0.1, max: 5, step: 0.1, defaultValue: 1, descriptionVi: "Ví dụ NaCl hòa tan" },
      { key: "V", labelVi: "Thể tích dung dịch", symbol: "V", unit: "L", min: 0.1, max: 5, step: 0.1, defaultValue: 0.5, descriptionVi: "Thêm nước làm loãng dung dịch" },
    ],
    compute: (p) => {
      const cm = p.n / p.V;
      const mNaCl = p.n * 58.5;
      const pct = (mNaCl / (mNaCl + p.V * 1000)) * 100;
      return {
        primaryLabelVi: "Nồng độ mol C_M",
        primaryValue: Number(cm.toFixed(2)),
        primaryUnit: "mol/L (M)",
        metrics: [
          { labelVi: "Khối lượng NaCl tương ứng", value: `${mNaCl.toFixed(1)} g` },
          { labelVi: "Nồng độ C% ước tính", value: `${pct.toFixed(1)} %` },
        ],
        explanationVi: `Hòa tan ${p.n} mol chất tan vào ${p.V} L dung dịch tạo nồng độ ${cm.toFixed(2)} M. Khi thêm nước tăng V, số mol n không đổi nên nồng độ giảm tỉ lệ nghịch.`,
      };
    },
  },
  "reaction-rate-particles": {
    slug: "reaction-rate-particles",
    titleVi: "Tốc độ Phản ứng qua Thuyết Va chạm Hạt",
    formulaLatex: "v = k \\cdot C_A \\cdot C_B \\cdot 2^{(T - 25)/10}",
    visualKind: "particles",
    parameters: [
      { key: "tempC", labelVi: "Nhiệt độ phản ứng", symbol: "T", unit: "°C", min: 5, max: 85, step: 5, defaultValue: 25, descriptionVi: "Tăng 10 °C tốc độ thường tăng 2–3 lần (quy tắc Van 't Hoff)" },
      { key: "conc", labelVi: "Nồng độ chất phản ứng", symbol: "C", unit: "M", min: 0.2, max: 3, step: 0.2, defaultValue: 1, descriptionVi: "Nồng độ càng cao hạt va chạm càng dày" },
      { key: "catalyst", labelVi: "Chất xúc tác (0 = Không, 1 = Có)", symbol: "xt", unit: "", min: 0, max: 1, step: 1, defaultValue: 0, descriptionVi: "Hạ năng lượng hoạt hóa E_a" },
    ],
    compute: (p) => {
      const rate = p.conc * Math.pow(2, (p.tempC - 25) / 10) * (p.catalyst ? 3.5 : 1);
      return {
        primaryLabelVi: "Tốc độ phản ứng tương đối",
        primaryValue: Number(rate.toFixed(2)),
        primaryUnit: "lần chuẩn",
        metrics: [
          { labelVi: "Hệ số nhiệt Van 't Hoff", value: `${Math.pow(2, (p.tempC - 25) / 10).toFixed(2)}×` },
          { labelVi: "Xúc tác", value: p.catalyst ? "Đã kích hoạt (giảm E_a)" : "Chưa dùng" },
        ],
        explanationVi: `Tăng nhiệt độ làm tăng động năng phân tử và tần số va chạm hiệu quả; chất xúc tác mở con đường năng lượng hoạt hóa thấp hơn mà không bị tiêu hao.`,
      };
    },
  },
  "states-of-matter": {
    slug: "states-of-matter",
    titleVi: "Ba Trạng thái Vật chất: Rắn – Lỏng – Khí",
    formulaLatex: "E_{\\text{nhiệt}} \\propto T(\\text{K})",
    visualKind: "particles",
    parameters: [
      { key: "tempC", labelVi: "Nhiệt độ (Nước)", symbol: "t", unit: "°C", min: -40, max: 150, step: 5, defaultValue: 25, descriptionVi: "< 0°C Rắn, 0–100°C Lỏng, > 100°C Khí" },
    ],
    compute: (p) => {
      const stateVi = p.tempC < 0 ? "Thể Rắn (Tinh thể đá)" : p.tempC < 100 ? "Thể Lỏng (Trượt linh hoạt)" : "Thể Khí (Chuyển động hỗn loạn)";
      return {
        primaryLabelVi: stateVi,
        primaryValue: Number((p.tempC + 273.15).toFixed(1)),
        primaryUnit: "K",
        metrics: [
          { labelVi: "Nhiệt độ °C", value: `${p.tempC} °C` },
          { labelVi: "Tốc độ rung/nhiệt", value: p.tempC < 0 ? "Dao động quanh nút mạng" : p.tempC < 100 ? "Trượt tự do trong khối" : "Bay nhanh khắp bình chứa" },
        ],
        explanationVi: `Ở ${p.tempC} °C (${(p.tempC + 273.15).toFixed(1)} K), các phân tử nước tồn tại ở trạng thái: ${stateVi}.`,
      };
    },
  },
  "galvanic-cell": {
    slug: "galvanic-cell",
    titleVi: "Pin Điện Hóa Galvani & Sức điện động Chuẩn",
    formulaLatex: "E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}",
    visualKind: "galvanic",
    parameters: [
      { key: "eCat", labelVi: "Thế điện cực cực dương (Cathode)", symbol: "E°₊", unit: "V", min: -0.5, max: 1.5, step: 0.02, defaultValue: 0.34, descriptionVi: "Cu²⁺/Cu = +0.34 V, Ag⁺/Ag = +0.80 V" },
      { key: "eAno", labelVi: "Thế điện cực cực âm (Anode)", symbol: "E°₋", unit: "V", min: -2.4, max: 0.2, step: 0.02, defaultValue: -0.76, descriptionVi: "Zn²⁺/Zn = -0.76 V, Fe²⁺/Fe = -0.44 V" },
    ],
    compute: (p) => {
      const emf = p.eCat - p.eAno;
      return {
        primaryLabelVi: "Sức điện động chuẩn E°_pin",
        primaryValue: Number(emf.toFixed(2)),
        primaryUnit: "V",
        metrics: [
          { labelVi: "Chiều dòng electron", value: "Anode (−) → Cathode (+)" },
          { labelVi: "Tự diễn biến", value: emf > 0 ? "Có (ΔG° < 0)" : "Không tự phát" },
        ],
        explanationVi: `Pin Zn–Cu kinh điển có E° = 0.34 − (−0.76) = 1.10 V; electron đi từ thanh Kẽm bị oxi hóa qua dây dẫn tới thanh Đồng.`,
      };
    },
  },
  "reaction-enthalpy": {
    slug: "reaction-enthalpy",
    titleVi: "Năng lượng Phản ứng — Tỏa nhiệt & Thu nhiệt",
    formulaLatex: "\\Delta_r H^\\circ = \\sum H_{\\text{sản phẩm}} - \\sum H_{\\text{tham gia}}",
    visualKind: "enthalpy",
    parameters: [
      { key: "hReact", labelVi: "Năng lượng chất tham gia", symbol: "H_đ", unit: "kJ", min: 50, max: 500, step: 10, defaultValue: 300, descriptionVi: "Mức năng lượng ban đầu" },
      { key: "hProd", labelVi: "Năng lượng sản phẩm", symbol: "H_s", unit: "kJ", min: 50, max: 500, step: 10, defaultValue: 180, descriptionVi: "Mức năng lượng sau phản ứng" },
    ],
    compute: (p) => {
      const dh = p.hProd - p.hReact;
      const typeVi = dh < 0 ? "Phản ứng TỎA NHIỆT (ΔH < 0)" : dh > 0 ? "Phản ứng THU NHIỆT (ΔH > 0)" : "Cân bằng nhiệt";
      return {
        primaryLabelVi: typeVi,
        primaryValue: dh,
        primaryUnit: "kJ/mol",
        metrics: [
          { labelVi: "Nhiệt độ môi trường quanh cốc", value: dh < 0 ? "Tăng lên (ấm/nóng)" : dh > 0 ? "Giảm xuống (mát/lạnh)" : "Không đổi" },
          { labelVi: "Độ lớn năng lượng trao đổi |ΔH|", value: `${Math.abs(dh)} kJ/mol` },
        ],
        explanationVi: dh < 0
          ? `Sản phẩm bền năng lượng hơn chất tham gia nên giải phóng ${Math.abs(dh)} kJ/mol nhiệt ra môi trường.`
          : `Hệ hấp thụ ${dh} kJ/mol nhiệt từ môi trường để tạo thành sản phẩm có mức năng lượng cao hơn.`,
      };
    },
  },
};

export function evaluateParametricChemistry(slug: string, params?: Record<string, number>) {
  // Route aliases to best-fit scientific chemistry model
  const aliasMap: Record<string, string> = {
    "protons-neutrons-electrons": "atomic-structure",
    "electron-configuration": "atomic-structure",
    "atomic-spectra": "atomic-structure",
    "mass-conservation": "mole-molar-mass",
    "dissolution-model": "solution-concentration",
    "solubility-curve": "solution-concentration",
    "ionic-dissociation": "solution-concentration",
    "molecular-motion": "states-of-matter",
    "chemical-equilibrium": "reaction-rate-particles",
    "oxidation-number": "galvanic-cell",
  };
  const key = PARAMETRIC_CHEMISTRY_MODELS[slug]
    ? slug
    : aliasMap[slug] || "reaction-rate-particles";
  const spec = PARAMETRIC_CHEMISTRY_MODELS[key];
  const resolved: Record<string, number> = {};
  for (const p of spec.parameters) {
    resolved[p.key] = params?.[p.key] ?? p.defaultValue;
  }
  return { spec, params: resolved, output: spec.compute(resolved) };
}

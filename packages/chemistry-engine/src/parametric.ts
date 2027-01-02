import type { SimulationParameterSpec } from "@aetheria/shared-types";

export type ChemistryVisualKind =
  | "atom"
  | "particles"
  | "solution"
  | "galvanic"
  | "enthalpy"
  | "equilibrium"
  | "ionic-bond"
  | "covalent-bond"
  | "spectra"
  | "solubility"
  | "organic"
  | "vsepr"
  | "indicators"
  | "orbitals"
  | "mass-balance"
  | "electrolyte"
  | "dissolution"
  | "redox-ladder"
  | "thermal-motion"
  | "mole-scale";

export interface ParametricChemistrySpec {
  slug: string;
  titleVi: string;
  formulaLatex: string;
  visualKind: ChemistryVisualKind;
  parameters: SimulationParameterSpec[];
  compute: (params: Record<string, number>) => {
    primaryLabelVi: string;
    primaryValue: number;
    primaryUnit: string;
    metrics: Array<{ labelVi: string; value: string }>;
    explanationVi: string;
  };
}

const ELEMENT_BY_PROTON: Record<number, { sym: string; nameVi: string; config: string }> = {
  1: { sym: "H", nameVi: "Hydro", config: "1s¹" },
  2: { sym: "He", nameVi: "Heli", config: "1s²" },
  3: { sym: "Li", nameVi: "Liti", config: "1s² 2s¹" },
  4: { sym: "Be", nameVi: "Beri", config: "1s² 2s²" },
  5: { sym: "B", nameVi: "Bo", config: "1s² 2s² 2p¹" },
  6: { sym: "C", nameVi: "Cacbon", config: "1s² 2s² 2p²" },
  7: { sym: "N", nameVi: "Nitơ", config: "1s² 2s² 2p³" },
  8: { sym: "O", nameVi: "Oxi", config: "1s² 2s² 2p⁴" },
  9: { sym: "F", nameVi: "Flo", config: "1s² 2s² 2p⁵" },
  10: { sym: "Ne", nameVi: "Neon", config: "1s² 2s² 2p⁶" },
  11: { sym: "Na", nameVi: "Natri", config: "[Ne] 3s¹" },
  12: { sym: "Mg", nameVi: "Magie", config: "[Ne] 3s²" },
  13: { sym: "Al", nameVi: "Nhôm", config: "[Ne] 3s² 3p¹" },
  14: { sym: "Si", nameVi: "Silic", config: "[Ne] 3s² 3p²" },
  15: { sym: "P", nameVi: "Photpho", config: "[Ne] 3s² 3p³" },
  16: { sym: "S", nameVi: "Lưu huỳnh", config: "[Ne] 3s² 3p⁴" },
  17: { sym: "Cl", nameVi: "Clo", config: "[Ne] 3s² 3p⁵" },
  18: { sym: "Ar", nameVi: "Argon", config: "[Ne] 3s² 3p⁶" },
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
      const el = ELEMENT_BY_PROTON[Math.round(p.p)] ?? { sym: "?", nameVi: "Nguyên tố", config: "—" };
      const massNum = Math.round(p.p + p.n);
      const charge = Math.round(p.p - p.e);
      const chargeStr = charge === 0 ? "Trung hòa (0)" : charge > 0 ? `Cation (+${charge})` : `Anion (${charge})`;
      return {
        primaryLabelVi: `Nguyên tố ${el.nameVi} (${el.sym}-${massNum})`,
        primaryValue: massNum,
        primaryUnit: "amu (Số khối A)",
        metrics: [
          { labelVi: "Cấu hình electron", value: el.config },
          { labelVi: "Trạng thái điện tích", value: chargeStr },
          { labelVi: "Lớp vỏ Bohr (đơn giản)", value: p.e <= 2 ? `[${p.e}]` : p.e <= 10 ? `[2, ${p.e - 2}]` : `[2, 8, ${p.e - 10}]` },
        ],
        explanationVi: `Số proton Z = ${p.p} xác định duy nhất nguyên tố ${el.nameVi} (${el.config}). Thay đổi neutron tạo đồng vị khác nhau, còn thay đổi electron tạo ion mang điện tích ${chargeStr}.`,
      };
    },
  },
  "ionic-bonding": {
    slug: "ionic-bonding",
    titleVi: "Liên kết Ion — Nhường Nhận Electron & Hút Tĩnh điện",
    formulaLatex: "\\text{Na} + \\text{Cl} \\longrightarrow \\text{Na}^+ + \\text{Cl}^- \\longrightarrow \\text{NaCl}",
    visualKind: "ionic-bond",
    parameters: [
      { key: "transfer", labelVi: "Tiến trình chuyển electron (0–100%)", symbol: "e⁻", unit: "%", min: 0, max: 100, step: 10, defaultValue: 100, descriptionVi: "Kéo từ 0% đến 100% để xem Na nhường 1e⁻ sang Cl" },
      { key: "pairType", labelVi: "Cặp hợp chất (1: NaCl, 2: MgO)", symbol: "hệ", unit: "", min: 1, max: 2, step: 1, defaultValue: 1, descriptionVi: "1 = Na⁺Cl⁻ (nhường 1e⁻), 2 = Mg²⁺O²⁻ (nhường 2e⁻)" },
    ],
    compute: (p) => {
      const isMgO = Math.round(p.pairType) === 2;
      const deltaEN = isMgO ? 2.13 : 2.23;
      const formed = p.transfer >= 80;
      return {
        primaryLabelVi: isMgO ? "Hiệu độ âm điện Δχ (MgO)" : "Hiệu độ âm điện Δχ (NaCl)",
        primaryValue: deltaEN,
        primaryUnit: "(> 1.7 ⇒ Ion)",
        metrics: [
          { labelVi: "Số electron trao đổi", value: isMgO ? "2 e⁻ (Mg → O)" : "1 e⁻ (Na → Cl)" },
          { labelVi: "Trạng thái cặp ion", value: formed ? (isMgO ? "Mg²⁺ và O²⁻ đạt octet bền" : "Na⁺ và Cl⁻ hút tĩnh điện mạnh") : "Đang dịch chuyển electron lớp ngoài..." },
        ],
        explanationVi: isMgO
          ? "Nguyên tử Magie nhường 2 electron lớp ngoài cho Oxi để cả hai đều đạt cấu hình bền vững của khí hiếm Neon (8e⁻ lớp ngoài), tạo liên kết ion Mg²⁺O²⁻."
          : "Nguyên tử Natri (2, 8, 1) nhường 1e⁻ lớp ngoài cho Clo (2, 8, 7) tạo cặp ion trái dấu Na⁺ (2, 8) và Cl⁻ (2, 8, 8) hút nhau bằng lực tĩnh điện Coulomb.",
      };
    },
  },
  "covalent-bonding": {
    slug: "covalent-bonding",
    titleVi: "Liên kết Cộng hóa trị — Góp Chung Cặp Electron",
    formulaLatex: "\\text{H}-\\text{H}, \\quad \\text{O}=\\text{O}, \\quad \\text{N}\\equiv\\text{N}",
    visualKind: "covalent-bond",
    parameters: [
      { key: "bondOrder", labelVi: "Bậc liên kết (1: H₂, 2: O₂, 3: N₂)", symbol: "bậc", unit: "cặp e⁻", min: 1, max: 3, step: 1, defaultValue: 2, descriptionVi: "Số cặp electron dùng chung giữa hai hạt nhân" },
    ],
    compute: (p) => {
      const order = Math.round(p.bondOrder);
      const info =
        order === 1
          ? { name: "Phân tử H₂ (Liên kết đơn)", energy: 436, len: 74, note: "Hai nguyên tử Hydro góp chung 1 cặp electron (2e⁻) để đạt cấu hình bền của Heli." }
          : order === 2
          ? { name: "Phân tử O₂ (Liên kết đôi)", energy: 498, len: 121, note: "Mỗi nguyên tử Oxi góp 2 electron tạo 2 cặp electron dùng chung (liên kết đôi O=O) thỏa quy tắc bát tử." }
          : { name: "Phân tử N₂ (Liên kết ba)", energy: 945, len: 110, note: "Hai nguyên tử Nitơ góp chung 3 cặp electron (N≡N), năng lượng liên kết tới 945 kJ/mol nên khí N₂ rất trơ ở nhiệt độ thường!" };
      return {
        primaryLabelVi: `Năng lượng liên kết (${info.name})`,
        primaryValue: info.energy,
        primaryUnit: "kJ/mol",
        metrics: [
          { labelVi: "Số electron dùng chung", value: `${order * 2} electron (${order} cặp)` },
          { labelVi: "Độ dài liên kết", value: `${info.len} pm` },
        ],
        explanationVi: info.note,
      };
    },
  },
  "atomic-spectra": {
    slug: "atomic-spectra",
    titleVi: "Phổ Vạch Nguyên tử Hydro — Chuyển Mức Năng lượng Bohr",
    formulaLatex: "\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad \\Delta E = \\frac{hc}{\\lambda}",
    visualKind: "spectra",
    parameters: [
      { key: "nHigh", labelVi: "Mức năng lượng ban đầu n₂", symbol: "n₂", unit: "", min: 3, max: 6, step: 1, defaultValue: 3, descriptionVi: "Electron nhảy từ quỹ đạo cao n₂ xuống n₁ = 2 (dãy Balmer)" },
      { key: "nLow", labelVi: "Mức năng lượng đích n₁", symbol: "n₁", unit: "", min: 1, max: 2, step: 1, defaultValue: 2, descriptionVi: "n₁ = 1 (Lyman tử ngoại), n₁ = 2 (Balmer ánh sáng nhìn thấy)" },
    ],
    compute: (p) => {
      const n2 = Math.max(Math.round(p.nLow) + 1, Math.round(p.nHigh));
      const n1 = Math.round(p.nLow);
      const invLambda = 1.097373e7 * (1 / (n1 * n1) - 1 / (n2 * n2));
      const lambdaNm = 1e9 / invLambda;
      const dE = 13.6 * (1 / (n1 * n1) - 1 / (n2 * n2));
      const colorVi =
        n1 === 1
          ? "Tia tử ngoại (Dãy Lyman — mắt thường không thấy)"
          : n2 === 3
          ? "Vạch Đỏ Hα (656 nm)"
          : n2 === 4
          ? "Vạch Lục lam Hβ (486 nm)"
          : n2 === 5
          ? "Vạch Chàm Hγ (434 nm)"
          : "Vạch Tím Hδ (410 nm)";
      return {
        primaryLabelVi: `Bước sóng photon phát xạ (${colorVi})`,
        primaryValue: Number(lambdaNm.toFixed(1)),
        primaryUnit: "nm",
        metrics: [
          { labelVi: "Năng lượng photon ΔE", value: `${dE.toFixed(2)} eV` },
          { labelVi: "Bước chuyển mức", value: `n = ${n2} → n = ${n1}` },
        ],
        explanationVi: `Khi electron rơi từ quỹ đạo n = ${n2} về n = ${n1}, nguyên tử Hydro phát ra một photon có năng lượng chính xác ${dE.toFixed(2)} eV tương ứng bước sóng ${lambdaNm.toFixed(1)} nm (${colorVi}).`,
      };
    },
  },
  "solubility-curve": {
    slug: "solubility-curve",
    titleVi: "Đường cong Độ tan theo Nhiệt độ & Quá trình Kết tinh",
    formulaLatex: "S = \\frac{m_{\\text{ct}}}{m_{\\text{H}_2\\text{O}}} \\times 100\\text{ g}",
    visualKind: "solubility",
    parameters: [
      { key: "tempC", labelVi: "Nhiệt độ dung dịch", symbol: "t", unit: "°C", min: 0, max: 90, step: 5, defaultValue: 40, descriptionVi: "Tăng nhiệt độ làm độ tan KNO₃ tăng rất mạnh" },
      { key: "soluteG", labelVi: "Lượng muối KNO₃ cho vào 100g nước", symbol: "m", unit: "g", min: 10, max: 160, step: 5, defaultValue: 80, descriptionVi: "So với đường cong độ tan S(t) để xác định bão hòa/kết tinh" },
    ],
    compute: (p) => {
      // Empirical KNO3 solubility in g / 100g H2O: S(T) ≈ 13.3 * exp(0.0325 * T)
      const maxSol = Number((13.3 * Math.exp(0.0325 * p.tempC)).toFixed(1));
      const excess = Math.max(0, Number((p.soluteG - maxSol).toFixed(1)));
      const stateVi =
        excess > 0.5
          ? `Quá bão hòa — Kết tinh ${excess} g muối`
          : Math.abs(p.soluteG - maxSol) <= 2
          ? "Dung dịch Bão hòa"
          : `Chưa bão hòa (còn tan thêm ${(maxSol - p.soluteG).toFixed(1)} g)`;
      return {
        primaryLabelVi: `Độ tan cực đại KNO₃ ở ${p.tempC}°C`,
        primaryValue: maxSol,
        primaryUnit: "g / 100g H₂O",
        metrics: [
          { labelVi: "Trạng thái dung dịch", value: stateVi },
          { labelVi: "Muối kết tinh lắng đáy", value: `${excess} g` },
        ],
        explanationVi: `Ở ${p.tempC}°C, 100 g nước hòa tan tối đa ${maxSol} g KNO₃. Khi cho ${p.soluteG} g muối vào, hệ ở trạng thái: ${stateVi}. Nếu hạ nhiệt độ dung dịch bão hòa, phần muối vượt độ tan sẽ tách ra dưới dạng tinh thể đẹp mắt!`,
      };
    },
  },
  "color-indicators": {
    slug: "color-indicators",
    titleVi: "So sánh 4 Chất chỉ thị màu Axit – Bazơ theo pH",
    formulaLatex: "\\text{pH} = -\\log_{10}[\\text{H}^+]",
    visualKind: "indicators",
    parameters: [
      { key: "ph", labelVi: "Độ pH của dung dịch thử", symbol: "pH", unit: "", min: 0, max: 14, step: 0.5, defaultValue: 7, descriptionVi: "Quan sát đồng thời Quỳ tím, Phenolphthalein, Metyl da cam & Bắp cải tím" },
    ],
    compute: (p) => {
      const ph = p.ph;
      const litmus = ph < 5.5 ? "Đỏ hồng" : ph > 8.0 ? "Xanh dương" : "Tím trung tính";
      const phenol = ph < 8.2 ? "Không màu" : ph < 10 ? "Hồng nhạt" : "Hồng cánh sen đậm";
      const methyl = ph < 3.1 ? "Đỏ tươi" : ph < 4.4 ? "Cam" : "Vàng";
      return {
        primaryLabelVi: ph < 7 ? "Môi trường Axit" : ph > 7 ? "Môi trường Bazơ" : "Môi trường Trung tính",
        primaryValue: ph,
        primaryUnit: "pH",
        metrics: [
          { labelVi: "Quỳ tím / Phenolphthalein", value: `${litmus} · ${phenol}` },
          { labelVi: "Metyl da cam", value: methyl },
        ],
        explanationVi: `Ở pH = ${ph}, mỗi chất chỉ thị chuyển màu tại khoảng pH riêng: Quỳ tím (${litmus}), Phenolphthalein (${phenol}), Metyl da cam (${methyl}). Vì vậy cần chọn đúng chất chỉ thị khi chuẩn độ axit–bazơ!`,
      };
    },
  },
  "chemical-equilibrium": {
    slug: "chemical-equilibrium",
    titleVi: "Cân bằng Hóa học & Nguyên lý Le Chatelier (Tổng hợp NH₃)",
    formulaLatex: "\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) \\quad (\\Delta H < 0)",
    visualKind: "equilibrium",
    parameters: [
      { key: "tempC", labelVi: "Nhiệt độ hệ phản ứng", symbol: "T", unit: "°C", min: 200, max: 600, step: 25, defaultValue: 400, descriptionVi: "Phản ứng thuận tỏa nhiệt: tăng T cân bằng dịch sang trái" },
      { key: "pressureAtm", labelVi: "Áp suất tổng", symbol: "P", unit: "atm", min: 10, max: 300, step: 10, defaultValue: 150, descriptionVi: "4 mol khí → 2 mol khí: tăng P cân bằng dịch sang phải tạo NH₃" },
    ],
    compute: (p) => {
      // Simplified educational yield model reflecting Haber-Bosch Le Chatelier trends
      const tempFactor = Math.max(0.08, 1 - (p.tempC - 200) / 520);
      const pressFactor = Math.min(1, 0.25 + (p.pressureAtm / 300) * 0.75);
      const nh3YieldPct = Math.min(92, Math.max(5, Math.round(tempFactor * pressFactor * 95)));
      const shiftVi =
        p.pressureAtm >= 180 && p.tempC <= 400
          ? "Chuyển dịch mạnh theo CHIỀU THUẬN (tạo nhiều NH₃)"
          : p.tempC >= 500
          ? "Chuyển dịch theo CHIỀU NGHỊCH (phân hủy NH₃ vì T cao)"
          : "Trạng thái cân bằng trung gian (v_thuận = v_nghịch)";
      return {
        primaryLabelVi: "Hiệu suất tạo Amoniac (NH₃) tại cân bằng",
        primaryValue: nh3YieldPct,
        primaryUnit: "%",
        metrics: [
          { labelVi: "Chiều chuyển dịch Le Chatelier", value: shiftVi },
          { labelVi: "Số mol khí (Trái → Phải)", value: "4 mol → 2 mol (giảm thể tích)" },
        ],
        explanationVi: `Theo nguyên lý Le Chatelier: tăng áp suất lên ${p.pressureAtm} atm thúc đẩy chiều giảm số mol khí (tạo NH₃), còn tăng nhiệt độ lên ${p.tempC}°C lại dịch cân bằng theo chiều thu nhiệt (nghịch). Trong công nghiệp Haber–Bosch người ta chọn ~400–450°C cùng xúc tác Fe để dung hòa tốc độ và hiệu suất.`,
      };
    },
  },
  "organic-structures": {
    slug: "organic-structures",
    titleVi: "Cấu trúc Hữu cơ, Đồng phân & Chuỗi Polymer",
    formulaLatex: "\\text{C}_n\\text{H}_{2n+2}, \\quad (-\\text{CH}_2-\\text{CH}_2-)_n",
    visualKind: "organic",
    parameters: [
      { key: "carbons", labelVi: "Số nguyên tử Cacbon (n)", symbol: "n", unit: "C", min: 2, max: 6, step: 1, defaultValue: 4, descriptionVi: "Từ n = 4 bắt đầu xuất hiện đồng phân mạch nhánh!" },
      { key: "branched", labelVi: "Dạng mạch (0: Thẳng, 1: Nhánh)", symbol: "dạng", unit: "", min: 0, max: 1, step: 1, defaultValue: 0, descriptionVi: "So sánh mạch thẳng (n-ankan) và mạch phân nhánh (iso-ankan)" },
    ],
    compute: (p) => {
      const n = Math.round(p.carbons);
      const isBranched = Math.round(p.branched) === 1 && n >= 4;
      const hCount = 2 * n + 2;
      const molar = n * 12 + hCount;
      const isoCount = n <= 3 ? 1 : n === 4 ? 2 : n === 5 ? 3 : 5;
      const names: Record<number, string> = { 2: "Etan", 3: "Propan", 4: isBranched ? "Isobutan (2-metylpropan)" : "n-Butan", 5: isBranched ? "Isopentan (2-metylbutan)" : "n-Pentan", 6: isBranched ? "2-Metylpentan" : "n-Hexan" };
      return {
        primaryLabelVi: `${names[n] ?? "Ankan"} (C${n}H${hCount})`,
        primaryValue: molar,
        primaryUnit: "g/mol",
        metrics: [
          { labelVi: "Số đồng phân mạch cacbon", value: `${isoCount} đồng phân cấu tạo` },
          { labelVi: "Kiểu mạch đang xem", value: isBranched ? "Mạch phân nhánh (t° sôi thấp hơn)" : "Mạch cacbon không nhánh" },
        ],
        explanationVi: `Công thức C${n}H${hCount} có ${isoCount} đồng phân cấu tạo. Các đồng phân có cùng công thức phân tử nhưng khác cách sắp xếp khung cacbon nên có nhiệt độ sôi và tính chất vật lý khác nhau.`,
      };
    },
  },
  "molecular-geometry": {
    slug: "molecular-geometry",
    titleVi: "Hình học Phân tử (VSEPR) & Độ Phân cực",
    formulaLatex: "\\vec{\\mu}_{\\text{total}} = \\sum \\vec{\\mu}_i",
    visualKind: "vsepr",
    parameters: [
      { key: "shapeType", labelVi: "Mô hình (1:CO₂, 2:H₂O, 3:BF₃, 4:NH₃, 5:CH₄)", symbol: "mẫu", unit: "", min: 1, max: 5, step: 1, defaultValue: 2, descriptionVi: "Quan sát góc liên kết VSEPR và tổng vector lưỡng cực" },
    ],
    compute: (p) => {
      const t = Math.round(p.shapeType);
      const specs: Record<number, { name: string; angle: number; geo: string; polar: string; note: string }> = {
        1: { name: "CO₂ (O=C=O)", angle: 180, geo: "Đường thẳng (AX₂)", polar: "Không phân cực (μ = 0 D)", note: "Hai liên kết C=O có cực nhưng ngược chiều 180° nên hai vector lưỡng cực triệt tiêu hoàn toàn!" },
        2: { name: "H₂O (Nước)", angle: 104.5, geo: "Gấp khúc chữ V (AX₂E₂)", polar: "Phân cực mạnh (μ = 1.85 D)", note: "Hai cặp electron tự do trên O đẩy mạnh làm góc H–O–H thu hẹp còn 104.5°, tổng hai vector lưỡng cực hướng về O." },
        3: { name: "BF₃ (Bo triflorua)", angle: 120, geo: "Tam giác phẳng (AX₃)", polar: "Không phân cực (μ = 0 D)", note: "Ba liên kết B–F đối xứng đều 120° trong một mặt phẳng nên tổng vector lưỡng cực bằng 0." },
        4: { name: "NH₃ (Amoniac)", angle: 107, geo: "Chóp tam giác (AX₃E)", polar: "Phân cực (μ = 1.47 D)", note: "Một cặp electron tự do ở đỉnh đẩy ba liên kết N–H xuống tạo góc 107°, phân tử bất đối xứng nên phân cực." },
        5: { name: "CH₄ (Metan)", angle: 109.5, geo: "Tứ diện đều (AX₄)", polar: "Không phân cực (μ = 0 D)", note: "Bốn liên kết C–H hướng về 4 đỉnh tứ diện đều góc 109.5°, đối xứng hoàn hảo nên không phân cực." },
      };
      const cur = specs[t] ?? specs[2];
      return {
        primaryLabelVi: `Góc liên kết ${cur.name}`,
        primaryValue: cur.angle,
        primaryUnit: "°",
        metrics: [
          { labelVi: "Dạng hình học VSEPR", value: cur.geo },
          { labelVi: "Tính phân cực tổng", value: cur.polar },
        ],
        explanationVi: cur.note,
      };
    },
  },
  "mole-molar-mass": {
    slug: "mole-molar-mass",
    titleVi: "Mol, Khối lượng Mol & Thể tích Khí chuẩn",
    formulaLatex: "n = \\frac{m}{M}, \\quad V_{\\text{STP}} = 24.79\\cdot n",
    visualKind: "mole-scale",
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
    formulaLatex: "E_{\\text{th}} \\propto T(\\text{K})",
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
    formulaLatex: "\\Delta_r H^\\circ = \\sum H_{\\text{prod}} - \\sum H_{\\text{react}}",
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
  "electron-configuration": {
    slug: "electron-configuration",
    titleVi: "Cấu hình Electron — Giản đồ Ô lượng tử Aufbau & Hund",
    formulaLatex: "1s^2\\;2s^2\\;2p^6\\;3s^2\\;3p^6\\;4s^2",
    visualKind: "orbitals",
    parameters: [
      { key: "Z", labelVi: "Số hiệu nguyên tử Z (Số electron)", symbol: "Z", unit: "e⁻", min: 1, max: 20, step: 1, defaultValue: 8, descriptionVi: "Điền dần electron vào các phân lớp 1s, 2s, 2p, 3s, 3p, 4s theo quy tắc Hund" },
    ],
    compute: (p) => {
      const z = Math.max(1, Math.min(20, Math.round(p.Z)));
      const extra: Record<number, { sym: string; nameVi: string; config: string }> = {
        ...ELEMENT_BY_PROTON,
        19: { sym: "K", nameVi: "Kali", config: "[Ar] 4s¹" },
        20: { sym: "Ca", nameVi: "Canxi", config: "[Ar] 4s²" },
      };
      const el = extra[z] ?? { sym: "?", nameVi: "Nguyên tố", config: "—" };
      const outer = z <= 2 ? z : z <= 10 ? z - 2 : z <= 18 ? z - 10 : z - 18;
      const period = z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : 4;
      const kindVi = z === 2 || z === 10 || z === 18 ? "Khí hiếm (lớp ngoài bão hòa)" : outer <= 3 && z > 2 ? "Kim loại (dễ nhường e⁻)" : "Phi kim (dễ nhận/góp chung e⁻)";
      return {
        primaryLabelVi: `${el.nameVi} (${el.sym}, Z = ${z}) — ${el.config}`,
        primaryValue: outer,
        primaryUnit: "e⁻ lớp ngoài cùng",
        metrics: [
          { labelVi: "Chu kỳ (Số lớp e⁻)", value: `Chu kỳ ${period}` },
          { labelVi: "Tính chất đặc trưng", value: kindVi },
        ],
        explanationVi: `Electron điền theo thứ tự năng lượng tăng dần (nguyên lý vững bền Aufbau) và ưu tiên điền độc thân cùng chiều spin trước khi ghép đôi trong phân lớp p (quy tắc Hund).`,
      };
    },
  },
  "mass-conservation": {
    slug: "mass-conservation",
    titleVi: "Định luật Bảo toàn Khối lượng — Bình Kín & Bình Hở",
    formulaLatex: "m_A + m_B = m_C + m_D",
    visualKind: "mass-balance",
    parameters: [
      { key: "mSolid", labelVi: "Khối lượng đá vôi CaCO₃", symbol: "m₁", unit: "g", min: 5, max: 50, step: 5, defaultValue: 10, descriptionVi: "Tác dụng với dung dịch axit HCl" },
      { key: "mAcid", labelVi: "Khối lượng dung dịch HCl", symbol: "m₂", unit: "g", min: 50, max: 200, step: 10, defaultValue: 100, descriptionVi: "Dung dịch trong bình tam giác" },
      { key: "sealed", labelVi: "Đậy nút kín bình (1: Kín, 0: Mở nắp)", symbol: "nắp", unit: "", min: 0, max: 1, step: 1, defaultValue: 1, descriptionVi: "So sánh số chỉ cân khi giữ khí CO₂ bên trong vs để khí bay ra ngoài" },
    ],
    compute: (p) => {
      const mBefore = p.mSolid + p.mAcid;
      const co2Gas = Number((p.mSolid * 0.44).toFixed(2)); // 44/100 molar ratio
      const isSealed = Math.round(p.sealed) === 1;
      const mAfter = isSealed ? mBefore : Number((mBefore - co2Gas).toFixed(2));
      return {
        primaryLabelVi: isSealed ? "Số chỉ cân sau phản ứng (Bình kín — Bảo toàn!)" : "Số chỉ cân sau phản ứng (Bình hở — CO₂ thoát ra)",
        primaryValue: mAfter,
        primaryUnit: "g",
        metrics: [
          { labelVi: "Tổng khối lượng trước phản ứng", value: `${mBefore.toFixed(2)} g` },
          { labelVi: "Khí CO₂ sinh ra", value: `${co2Gas} g (${isSealed ? "giữ kín trong bình" : "đã bay ra không khí"})` },
        ],
        explanationVi: isSealed
          ? `Trong bình đậy kín, tổng khối lượng trước (${mBefore} g) và sau phản ứng (${mAfter} g) bằng nhau tuyệt đối vì số nguyên tử mọi nguyên tố được bảo toàn!`
          : `Khi mở nắp, ${co2Gas} g khí CO₂ thoát ra không khí làm cân giảm còn ${mAfter} g — nhưng tổng khối lượng dung dịch + khí CO₂ vẫn bằng đúng ${mBefore} g!`,
      };
    },
  },
  "ionic-dissociation": {
    slug: "ionic-dissociation",
    titleVi: "Sự Phân li Ion & Kiểm tra Độ Dẫn điện Dung dịch",
    formulaLatex: "\\text{NaCl} \\rightarrow \\text{Na}^+ + \\text{Cl}^-, \\quad \\text{CH}_3\\text{COOH} \\rightleftharpoons \\text{H}^+ + \\text{CH}_3\\text{COO}^-",
    visualKind: "electrolyte",
    parameters: [
      { key: "solType", labelVi: "Loại chất tan (1: Đường, 2: Giấm, 3: Muối NaCl)", symbol: "chất", unit: "", min: 1, max: 3, step: 1, defaultValue: 3, descriptionVi: "1 = Không điện li, 2 = Điện li yếu, 3 = Điện li mạnh" },
      { key: "conc", labelVi: "Nồng độ dung dịch", symbol: "C_M", unit: "M", min: 0.1, max: 2, step: 0.1, defaultValue: 1, descriptionVi: "Mật độ chất tan trong cốc đo dẫn điện" },
    ],
    compute: (p) => {
      const t = Math.round(p.solType);
      const alpha = t === 1 ? 0 : t === 2 ? 0.06 : 1.0;
      const ionConc = Number((2 * p.conc * alpha).toFixed(3));
      const brightness = Math.min(100, Math.round(ionConc * 55));
      const label = t === 1 ? "Chất KHÔNG điện li (C₁₂H₂₂O₁₁)" : t === 2 ? "Chất điện li YẾU (CH₃COOH)" : "Chất điện li MẠNH (NaCl)";
      return {
        primaryLabelVi: `Độ sáng bóng đèn mạch thử (${label})`,
        primaryValue: brightness,
        primaryUnit: "%",
        metrics: [
          { labelVi: "Độ điện li α", value: `${Math.round(alpha * 100)}%` },
          { labelVi: "Tổng nồng độ ion tự do", value: `${ionConc} M` },
        ],
        explanationVi: t === 1
          ? "Phân tử đường saccarozơ tan trong nước nhưng KHÔNG phân li thành ion nên dung dịch không dẫn điện, bóng đèn tắt."
          : t === 2
          ? "Axit axetic chỉ phân li một phần nhỏ (~6%) thành ion H⁺ và CH₃COO⁻ nên bóng đèn chỉ sáng mờ."
          : "Muối ăn NaCl phân li hoàn toàn 100% thành các ion Na⁺ và Cl⁻ chuyển động tự do giúp dẫn điện mạnh, đèn sáng rực!",
      };
    },
  },
  "dissolution-model": {
    slug: "dissolution-model",
    titleVi: "Cơ chế Hòa tan Tinh thể bằng Phân tử Nước (Solvat hóa)",
    formulaLatex: "\\text{NaCl}(s) \\xrightarrow{\\text{H}_2\\text{O}} \\text{Na}^+(aq) + \\text{Cl}^-(aq)",
    visualKind: "dissolution",
    parameters: [
      { key: "progress", labelVi: "Tiến trình hòa tan & khuấy", symbol: "t", unit: "%", min: 0, max: 100, step: 10, defaultValue: 60, descriptionVi: "Quan sát phân tử nước lưỡng cực tách dần ion khỏi tinh thể" },
      { key: "tempC", labelVi: "Nhiệt độ nước", symbol: "T", unit: "°C", min: 10, max: 90, step: 10, defaultValue: 40, descriptionVi: "Nước càng nóng, phân tử va chạm mạnh và hòa tan càng nhanh" },
    ],
    compute: (p) => {
      const dissolvedPct = Math.min(100, Math.round(p.progress * (0.7 + p.tempC / 140)));
      return {
        primaryLabelVi: "Tỉ lệ tinh thể đã tách thành ion ngậm nước",
        primaryValue: dissolvedPct,
        primaryUnit: "%",
        metrics: [
          { labelVi: "Đầu δ⁻ (Oxi) của H₂O", value: "Hút & bao bọc cation Na⁺" },
          { labelVi: "Đầu δ⁺ (Hydro) của H₂O", value: "Hút & bao bọc anion Cl⁻" },
        ],
        explanationVi: `Phân tử nước có tính phân cực (O mang δ⁻, H mang δ⁺) tấn công bề mặt tinh thể muối, kéo rời từng ion Na⁺ và Cl⁻ ra phân tán đều trong dung dịch.`,
      };
    },
  },
  "oxidation-number": {
    slug: "oxidation-number",
    titleVi: "Số Oxi hóa & Quá trình Trao đổi Electron (Oxi hóa – Khử)",
    formulaLatex: "\\text{Zn}^0 + \\text{Cu}^{2+} \\longrightarrow \\text{Zn}^{2+} + \\text{Cu}^0",
    visualKind: "redox-ladder",
    parameters: [
      { key: "rxn", labelVi: "Phản ứng (1: Zn+Cu²⁺, 2: Mg+O₂, 3: Fe+Cl₂)", symbol: "hệ", unit: "", min: 1, max: 3, step: 1, defaultValue: 1, descriptionVi: "Quan sát chất khử (tăng số oxi hóa) và chất oxi hóa (giảm số oxi hóa)" },
    ],
    compute: (p) => {
      const r = Math.round(p.rxn);
      const cfg =
        r === 1
          ? { title: "Zn⁰ → Zn⁺² (Khử) · Cu⁺² → Cu⁰ (Oxi hóa)", ne: 2, red: "Zn (0 → +2, nhường 2e⁻)", ox: "Cu²⁺ (+2 → 0, nhận 2e⁻)", note: "Khử cho — O nhận: Kẽm nhường 2e⁻ nên số oxi hóa tăng (bị oxi hóa), ion Cu²⁺ nhận 2e⁻ nên số oxi hóa giảm (bị khử)." }
          : r === 2
          ? { title: "2Mg⁰ + O₂⁰ → 2Mg⁺²O⁻²", ne: 4, red: "Mg (0 → +2, nhường 2e⁻/ng.tử)", ox: "O₂ (0 → -2, nhận 4e⁻/ph.tử)", note: "Mỗi nguyên tử Magie nhường 2 electron cho nguyên tử Oxi tạo oxit bazơ MgO." }
          : { title: "2Fe⁰ + 3Cl₂⁰ → 2Fe⁺³Cl₃⁻¹", ne: 6, red: "Fe (0 → +3, nhường 3e⁻/ng.tử)", ox: "Cl₂ (0 → -1, nhận 2e⁻/ph.tử)", note: "Khí Clo có tính oxi hóa mạnh đưa Sắt từ 0 lên mức oxi hóa cao nhất +3 (tổng trao đổi 6 electron trong phương trình cân bằng)." };
      return {
        primaryLabelVi: cfg.title,
        primaryValue: cfg.ne,
        primaryUnit: "e⁻ trao đổi",
        metrics: [
          { labelVi: "Chất khử (Nhường e⁻, tăng)", value: cfg.red },
          { labelVi: "Chất oxi hóa (Nhận e⁻, giảm)", value: cfg.ox },
        ],
        explanationVi: cfg.note,
      };
    },
  },
  "molecular-motion": {
    slug: "molecular-motion",
    titleVi: "Chuyển động Nhiệt Hỗn loạn & Tốc độ Phân tử khí",
    formulaLatex: "v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}",
    visualKind: "thermal-motion",
    parameters: [
      { key: "tempC", labelVi: "Nhiệt độ khí", symbol: "t", unit: "°C", min: -50, max: 300, step: 10, defaultValue: 25, descriptionVi: "Tăng nhiệt độ làm các phân tử chuyển động và va chạm nhanh hơn rõ rệt" },
      { key: "molarG", labelVi: "Khối lượng mol khí M", symbol: "M", unit: "g/mol", min: 2, max: 44, step: 2, defaultValue: 28, descriptionVi: "H₂ = 2, He = 4, N₂ = 28, O₂ = 32, CO₂ = 44" },
    ],
    compute: (p) => {
      const T = p.tempC + 273.15;
      const vRms = Math.sqrt((3 * 8.314 * T) / (p.molarG * 1e-3));
      const ekAvg = 1.5 * 1.38e-23 * T;
      return {
        primaryLabelVi: "Tốc độ căn quân phương phân tử v_rms",
        primaryValue: Math.round(vRms),
        primaryUnit: "m/s",
        metrics: [
          { labelVi: "Nhiệt độ tuyệt đối T", value: `${T.toFixed(1)} K` },
          { labelVi: "Động năng tịnh tiến TB", value: `${(ekAvg * 1e21).toFixed(2)} × 10⁻²¹ J` },
        ],
        explanationVi: `Phân tử nhẹ (như H₂, M = 2) hoặc ở nhiệt độ cao chuyển động hỗn loạn nhanh hơn nhiều (v_rms = ${Math.round(vRms)} m/s) theo thuyết động học phân tử!`,
      };
    },
  },
};

export function evaluateParametricChemistry(slug: string, params?: Record<string, number>) {
  // Route every Chemistry catalog slug to its accurate domain model
  const aliasMap: Record<string, string> = {
    "protons-neutrons-electrons": "atomic-structure",
    "isomerism-explorer": "organic-structures",
    "polymer-chains": "organic-structures",
    "molecular-polarity": "molecular-geometry",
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

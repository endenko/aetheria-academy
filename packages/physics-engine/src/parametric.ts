import type { SimulationParameterSpec } from "@aetheria/shared-types";

export interface ParametricPhysicsSpec {
  slug: string;
  formulaLatex: string;
  visualKind:
    | "motion-track"
    | "spring"
    | "inclined-plane"
    | "lever"
    | "pulley"
    | "pressure"
    | "buoyancy-tank"
    | "energy-bar"
    | "collision"
    | "orbit"
    | "wave"
    | "optics"
    | "circuit"
    | "field"
    | "thermal"
    | "gas-piston"
    | "photoelectric";
  parameters: SimulationParameterSpec[];
  compute: (params: Record<string, number>, t: number) => {
    primaryLabelVi: string;
    primaryValue: number;
    primaryUnit: string;
    visualProgress: number; // 0..1 normalized cue for SVG animation
    metrics: Array<{ labelVi: string; value: number; unit: string }>;
    explanationVi: string;
  };
}

export const PARAMETRIC_PHYSICS_MODELS: Record<string, ParametricPhysicsSpec> = {
  "uniform-linear-motion": {
    slug: "uniform-linear-motion",
    formulaLatex: "x = x_0 + v \\cdot t",
    visualKind: "motion-track",
    parameters: [
      { key: "x0", labelVi: "Tọa độ đầu", symbol: "x₀", unit: "m", min: 0, max: 20, step: 1, defaultValue: 0, descriptionVi: "Vị trí xuất phát" },
      { key: "v", labelVi: "Vận tốc đều", symbol: "v", unit: "m/s", min: -15, max: 15, step: 0.5, defaultValue: 5, descriptionVi: "Vận tốc không đổi" },
    ],
    compute: (p, t) => {
      const x = p.x0 + p.v * t;
      return {
        primaryLabelVi: "Tọa độ x(t)",
        primaryValue: Number(x.toFixed(2)),
        primaryUnit: "m",
        visualProgress: (((x % 60) + 60) % 60) / 60,
        metrics: [
          { labelVi: "Quãng đường", value: Number(Math.abs(p.v * t).toFixed(2)), unit: "m" },
          { labelVi: "Vận tốc", value: p.v, unit: "m/s" },
          { labelVi: "Gia tốc", value: 0, unit: "m/s²" },
        ],
        explanationVi: `Vật chuyển động thẳng đều với vận tốc không đổi ${p.v} m/s; đồ thị x(t) là đường thẳng hệ số góc ${p.v}.`,
      };
    },
  },
  "uniformly-accelerated-motion": {
    slug: "uniformly-accelerated-motion",
    formulaLatex: "s = v_0 t + \\frac{1}{2}at^2, \\quad v = v_0 + at",
    visualKind: "motion-track",
    parameters: [
      { key: "v0", labelVi: "Vận tốc đầu", symbol: "v₀", unit: "m/s", min: -10, max: 20, step: 0.5, defaultValue: 2, descriptionVi: "Vận tốc lúc t = 0" },
      { key: "a", labelVi: "Gia tốc", symbol: "a", unit: "m/s²", min: -10, max: 10, step: 0.5, defaultValue: 3, descriptionVi: "Độ biến thiên vận tốc mỗi giây" },
    ],
    compute: (p, t) => {
      const v = p.v0 + p.a * t;
      const s = p.v0 * t + 0.5 * p.a * t * t;
      return {
        primaryLabelVi: "Độ dịch chuyển s(t)",
        primaryValue: Number(s.toFixed(2)),
        primaryUnit: "m",
        visualProgress: Math.max(0, Math.min(1, (s + 20) / 140)),
        metrics: [
          { labelVi: "Vận tốc tức thời", value: Number(v.toFixed(2)), unit: "m/s" },
          { labelVi: "Gia tốc", value: p.a, unit: "m/s²" },
          { labelVi: "Thời gian", value: Number(t.toFixed(2)), unit: "s" },
        ],
        explanationVi:
          p.a === 0
            ? "Khi a = 0, vật chuyển động thẳng đều với vận tốc không đổi."
            : p.a > 0
            ? `Gia tốc dương ${p.a} m/s² làm vận tốc tăng tuyến tính theo thời gian.`
            : `Gia tốc âm ${p.a} m/s² làm vật chậm dần khi v > 0 rồi đổi chiều.`,
      };
    },
  },
  "friction-force": {
    slug: "friction-force",
    formulaLatex: "F_{\\text{ms}} = \\mu \\cdot m \\cdot g",
    visualKind: "motion-track",
    parameters: [
      { key: "mu", labelVi: "Hệ số ma sát", symbol: "μ", unit: "", min: 0, max: 1, step: 0.05, defaultValue: 0.3, descriptionVi: "Băng ~0.05, Gỗ ~0.3, Cao su ~0.8" },
      { key: "m", labelVi: "Khối lượng vật", symbol: "m", unit: "kg", min: 1, max: 50, step: 1, defaultValue: 10, descriptionVi: "Khối lượng chuẩn SI" },
      { key: "Fpull", labelVi: "Lực kéo ngang", symbol: "F", unit: "N", min: 0, max: 200, step: 5, defaultValue: 40, descriptionVi: "So sánh với ma sát nghỉ cực đại" },
    ],
    compute: (p, t) => {
      const fMax = p.mu * p.m * 9.8;
      const moves = p.Fpull > fMax;
      const a = moves ? (p.Fpull - fMax) / p.m : 0;
      const actualFms = moves ? fMax : p.Fpull;
      return {
        primaryLabelVi: moves ? "Lực ma sát trượt" : "Lực ma sát nghỉ (Chưa trượt)",
        primaryValue: Number(actualFms.toFixed(2)),
        primaryUnit: "N",
        visualProgress: moves ? Math.min(1, 0.1 + 0.5 * a * t * t * 0.05) : 0.1,
        metrics: [
          { labelVi: "Ma sát cực đại μN", value: Number(fMax.toFixed(2)), unit: "N" },
          { labelVi: "Gia tốc vật", value: Number(a.toFixed(2)), unit: "m/s²" },
        ],
        explanationVi: moves
          ? `Lực kéo (${p.Fpull} N) thắng ma sát cực đại (${fMax.toFixed(1)} N) nên vật trượt với gia tốc a = ${a.toFixed(2)} m/s².`
          : `Lực kéo (${p.Fpull} N) ≤ ma sát cực đại (${fMax.toFixed(1)} N), ma sát nghỉ cân bằng giữ vật đứng yên.`,
      };
    },
  },
  "hookes-law-spring": {
    slug: "hookes-law-spring",
    formulaLatex: "F_{\\text{đh}} = k \\cdot |\\Delta l|, \\quad E_t = \\frac{1}{2}k(\\Delta l)^2",
    visualKind: "spring",
    parameters: [
      { key: "k", labelVi: "Độ cứng lò xo", symbol: "k", unit: "N/m", min: 10, max: 500, step: 10, defaultValue: 100, descriptionVi: "Hệ số đàn hồi" },
      { key: "dx", labelVi: "Độ biến dạng", symbol: "Δl", unit: "m", min: 0.01, max: 0.5, step: 0.01, defaultValue: 0.15, descriptionVi: "Độ giãn lò xo" },
    ],
    compute: (p) => {
      const f = p.k * p.dx;
      const e = 0.5 * p.k * p.dx * p.dx;
      return {
        primaryLabelVi: "Lực đàn hồi",
        primaryValue: Number(f.toFixed(2)),
        primaryUnit: "N",
        visualProgress: Math.min(1, p.dx / 0.5),
        metrics: [
          { labelVi: "Thế năng đàn hồi", value: Number(e.toFixed(3)), unit: "J" },
          { labelVi: "Khối lượng treo cân bằng", value: Number((f / 9.8).toFixed(2)), unit: "kg" },
        ],
        explanationVi: `Trong giới hạn đàn hồi, lực đàn hồi tỉ lệ thuận với độ giãn: F = ${p.k} × ${p.dx} = ${f.toFixed(2)} N.`,
      };
    },
  },
  "inclined-plane": {
    slug: "inclined-plane",
    formulaLatex: "a = g(\\sin\\alpha - \\mu\\cos\\alpha)",
    visualKind: "inclined-plane",
    parameters: [
      { key: "alpha", labelVi: "Góc nghiêng", symbol: "α", unit: "°", min: 5, max: 65, step: 1, defaultValue: 30, descriptionVi: "Góc nghiêng so với mặt ngang" },
      { key: "mu", labelVi: "Hệ số ma sát", symbol: "μ", unit: "", min: 0, max: 0.8, step: 0.05, defaultValue: 0.1, descriptionVi: "Độ nhám mặt dốc" },
      { key: "m", labelVi: "Khối lượng vật", symbol: "m", unit: "kg", min: 1, max: 30, step: 1, defaultValue: 5, descriptionVi: "Khối lượng khối gỗ" },
    ],
    compute: (p, t) => {
      const rad = (p.alpha * Math.PI) / 180;
      const a = Math.max(0, 9.8 * (Math.sin(rad) - p.mu * Math.cos(rad)));
      const px = p.m * 9.8 * Math.sin(rad);
      const n = p.m * 9.8 * Math.cos(rad);
      return {
        primaryLabelVi: "Gia tốc trượt xuống dốc",
        primaryValue: Number(a.toFixed(2)),
        primaryUnit: "m/s²",
        visualProgress: p.alpha / 65,
        metrics: [
          { labelVi: "Thành phần P_x", value: Number(px.toFixed(2)), unit: "N" },
          { labelVi: "Áp lực N", value: Number(n.toFixed(2)), unit: "N" },
          { labelVi: "Quãng trượt sau t", value: Number((0.5 * a * t * t).toFixed(2)), unit: "m" },
        ],
        explanationVi: a > 0 ? `Vật trượt xuống dốc nghiêng ${p.alpha}° với gia tốc a = ${a.toFixed(2)} m/s².` : "Ma sát lớn hơn thành phần trọng lực trượt nên vật đứng yên trên dốc.",
      };
    },
  },
  "lever-equilibrium": {
    slug: "lever-equilibrium",
    formulaLatex: "M_1 = M_2 \\iff F_1 d_1 = F_2 d_2",
    visualKind: "lever",
    parameters: [
      { key: "F1", labelVi: "Lực bên trái", symbol: "F₁", unit: "N", min: 5, max: 100, step: 5, defaultValue: 40, descriptionVi: "Trọng lượng vật trái" },
      { key: "d1", labelVi: "Cánh tay đòn trái", symbol: "d₁", unit: "m", min: 0.2, max: 3, step: 0.1, defaultValue: 1.5, descriptionVi: "Khoảng cách tới điểm tựa O" },
      { key: "F2", labelVi: "Lực bên phải", symbol: "F₂", unit: "N", min: 5, max: 100, step: 5, defaultValue: 30, descriptionVi: "Trọng lượng vật phải" },
      { key: "d2", labelVi: "Cánh tay đòn phải", symbol: "d₂", unit: "m", min: 0.2, max: 3, step: 0.1, defaultValue: 2.0, descriptionVi: "Khoảng cách tới điểm tựa O" },
    ],
    compute: (p) => {
      const m1 = p.F1 * p.d1;
      const m2 = p.F2 * p.d2;
      const diff = m2 - m1;
      const tilt = Math.max(0, Math.min(1, 0.5 + diff / 160));
      return {
        primaryLabelVi: Math.abs(diff) < 0.5 ? "Đòn bẩy CÂN BẰNG!" : diff > 0 ? "Nghiêng sang phải" : "Nghiêng sang trái",
        primaryValue: Number(Math.abs(diff).toFixed(2)),
        primaryUnit: "N·m",
        visualProgress: tilt,
        metrics: [
          { labelVi: "Mômen trái M₁", value: Number(m1.toFixed(2)), unit: "N·m" },
          { labelVi: "Mômen phải M₂", value: Number(m2.toFixed(2)), unit: "N·m" },
        ],
        explanationVi:
          Math.abs(diff) < 0.5
            ? `M₁ = M₂ = ${m1.toFixed(1)} N·m: Đòn bẩy cân bằng hoàn hảo theo quy tắc Archimedes!`
            : `Chênh lệch mômen ${Math.abs(diff).toFixed(1)} N·m làm thanh nghiêng về phía có mômen lớn hơn.`,
      };
    },
  },
  "pulley-system": {
    slug: "pulley-system",
    formulaLatex: "F = \\frac{P}{n}, \\quad s_{\\text{kéo}} = n \\cdot h",
    visualKind: "pulley",
    parameters: [
      { key: "mass", labelVi: "Khối lượng vật nâng", symbol: "m", unit: "kg", min: 5, max: 100, step: 5, defaultValue: 20, descriptionVi: "Trọng lượng P = m·g" },
      { key: "strands", labelVi: "Số nhánh dây đỡ", symbol: "n", unit: "nhánh", min: 1, max: 6, step: 1, defaultValue: 2, descriptionVi: "n = 1 cố định, n ≥ 2 có ròng rọc động" },
      { key: "height", labelVi: "Độ cao nâng", symbol: "h", unit: "m", min: 0.5, max: 5, step: 0.5, defaultValue: 2, descriptionVi: "Độ cao cần đưa vật lên" },
    ],
    compute: (p) => {
      const weight = p.mass * 9.8;
      const pullForce = weight / p.strands;
      const ropeLen = p.height * p.strands;
      return {
        primaryLabelVi: "Lực kéo cần thiết F",
        primaryValue: Number(pullForce.toFixed(2)),
        primaryUnit: "N",
        visualProgress: p.strands / 6,
        metrics: [
          { labelVi: "Trọng lượng vật P", value: Number(weight.toFixed(1)), unit: "N" },
          { labelVi: "Đoạn dây phải kéo", value: Number(ropeLen.toFixed(1)), unit: "m" },
          { labelVi: "Công bảo toàn A", value: Number((weight * p.height).toFixed(1)), unit: "J" },
        ],
        explanationVi: `Dùng ${p.strands} nhánh dây giúp lợi ${p.strands} lần về lực (chỉ cần kéo ${pullForce.toFixed(1)} N), nhưng thiệt đúng ${p.strands} lần về đường đi (${ropeLen} m) — công không đổi theo định luật bảo toàn công!`,
      };
    },
  },
  "pressure-solids-fluids": {
    slug: "pressure-solids-fluids",
    formulaLatex: "p = \\frac{F}{S}, \\quad p_{\\text{lỏng}} = \\rho g h",
    visualKind: "pressure",
    parameters: [
      { key: "F", labelVi: "Áp lực vuông góc", symbol: "F", unit: "N", min: 10, max: 1000, step: 10, defaultValue: 200, descriptionVi: "Lực ép lên bề mặt" },
      { key: "S", labelVi: "Diện tích tiếp xúc", symbol: "S", unit: "m²", min: 0.01, max: 1, step: 0.01, defaultValue: 0.1, descriptionVi: "Diện tích càng nhỏ, áp suất càng lớn" },
      { key: "depth", labelVi: "Độ sâu cột nước", symbol: "h", unit: "m", min: 0, max: 20, step: 0.5, defaultValue: 3, descriptionVi: "Tính áp suất thủy tĩnh" },
    ],
    compute: (p) => {
      const pSolid = p.F / p.S;
      const pFluid = 1000 * 9.8 * p.depth;
      return {
        primaryLabelVi: "Áp suất chất rắn",
        primaryValue: Number(pSolid.toFixed(1)),
        primaryUnit: "Pa",
        visualProgress: Math.min(1, pSolid / 10000),
        metrics: [
          { labelVi: "Áp suất kPa", value: Number((pSolid / 1000).toFixed(2)), unit: "kPa" },
          { labelVi: "Áp suất nước ở h", value: Number((pFluid / 1000).toFixed(2)), unit: "kPa" },
        ],
        explanationVi: `Cùng áp lực ${p.F} N nhưng giảm diện tích S = ${p.S} m² làm áp suất tăng lên ${pSolid.toFixed(0)} Pa (giải thích vì sao lưỡi dao sắc dễ cắt hơn).`,
      };
    },
  },
  "archimedes-buoyancy": {
    slug: "archimedes-buoyancy",
    formulaLatex: "F_A = \\rho_{\\text{lỏng}} \\cdot g \\cdot V_{\\text{chìm}}",
    visualKind: "buoyancy-tank",
    parameters: [
      { key: "rhoFluid", labelVi: "Khối lượng riêng lỏng", symbol: "ρ", unit: "kg/m³", min: 600, max: 1400, step: 20, defaultValue: 1000, descriptionVi: "Nước = 1000, Nước biển ~1030" },
      { key: "volume", labelVi: "Thể tích vật", symbol: "V", unit: "m³", min: 0.002, max: 0.05, step: 0.002, defaultValue: 0.01, descriptionVi: "Thể tích hình khối" },
      { key: "rhoObj", labelVi: "Khối lượng riêng vật", symbol: "ρ_vật", unit: "kg/m³", min: 200, max: 2500, step: 50, defaultValue: 700, descriptionVi: "Gỗ ~700, Băng ~917, Nhôm ~2700" },
    ],
    compute: (p) => {
      const weight = p.rhoObj * p.volume * 9.8;
      const maxBuoyancy = p.rhoFluid * p.volume * 9.8;
      const submergedFraction = Math.min(1, p.rhoObj / p.rhoFluid);
      const fa = p.rhoFluid * 9.8 * (p.volume * submergedFraction);
      return {
        primaryLabelVi: "Lực đẩy Archimedes",
        primaryValue: Number(fa.toFixed(2)),
        primaryUnit: "N",
        visualProgress: submergedFraction,
        metrics: [
          { labelVi: "Trọng lượng vật", value: Number(weight.toFixed(2)), unit: "N" },
          { labelVi: "Phần thể tích chìm", value: Number((submergedFraction * 100).toFixed(1)), unit: "%" },
          { labelVi: "Lực đẩy cực đại", value: Number(maxBuoyancy.toFixed(2)), unit: "N" },
        ],
        explanationVi:
          p.rhoObj < p.rhoFluid
            ? `Vật NỔI vì ρ_vật (${p.rhoObj}) < ρ_lỏng (${p.rhoFluid}), chìm ${(submergedFraction * 100).toFixed(1)}% thể tích.`
            : p.rhoObj > p.rhoFluid
            ? `Vật CHÌM vì trọng lượng (${weight.toFixed(1)} N) lớn hơn lực đẩy cực đại (${maxBuoyancy.toFixed(1)} N).`
            : "Vật lơ lửng cân bằng trong lòng chất lỏng.",
      };
    },
  },
  "communicating-vessels": {
    slug: "communicating-vessels",
    formulaLatex: "p_1 = p_2 \\iff \\frac{F_1}{S_1} = \\frac{F_2}{S_2}",
    visualKind: "pressure",
    parameters: [
      { key: "F1", labelVi: "Lực nén pít-tông nhỏ", symbol: "F₁", unit: "N", min: 10, max: 200, step: 10, defaultValue: 50, descriptionVi: "Lực tác dụng đầu vào" },
      { key: "S1", labelVi: "Tiết diện nhỏ", symbol: "S₁", unit: "cm²", min: 2, max: 20, step: 1, defaultValue: 5, descriptionVi: "Tiết diện pít-tông nhỏ" },
      { key: "S2", labelVi: "Tiết diện lớn", symbol: "S₂", unit: "cm²", min: 20, max: 200, step: 10, defaultValue: 100, descriptionVi: "Tiết diện pít-tông nâng" },
    ],
    compute: (p) => {
      const f2 = (p.F1 * p.S2) / p.S1;
      const ratio = p.S2 / p.S1;
      return {
        primaryLabelVi: "Lực nâng máy ép thủy lực F₂",
        primaryValue: Number(f2.toFixed(1)),
        primaryUnit: "N",
        visualProgress: Math.min(1, ratio / 40),
        metrics: [
          { labelVi: "Hệ số khuếch đại lực", value: Number(ratio.toFixed(1)), unit: "lần" },
          { labelVi: "Khối lượng nâng được", value: Number((f2 / 9.8).toFixed(1)), unit: "kg" },
        ],
        explanationVi: `Theo nguyên lý Pascal, áp suất truyền nguyên vẹn mọi hướng nên lực nâng được khuếch đại ${ratio.toFixed(1)} lần đạt ${f2.toFixed(0)} N.`,
      };
    },
  },
  "mechanical-work": {
    slug: "mechanical-work",
    formulaLatex: "A = F \\cdot s \\cdot \\cos\\alpha",
    visualKind: "motion-track",
    parameters: [
      { key: "F", labelVi: "Lực kéo", symbol: "F", unit: "N", min: 0, max: 150, step: 5, defaultValue: 40, descriptionVi: "Độ lớn lực không đổi" },
      { key: "s", labelVi: "Độ dịch chuyển", symbol: "s", unit: "m", min: 0, max: 50, step: 1, defaultValue: 10, descriptionVi: "Quãng đường di chuyển" },
      { key: "alpha", labelVi: "Góc hợp với hướng đi", symbol: "α", unit: "°", min: 0, max: 180, step: 5, defaultValue: 0, descriptionVi: "90° sinh công bằng 0; >90° là công cản" },
    ],
    compute: (p) => {
      const a = p.F * p.s * Math.cos((p.alpha * Math.PI) / 180);
      return {
        primaryLabelVi: a > 0 ? "Công phát động A" : a < 0 ? "Công cản A" : "Lực không sinh công",
        primaryValue: Number(a.toFixed(2)),
        primaryUnit: "J",
        visualProgress: p.s / 50,
        metrics: [
          { labelVi: "cos(α)", value: Number(Math.cos((p.alpha * Math.PI) / 180).toFixed(3)), unit: "" },
          { labelVi: "Thành phần lực có ích", value: Number((p.F * Math.cos((p.alpha * Math.PI) / 180)).toFixed(2)), unit: "N" },
        ],
        explanationVi:
          p.alpha === 90
            ? "Khi lực vuông góc với hướng chuyển động (α = 90°), cos(90°) = 0 nên lực không thực hiện công."
            : `Công cơ học A = ${p.F} × ${p.s} × cos(${p.alpha}°) = ${a.toFixed(1)} J.`,
      };
    },
  },
  "mechanical-power": {
    slug: "mechanical-power",
    formulaLatex: "P = \\frac{A}{t} = F \\cdot v",
    visualKind: "energy-bar",
    parameters: [
      { key: "A", labelVi: "Công thực hiện", symbol: "A", unit: "J", min: 50, max: 5000, step: 50, defaultValue: 1200, descriptionVi: "Tổng năng lượng chuyển hóa" },
      { key: "t", labelVi: "Thời gian thực hiện", symbol: "t", unit: "s", min: 1, max: 60, step: 1, defaultValue: 10, descriptionVi: "Thời gian càng ngắn, công suất càng lớn" },
    ],
    compute: (p) => {
      const pow = p.A / p.t;
      return {
        primaryLabelVi: "Công suất cơ học P",
        primaryValue: Number(pow.toFixed(2)),
        primaryUnit: "W",
        visualProgress: Math.min(1, pow / 1000),
        metrics: [
          { labelVi: "Công suất (kW)", value: Number((pow / 1000).toFixed(3)), unit: "kW" },
          { labelVi: "Mã lực (HP)", value: Number((pow / 745.7).toFixed(3)), unit: "HP" },
        ],
        explanationVi: `Thực hiện công ${p.A} J trong ${p.t} s tương ứng tốc độ sinh công P = ${pow.toFixed(1)} W.`,
      };
    },
  },
  "energy-conservation": {
    slug: "energy-conservation",
    formulaLatex: "W = W_{\\text{đ}} + W_t = \\frac{1}{2}mv^2 + mgh = \\text{const}",
    visualKind: "energy-bar",
    parameters: [
      { key: "m", labelVi: "Khối lượng", symbol: "m", unit: "kg", min: 0.5, max: 20, step: 0.5, defaultValue: 2, descriptionVi: "Khối lượng vật trượt" },
      { key: "h0", labelVi: "Độ cao thả", symbol: "h₀", unit: "m", min: 1, max: 20, step: 0.5, defaultValue: 5, descriptionVi: "Mốc thả ban đầu (v₀ = 0)" },
      { key: "h", labelVi: "Độ cao quan sát", symbol: "h", unit: "m", min: 0, max: 20, step: 0.5, defaultValue: 2, descriptionVi: "Vị trí trên đường trượt" },
    ],
    compute: (p) => {
      const hCurr = Math.min(p.h, p.h0);
      const total = p.m * 9.8 * p.h0;
      const pe = p.m * 9.8 * hCurr;
      const ke = Math.max(0, total - pe);
      const v = Math.sqrt((2 * ke) / p.m);
      return {
        primaryLabelVi: "Cơ năng bảo toàn W",
        primaryValue: Number(total.toFixed(2)),
        primaryUnit: "J",
        visualProgress: total > 0 ? ke / total : 0,
        metrics: [
          { labelVi: "Động năng W_đ", value: Number(ke.toFixed(2)), unit: "J" },
          { labelVi: "Thế năng W_t", value: Number(pe.toFixed(2)), unit: "J" },
          { labelVi: "Vận tốc tại h", value: Number(v.toFixed(2)), unit: "m/s" },
        ],
        explanationVi: `Ở độ cao ${hCurr} m, thế năng là ${pe.toFixed(1)} J và phần giảm thế năng chuyển hoàn toàn thành động năng ${ke.toFixed(1)} J (v = ${v.toFixed(2)} m/s).`,
      };
    },
  },
  "linear-momentum": {
    slug: "linear-momentum",
    formulaLatex: "\\vec{p} = m\\vec{v}, \\quad \\Delta\\vec{p} = \\vec{F}\\Delta t",
    visualKind: "collision",
    parameters: [
      { key: "m", labelVi: "Khối lượng", symbol: "m", unit: "kg", min: 0.5, max: 30, step: 0.5, defaultValue: 4, descriptionVi: "Khối lượng vật" },
      { key: "v", labelVi: "Vận tốc", symbol: "v", unit: "m/s", min: -20, max: 20, step: 0.5, defaultValue: 6, descriptionVi: "Vận tốc có dấu" },
      { key: "dt", labelVi: "Thời gian hãm Δt", symbol: "Δt", unit: "s", min: 0.1, max: 5, step: 0.1, defaultValue: 0.5, descriptionVi: "Thời gian dừng về 0" },
    ],
    compute: (p) => {
      const mom = p.m * p.v;
      const force = Math.abs(mom) / p.dt;
      return {
        primaryLabelVi: "Động lượng p",
        primaryValue: Number(mom.toFixed(2)),
        primaryUnit: "kg·m/s",
        visualProgress: Math.min(1, Math.abs(mom) / 120),
        metrics: [
          { labelVi: "Lực hãm trung bình", value: Number(force.toFixed(2)), unit: "N" },
          { labelVi: "Động năng E_k", value: Number((0.5 * p.m * p.v * p.v).toFixed(2)), unit: "J" },
        ],
        explanationVi: `Tăng thời gian va chạm Δt (như túi khí ô tô) giúp giảm đáng kể lực tác dụng trung bình F = |Δp|/Δt xuống còn ${force.toFixed(1)} N.`,
      };
    },
  },
  "elastic-collision": {
    slug: "elastic-collision",
    formulaLatex: "v_1' = \\frac{(m_1-m_2)v_1 + 2m_2v_2}{m_1+m_2}",
    visualKind: "collision",
    parameters: [
      { key: "m1", labelVi: "Khối lượng xe 1", symbol: "m₁", unit: "kg", min: 1, max: 20, step: 1, defaultValue: 4, descriptionVi: "Xe bên trái" },
      { key: "v1", labelVi: "Vận tốc đầu xe 1", symbol: "v₁", unit: "m/s", min: 0, max: 15, step: 0.5, defaultValue: 6, descriptionVi: "Chuyển động sang phải" },
      { key: "m2", labelVi: "Khối lượng xe 2", symbol: "m₂", unit: "kg", min: 1, max: 20, step: 1, defaultValue: 4, descriptionVi: "Xe bên phải" },
      { key: "v2", labelVi: "Vận tốc đầu xe 2", symbol: "v₂", unit: "m/s", min: -10, max: 10, step: 0.5, defaultValue: 0, descriptionVi: "Có thể đứng yên hoặc ngược chiều" },
    ],
    compute: (p) => {
      const sumM = p.m1 + p.m2;
      const v1p = ((p.m1 - p.m2) * p.v1 + 2 * p.m2 * p.v2) / sumM;
      const v2p = ((p.m2 - p.m1) * p.v2 + 2 * p.m1 * p.v1) / sumM;
      const keBefore = 0.5 * p.m1 * p.v1 ** 2 + 0.5 * p.m2 * p.v2 ** 2;
      return {
        primaryLabelVi: "Vận tốc xe 2 sau va chạm v₂'",
        primaryValue: Number(v2p.toFixed(2)),
        primaryUnit: "m/s",
        visualProgress: 0.5,
        metrics: [
          { labelVi: "Vận tốc xe 1 sau va chạm", value: Number(v1p.toFixed(2)), unit: "m/s" },
          { labelVi: "Tổng động lượng bảo toàn", value: Number((p.m1 * p.v1 + p.m2 * p.v2).toFixed(2)), unit: "kg·m/s" },
          { labelVi: "Tổng động năng bảo toàn", value: Number(keBefore.toFixed(2)), unit: "J" },
        ],
        explanationVi: `Va chạm đàn hồi bảo toàn CẢ động lượng lẫn động năng (${keBefore.toFixed(1)} J): v₁' = ${v1p.toFixed(2)} m/s, v₂' = ${v2p.toFixed(2)} m/s.`,
      };
    },
  },
  "inelastic-collision": {
    slug: "inelastic-collision",
    formulaLatex: "v' = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}",
    visualKind: "collision",
    parameters: [
      { key: "m1", labelVi: "Khối lượng xe 1", symbol: "m₁", unit: "kg", min: 1, max: 20, step: 1, defaultValue: 4, descriptionVi: "Xe bên trái" },
      { key: "v1", labelVi: "Vận tốc đầu xe 1", symbol: "v₁", unit: "m/s", min: 0, max: 15, step: 0.5, defaultValue: 8, descriptionVi: "Hướng sang phải" },
      { key: "m2", labelVi: "Khối lượng xe 2", symbol: "m₂", unit: "kg", min: 1, max: 20, step: 1, defaultValue: 4, descriptionVi: "Xe bên phải" },
    ],
    compute: (p) => {
      const vp = (p.m1 * p.v1) / (p.m1 + p.m2);
      const keBefore = 0.5 * p.m1 * p.v1 * p.v1;
      const keAfter = 0.5 * (p.m1 + p.m2) * vp * vp;
      const heat = keBefore - keAfter;
      return {
        primaryLabelVi: "Vận tốc chung sau va chạm mềm",
        primaryValue: Number(vp.toFixed(2)),
        primaryUnit: "m/s",
        visualProgress: 0.65,
        metrics: [
          { labelVi: "Động năng trước va chạm", value: Number(keBefore.toFixed(2)), unit: "J" },
          { labelVi: "Động năng sau va chạm", value: Number(keAfter.toFixed(2)), unit: "J" },
          { labelVi: "Nhiệt lượng biến dạng Q", value: Number(heat.toFixed(2)), unit: "J" },
        ],
        explanationVi: `Hai xe dính vào nhau chuyển động chung v' = ${vp.toFixed(2)} m/s; động lượng bảo toàn nhưng ${heat.toFixed(1)} J cơ năng chuyển hóa thành nhiệt & biến dạng.`,
      };
    },
  },
  "circular-motion": {
    slug: "circular-motion",
    formulaLatex: "a_{ht} = \\frac{v^2}{r}, \\quad F_{ht} = m\\frac{v^2}{r}",
    visualKind: "orbit",
    parameters: [
      { key: "m", labelVi: "Khối lượng", symbol: "m", unit: "kg", min: 0.5, max: 20, step: 0.5, defaultValue: 2, descriptionVi: "Khối lượng vật quay" },
      { key: "v", labelVi: "Tốc độ dài", symbol: "v", unit: "m/s", min: 1, max: 30, step: 0.5, defaultValue: 6, descriptionVi: "Vận tốc tiếp tuyến" },
      { key: "r", labelVi: "Bán kính quỹ đạo", symbol: "r", unit: "m", min: 0.5, max: 20, step: 0.5, defaultValue: 3, descriptionVi: "Khoảng cách tới tâm quay" },
    ],
    compute: (p, t) => {
      const aht = (p.v * p.v) / p.r;
      const fht = p.m * aht;
      const period = (2 * Math.PI * p.r) / p.v;
      return {
        primaryLabelVi: "Lực hướng tâm F_ht",
        primaryValue: Number(fht.toFixed(2)),
        primaryUnit: "N",
        visualProgress: (t / Math.max(0.2, period)) % 1,
        metrics: [
          { labelVi: "Gia tốc hướng tâm", value: Number(aht.toFixed(2)), unit: "m/s²" },
          { labelVi: "Chu kỳ quay T", value: Number(period.toFixed(2)), unit: "s" },
        ],
        explanationVi: `Lực hướng tâm luôn hướng vào tâm quỹ đạo tròn và tỉ lệ với bình phương tốc độ v².`,
      };
    },
  },
  "universal-gravitation": {
    slug: "universal-gravitation",
    formulaLatex: "F = G\\frac{m_1 m_2}{r^2}",
    visualKind: "orbit",
    parameters: [
      { key: "m1", labelVi: "Khối lượng M₁ (×10²⁴ kg)", symbol: "M₁", unit: "×10²⁴ kg", min: 0.5, max: 20, step: 0.5, defaultValue: 5.97, descriptionVi: "Trái Đất ≈ 5.97×10²⁴ kg" },
      { key: "m2", labelVi: "Khối lượng vệ tinh", symbol: "m₂", unit: "kg", min: 100, max: 5000, step: 100, defaultValue: 1000, descriptionVi: "Khối lượng vệ tinh" },
      { key: "rKm", labelVi: "Khoảng cách tâm", symbol: "r", unit: "km", min: 6500, max: 45000, step: 500, defaultValue: 7000, descriptionVi: "Bán kính quỹ đạo" },
    ],
    compute: (p, t) => {
      const G = 6.674e-11;
      const r = p.rKm * 1000;
      const f = (G * (p.m1 * 1e24) * p.m2) / (r * r);
      const vOrb = Math.sqrt((G * p.m1 * 1e24) / r);
      return {
        primaryLabelVi: "Lực hấp dẫn",
        primaryValue: Number(f.toFixed(1)),
        primaryUnit: "N",
        visualProgress: (t * 0.25) % 1,
        metrics: [{ labelVi: "Vận tốc quỹ đạo tròn", value: Number((vOrb / 1000).toFixed(2)), unit: "km/s" }],
        explanationVi: `Lực hấp dẫn tỉ lệ nghịch với bình phương khoảng cách r²; ở bán kính ${p.rKm} km, tốc độ quỹ đạo tròn là ${(vOrb / 1000).toFixed(2)} km/s.`,
      };
    },
  },
  "planetary-orbits": {
    slug: "planetary-orbits",
    formulaLatex: "T^2 = a^3, \\quad v = \\sqrt{\\frac{GM}{r}}",
    visualKind: "orbit",
    parameters: [
      { key: "aAU", labelVi: "Bán trục lớn quỹ đạo", symbol: "a", unit: "AU", min: 0.4, max: 10, step: 0.2, defaultValue: 1.0, descriptionVi: "Trái Đất = 1.0 AU, Sao Hỏa = 1.52 AU" },
      { key: "starMass", labelVi: "Khối lượng ngôi sao", symbol: "M", unit: "M☉", min: 0.3, max: 3, step: 0.1, defaultValue: 1.0, descriptionVi: "Mặt Trời = 1.0 M☉" },
    ],
    compute: (p, t) => {
      const periodYears = Math.sqrt(Math.pow(p.aAU, 3) / p.starMass);
      const speedKmS = 29.78 * Math.sqrt(p.starMass / p.aAU);
      return {
        primaryLabelVi: "Chu kỳ quỹ đạo T",
        primaryValue: Number(periodYears.toFixed(2)),
        primaryUnit: "năm",
        visualProgress: (t / Math.max(0.5, periodYears * 2)) % 1,
        metrics: [
          { labelVi: "Tốc độ quỹ đạo", value: Number(speedKmS.toFixed(2)), unit: "km/s" },
          { labelVi: "Chu kỳ (ngày)", value: Math.round(periodYears * 365.25), unit: "ngày" },
        ],
        explanationVi: `Theo định luật III Kepler, hành tinh càng xa Mặt Trời chuyển động càng chậm và chu kỳ năm càng dài (${periodYears.toFixed(2)} năm).`,
      };
    },
  },
  "simple-harmonic-motion": {
    slug: "simple-harmonic-motion",
    formulaLatex: "x(t) = A\\cos(\\omega t), \\quad v_{\\max} = \\omega A",
    visualKind: "wave",
    parameters: [
      { key: "A", labelVi: "Biên độ dao động", symbol: "A", unit: "cm", min: 1, max: 20, step: 1, defaultValue: 10, descriptionVi: "Li độ cực đại" },
      { key: "f", labelVi: "Tần số dao động", symbol: "f", unit: "Hz", min: 0.5, max: 5, step: 0.25, defaultValue: 1.0, descriptionVi: "Số dao động mỗi giây" },
    ],
    compute: (p, t) => {
      const omega = 2 * Math.PI * p.f;
      const x = p.A * Math.cos(omega * t);
      return {
        primaryLabelVi: "Li độ tức thời x(t)",
        primaryValue: Number(x.toFixed(2)),
        primaryUnit: "cm",
        visualProgress: 0.5 + x / (2 * Math.max(1, p.A)),
        metrics: [
          { labelVi: "Tần số góc ω", value: Number(omega.toFixed(2)), unit: "rad/s" },
          { labelVi: "Vận tốc cực đại", value: Number((omega * p.A).toFixed(1)), unit: "cm/s" },
        ],
        explanationVi: `Dao động điều hòa có đồ thị li độ dạng hình sin với chu kỳ T = ${(1 / p.f).toFixed(2)} s.`,
      };
    },
  },
  "mechanical-waves": {
    slug: "mechanical-waves",
    formulaLatex: "\\lambda = \\frac{v}{f} = v \\cdot T",
    visualKind: "wave",
    parameters: [
      { key: "f", labelVi: "Tần số sóng", symbol: "f", unit: "Hz", min: 0.5, max: 10, step: 0.5, defaultValue: 2, descriptionVi: "Số dao động mỗi giây" },
      { key: "v", labelVi: "Tốc độ truyền sóng", symbol: "v", unit: "m/s", min: 1, max: 40, step: 1, defaultValue: 10, descriptionVi: "Phụ thuộc môi trường truyền" },
      { key: "A", labelVi: "Biên độ sóng", symbol: "A", unit: "cm", min: 1, max: 10, step: 0.5, defaultValue: 4, descriptionVi: "Độ cao đỉnh sóng" },
    ],
    compute: (p, t) => {
      const lambda = p.v / p.f;
      return {
        primaryLabelVi: "Bước sóng λ",
        primaryValue: Number(lambda.toFixed(2)),
        primaryUnit: "m",
        visualProgress: (t * p.f * 0.25) % 1,
        metrics: [
          { labelVi: "Chu kỳ T", value: Number((1 / p.f).toFixed(3)), unit: "s" },
          { labelVi: "Biên độ A", value: p.A, unit: "cm" },
        ],
        explanationVi: `Khoảng cách giữa hai đỉnh sóng liên tiếp trên phương truyền là λ = v / f = ${lambda.toFixed(2)} m.`,
      };
    },
  },
  "wave-interference": {
    slug: "wave-interference",
    formulaLatex: "\\Delta d = d_2 - d_1 = k\\lambda \\text{ (Cực đại)}",
    visualKind: "wave",
    parameters: [
      { key: "lambda", labelVi: "Bước sóng", symbol: "λ", unit: "cm", min: 1, max: 10, step: 0.5, defaultValue: 4, descriptionVi: "Bước sóng hai nguồn kết hợp" },
      { key: "dd", labelVi: "Hiệu đường đi Δd", symbol: "Δd", unit: "cm", min: 0, max: 20, step: 0.5, defaultValue: 8, descriptionVi: "Khoảng cách |d₂ − d₁|" },
    ],
    compute: (p, t) => {
      const ratio = p.dd / p.lambda;
      const frac = Math.abs(ratio - Math.round(ratio));
      const isMax = frac < 0.1;
      const isMin = Math.abs(frac - 0.5) < 0.1;
      return {
        primaryLabelVi: isMax ? "CỰC ĐẠI giao thoa!" : isMin ? "CỰC TIỂU giao thoa!" : "Tỉ số Δd / λ",
        primaryValue: Number(ratio.toFixed(2)),
        primaryUnit: "λ",
        visualProgress: (t * 0.4) % 1,
        metrics: [{ labelVi: "Pha lệch Δφ", value: Number((2 * ratio).toFixed(2)), unit: "π rad" }],
        explanationVi: isMax
          ? `Δd = ${Math.round(ratio)}λ là số nguyên lần bước sóng nên hai sóng tăng cường cực đại!`
          : isMin
          ? `Δd là số bán nguyên lần bước sóng nên hai sóng ngược pha triệt tiêu nhau!`
          : "Điểm đang nằm giữa vân cực đại và vân cực tiểu.",
      };
    },
  },
  "sound-waves": {
    slug: "sound-waves",
    formulaLatex: "\\lambda = \\frac{v_{\\text{âm}}}{f} \\quad (v_{\\text{âm}} \\approx 340\\,\\text{m/s})",
    visualKind: "wave",
    parameters: [
      { key: "f", labelVi: "Tần số âm thanh", symbol: "f", unit: "Hz", min: 50, max: 2000, step: 10, defaultValue: 440, descriptionVi: "Nốt La chuẩn A4 = 440 Hz" },
      { key: "vSound", labelVi: "Tốc độ âm trong môi trường", symbol: "v", unit: "m/s", min: 300, max: 1500, step: 20, defaultValue: 340, descriptionVi: "Không khí ~340, Nước ~1480 m/s" },
    ],
    compute: (p, t) => {
      const lam = p.vSound / p.f;
      return {
        primaryLabelVi: "Bước sóng âm λ",
        primaryValue: Number(lam.toFixed(3)),
        primaryUnit: "m",
        visualProgress: (t * 0.5) % 1,
        metrics: [
          { labelVi: "Độ cao âm", value: p.f, unit: "Hz" },
          { labelVi: "Tốc độ truyền", value: p.vSound, unit: "m/s" },
        ],
        explanationVi: `Tần số ${p.f} Hz quyết định độ cao của âm (nghe bổng hay trầm); bước sóng trong môi trường này là ${lam.toFixed(3)} m.`,
      };
    },
  },
  "light-reflection": {
    slug: "light-reflection",
    formulaLatex: "i' = i",
    visualKind: "optics",
    parameters: [
      { key: "angleI", labelVi: "Góc tới i", symbol: "i", unit: "°", min: 0, max: 85, step: 1, defaultValue: 35, descriptionVi: "Góc giữa tia tới và pháp tuyến gương" },
    ],
    compute: (p) => ({
      primaryLabelVi: "Góc phản xạ i'",
      primaryValue: p.angleI,
      primaryUnit: "°",
      visualProgress: p.angleI / 90,
      metrics: [{ labelVi: "Góc hợp giữa tia tới & tia phản xạ", value: p.angleI * 2, unit: "°" }],
      explanationVi: `Tia phản xạ nằm trong mặt phẳng tới và góc phản xạ luôn bằng góc tới: i' = i = ${p.angleI}°.`,
    }),
  },
  "light-refraction": {
    slug: "light-refraction",
    formulaLatex: "n_1 \\sin i = n_2 \\sin r",
    visualKind: "optics",
    parameters: [
      { key: "n1", labelVi: "Chiết suất môi trường 1", symbol: "n₁", unit: "", min: 1.0, max: 2.4, step: 0.05, defaultValue: 1.0, descriptionVi: "Không khí = 1.00, Nước = 1.33" },
      { key: "n2", labelVi: "Chiết suất môi trường 2", symbol: "n₂", unit: "", min: 1.0, max: 2.4, step: 0.05, defaultValue: 1.5, descriptionVi: "Thủy tinh ≈ 1.50" },
      { key: "angleI", labelVi: "Góc tới i", symbol: "i", unit: "°", min: 0, max: 85, step: 1, defaultValue: 40, descriptionVi: "Góc hợp với pháp tuyến" },
    ],
    compute: (p) => {
      const sinR = (p.n1 * Math.sin((p.angleI * Math.PI) / 180)) / p.n2;
      const tir = Math.abs(sinR) > 1;
      const rDeg = tir ? 90 : (Math.asin(sinR) * 180) / Math.PI;
      const critical = p.n1 > p.n2 ? (Math.asin(p.n2 / p.n1) * 180) / Math.PI : 90;
      return {
        primaryLabelVi: tir ? "Phản xạ toàn phần!" : "Góc khúc xạ r",
        primaryValue: Number(rDeg.toFixed(2)),
        primaryUnit: "°",
        visualProgress: rDeg / 90,
        metrics: [
          { labelVi: "Góc tới i", value: p.angleI, unit: "°" },
          { labelVi: "Góc giới hạn i_gh", value: Number(critical.toFixed(1)), unit: "°" },
        ],
        explanationVi: tir
          ? `Góc tới ${p.angleI}° vượt góc giới hạn ${critical.toFixed(1)}°, tia sáng phản xạ toàn phần trở lại môi trường 1.`
          : `Ánh sáng khúc xạ theo định luật Snell với góc khúc xạ r = ${rDeg.toFixed(2)}°.`,
      };
    },
  },
  "converging-lens": {
    slug: "converging-lens",
    formulaLatex: "\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d'}, \\quad k = -\\frac{d'}{d}",
    visualKind: "optics",
    parameters: [
      { key: "f", labelVi: "Tiêu cự thấu kính", symbol: "f", unit: "cm", min: 5, max: 40, step: 1, defaultValue: 15, descriptionVi: "f > 0 với thấu kính hội tụ" },
      { key: "d", labelVi: "Khoảng cách vật d", symbol: "d", unit: "cm", min: 5, max: 80, step: 1, defaultValue: 30, descriptionVi: "Khoảng cách từ vật đến quang tâm" },
    ],
    compute: (p) => {
      if (Math.abs(p.d - p.f) < 0.01) {
        return {
          primaryLabelVi: "Ảnh ở vô cực",
          primaryValue: 999,
          primaryUnit: "cm",
          visualProgress: 0.5,
          metrics: [{ labelVi: "Chùm tia ló", value: 0, unit: "song song" }],
          explanationVi: "Khi vật đặt đúng tiêu điểm d = f, các tia ló song song tạo ảnh ở vô cực.",
        };
      }
      const dp = (p.d * p.f) / (p.d - p.f);
      const k = -dp / p.d;
      return {
        primaryLabelVi: dp > 0 ? "Ảnh thật (d' > 0)" : "Ảnh ảo cùng chiều (d' < 0)",
        primaryValue: Number(dp.toFixed(2)),
        primaryUnit: "cm",
        visualProgress: Math.min(1, Math.abs(dp) / 80),
        metrics: [{ labelVi: "Độ phóng đại k", value: Number(k.toFixed(2)), unit: "lần" }],
        explanationVi: dp > 0
          ? `Vật ngoài tiêu cự (d > f) cho ảnh thật ngược chiều cách thấu kính ${dp.toFixed(1)} cm (phóng đại |k| = ${Math.abs(k).toFixed(2)}).`
          : `Vật trong tiêu cự (d < f) cho ảnh ảo cùng chiều lớn hơn vật (${Math.abs(k).toFixed(2)} lần — nguyên lý kính lúp!).`,
      };
    },
  },
  "diverging-lens": {
    slug: "diverging-lens",
    formulaLatex: "\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d'} \\quad (f < 0)",
    visualKind: "optics",
    parameters: [
      { key: "fMag", labelVi: "Độ lớn tiêu cự |f|", symbol: "|f|", unit: "cm", min: 5, max: 40, step: 1, defaultValue: 15, descriptionVi: "Thấu kính phân kỳ có f = -|f|" },
      { key: "d", labelVi: "Khoảng cách vật d", symbol: "d", unit: "cm", min: 5, max: 80, step: 1, defaultValue: 30, descriptionVi: "Khoảng cách vật tới thấu kính" },
    ],
    compute: (p) => {
      const f = -p.fMag;
      const dp = (p.d * f) / (p.d - f);
      const k = -dp / p.d;
      return {
        primaryLabelVi: "Vị trí ảnh ảo d'",
        primaryValue: Number(dp.toFixed(2)),
        primaryUnit: "cm",
        visualProgress: Math.abs(k),
        metrics: [{ labelVi: "Độ phóng đại k (luôn < 1)", value: Number(k.toFixed(2)), unit: "lần" }],
        explanationVi: `Thấu kính phân kỳ luôn tạo ảnh ảo cùng chiều, nhỏ hơn vật (k = ${k.toFixed(2)}) và nằm trong khoảng tiêu cự.`,
      };
    },
  },
  "prism-dispersion": {
    slug: "prism-dispersion",
    formulaLatex: "n_{\\text{tím}} > n_{\\text{lam}} > n_{\\text{lục}} > n_{\\text{vàng}} > n_{\\text{đỏ}}",
    visualKind: "optics",
    parameters: [
      { key: "angleA", labelVi: "Góc chiết quang lăng kính", symbol: "A", unit: "°", min: 30, max: 70, step: 2, defaultValue: 60, descriptionVi: "Góc đỉnh lăng kính thủy tinh" },
      { key: "angleI", labelVi: "Góc tới ánh sáng trắng", symbol: "i", unit: "°", min: 25, max: 70, step: 1, defaultValue: 48, descriptionVi: "Chiếu chùm sáng trắng hẹp" },
    ],
    compute: (p) => {
      const devRed = (1.51 - 1) * p.angleA;
      const devViolet = (1.54 - 1) * p.angleA;
      return {
        primaryLabelVi: "Góc trải quang phổ Đỏ → Tím",
        primaryValue: Number((devViolet - devRed).toFixed(2)),
        primaryUnit: "°",
        visualProgress: p.angleA / 70,
        metrics: [
          { labelVi: "Góc lệch tia đỏ", value: Number(devRed.toFixed(1)), unit: "°" },
          { labelVi: "Góc lệch tia tím", value: Number(devViolet.toFixed(1)), unit: "°" },
        ],
        explanationVi: "Chiết suất thủy tinh với ánh sáng tím lớn hơn ánh sáng đỏ nên tia tím bị lệch về phía đáy lăng kính mạnh nhất, tách sáng trắng thành dải cầu vồng.",
      };
    },
  },
  "series-circuit": {
    slug: "series-circuit",
    formulaLatex: "R_{\\text{tđ}} = R_1 + R_2, \\quad I = \\frac{U}{R_{\\text{tđ}}}",
    visualKind: "circuit",
    parameters: [
      { key: "U", labelVi: "Hiệu điện thế nguồn", symbol: "U", unit: "V", min: 1, max: 36, step: 1, defaultValue: 12, descriptionVi: "Nguồn điện một chiều" },
      { key: "R1", labelVi: "Điện trở R₁", symbol: "R₁", unit: "Ω", min: 1, max: 50, step: 1, defaultValue: 4, descriptionVi: "Linh kiện 1" },
      { key: "R2", labelVi: "Điện trở R₂", symbol: "R₂", unit: "Ω", min: 1, max: 50, step: 1, defaultValue: 8, descriptionVi: "Linh kiện 2" },
    ],
    compute: (p) => {
      const rEq = p.R1 + p.R2;
      const i = p.U / rEq;
      return {
        primaryLabelVi: "Cường độ dòng điện chung I",
        primaryValue: Number(i.toFixed(3)),
        primaryUnit: "A",
        visualProgress: Math.min(1, i / 5),
        metrics: [
          { labelVi: "R tương đương", value: rEq, unit: "Ω" },
          { labelVi: "Áp U₁", value: Number((i * p.R1).toFixed(2)), unit: "V" },
          { labelVi: "Áp U₂", value: Number((i * p.R2).toFixed(2)), unit: "V" },
        ],
        explanationVi: `Mạch nối tiếp có dòng điện I = ${i.toFixed(2)} A như nhau qua mọi điện trở và tổng điện áp U₁ + U₂ = ${p.U} V.`,
      };
    },
  },
  "parallel-circuit": {
    slug: "parallel-circuit",
    formulaLatex: "\\frac{1}{R_{\\text{tđ}}} = \\frac{1}{R_1} + \\frac{1}{R_2}, \\quad I = I_1 + I_2",
    visualKind: "circuit",
    parameters: [
      { key: "U", labelVi: "Hiệu điện thế nguồn", symbol: "U", unit: "V", min: 1, max: 36, step: 1, defaultValue: 12, descriptionVi: "Áp bằng nhau trên mỗi nhánh" },
      { key: "R1", labelVi: "Điện trở nhánh 1", symbol: "R₁", unit: "Ω", min: 1, max: 50, step: 1, defaultValue: 6, descriptionVi: "Nhánh 1" },
      { key: "R2", labelVi: "Điện trở nhánh 2", symbol: "R₂", unit: "Ω", min: 1, max: 50, step: 1, defaultValue: 12, descriptionVi: "Nhánh 2" },
    ],
    compute: (p) => {
      const rEq = (p.R1 * p.R2) / (p.R1 + p.R2);
      const i1 = p.U / p.R1;
      const i2 = p.U / p.R2;
      return {
        primaryLabelVi: "Dòng mạch chính I = I₁ + I₂",
        primaryValue: Number((i1 + i2).toFixed(3)),
        primaryUnit: "A",
        visualProgress: Math.min(1, (i1 + i2) / 10),
        metrics: [
          { labelVi: "R tương đương", value: Number(rEq.toFixed(2)), unit: "Ω" },
          { labelVi: "Dòng I₁", value: Number(i1.toFixed(2)), unit: "A" },
          { labelVi: "Dòng I₂", value: Number(i2.toFixed(2)), unit: "A" },
        ],
        explanationVi: `Mạch song song luôn có R_tđ = ${rEq.toFixed(2)} Ω nhỏ hơn từng điện trở thành phần, và nhánh có R nhỏ hơn hút dòng lớn hơn.`,
      };
    },
  },
  "electric-power-joule": {
    slug: "electric-power-joule",
    formulaLatex: "P = \\frac{U^2}{R}, \\quad Q = P \\cdot t",
    visualKind: "circuit",
    parameters: [
      { key: "U", labelVi: "Điện áp", symbol: "U", unit: "V", min: 1, max: 220, step: 1, defaultValue: 12, descriptionVi: "Hiệu điện thế hai đầu tải" },
      { key: "R", labelVi: "Điện trở tải", symbol: "R", unit: "Ω", min: 1, max: 100, step: 1, defaultValue: 6, descriptionVi: "Điện trở dây nung / đèn" },
      { key: "t", labelVi: "Thời gian chạy", symbol: "t", unit: "s", min: 1, max: 120, step: 1, defaultValue: 30, descriptionVi: "Tính nhiệt lượng Joule-Lenz" },
    ],
    compute: (p) => {
      const pow = (p.U * p.U) / p.R;
      const q = pow * p.t;
      return {
        primaryLabelVi: "Công suất tỏa nhiệt P",
        primaryValue: Number(pow.toFixed(2)),
        primaryUnit: "W",
        visualProgress: Math.min(1, pow / 200),
        metrics: [
          { labelVi: "Dòng điện I", value: Number((p.U / p.R).toFixed(2)), unit: "A" },
          { labelVi: "Nhiệt lượng Q", value: Number(q.toFixed(1)), unit: "J" },
        ],
        explanationVi: `Theo định luật Joule-Lenz, trong ${p.t} giây điện trở tỏa ra nhiệt lượng Q = ${q.toFixed(0)} J.`,
      };
    },
  },
  "electric-field": {
    slug: "electric-field",
    formulaLatex: "E = k\\frac{|q|}{r^2} \\quad (k = 8.99\\times 10^9)",
    visualKind: "field",
    parameters: [
      { key: "qMicro", labelVi: "Điện tích q (μC)", symbol: "q", unit: "μC", min: -10, max: 10, step: 0.5, defaultValue: 2, descriptionVi: "1 μC = 10⁻⁶ C" },
      { key: "r", labelVi: "Khoảng cách điểm đo", symbol: "r", unit: "m", min: 0.1, max: 3, step: 0.1, defaultValue: 0.5, descriptionVi: "Khoảng cách tới điện tích điểm" },
    ],
    compute: (p) => {
      const e = (8.9875e9 * Math.abs(p.qMicro * 1e-6)) / (p.r * p.r);
      return {
        primaryLabelVi: "Cường độ điện trường E",
        primaryValue: Number((e / 1000).toFixed(2)),
        primaryUnit: "kV/m",
        visualProgress: Math.min(1, e / 200000),
        metrics: [{ labelVi: "Hướng đường sức", value: p.qMicro >= 0 ? 1 : -1, unit: p.qMicro >= 0 ? "hướng ra" : "hướng vào" }],
        explanationVi: `Điện tích ${p.qMicro >= 0 ? "dương tạo đường sức hướng ra xa" : "âm tạo đường sức hướng vào tâm"}; độ lớn E tỉ lệ nghịch với r².`,
      };
    },
  },
  "magnetic-field": {
    slug: "magnetic-field",
    formulaLatex: "F = B \\cdot I \\cdot l \\cdot \\sin\\alpha",
    visualKind: "field",
    parameters: [
      { key: "B", labelVi: "Cảm ứng từ", symbol: "B", unit: "T", min: 0.05, max: 2, step: 0.05, defaultValue: 0.5, descriptionVi: "Độ mạnh từ trường" },
      { key: "I", labelVi: "Cường độ dòng điện", symbol: "I", unit: "A", min: 0, max: 20, step: 0.5, defaultValue: 4, descriptionVi: "Dòng qua dây dẫn" },
      { key: "l", labelVi: "Chiều dài đoạn dây", symbol: "l", unit: "m", min: 0.1, max: 2, step: 0.1, defaultValue: 0.5, descriptionVi: "Đoạn dây nằm trong từ trường" },
      { key: "alpha", labelVi: "Góc giữa dây & B", symbol: "α", unit: "°", min: 0, max: 90, step: 5, defaultValue: 90, descriptionVi: "Lớn nhất khi vuông góc 90°" },
    ],
    compute: (p) => {
      const f = p.B * p.I * p.l * Math.sin((p.alpha * Math.PI) / 180);
      return {
        primaryLabelVi: "Lực từ Ampère F",
        primaryValue: Number(f.toFixed(3)),
        primaryUnit: "N",
        visualProgress: Math.min(1, f / 10),
        metrics: [{ labelVi: "sin(α)", value: Number(Math.sin((p.alpha * Math.PI) / 180).toFixed(3)), unit: "" }],
        explanationVi: `Chiều lực từ xác định theo quy tắc bàn tay trái; lực đạt cực đại khi dây vuông góc với đường sức từ (α = 90°).`,
      };
    },
  },
  "electromagnetic-induction": {
    slug: "electromagnetic-induction",
    formulaLatex: "|e_c| = N\\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right|",
    visualKind: "field",
    parameters: [
      { key: "N", labelVi: "Số vòng cuộn dây", symbol: "N", unit: "vòng", min: 10, max: 500, step: 10, defaultValue: 100, descriptionVi: "Càng nhiều vòng, điện áp càng lớn" },
      { key: "dPhi", labelVi: "Độ biến thiên từ thông", symbol: "ΔΦ", unit: "mWb", min: 0, max: 50, step: 1, defaultValue: 10, descriptionVi: "Di chuyển nam châm qua cuộn dây" },
      { key: "dt", labelVi: "Thời gian di chuyển", symbol: "Δt", unit: "s", min: 0.05, max: 2, step: 0.05, defaultValue: 0.2, descriptionVi: "Đẩy càng nhanh (Δt nhỏ) suất điện động càng mạnh" },
    ],
    compute: (p) => {
      const emf = (p.N * (p.dPhi * 1e-3)) / p.dt;
      return {
        primaryLabelVi: "Suất điện động cảm ứng |e_c|",
        primaryValue: Number(emf.toFixed(2)),
        primaryUnit: "V",
        visualProgress: Math.min(1, emf / 25),
        metrics: [{ labelVi: "Tốc độ biến thiên ΔΦ/Δt", value: Number((p.dPhi / p.dt).toFixed(1)), unit: "mWb/s" }],
        explanationVi: `Định luật Faraday: đẩy nam châm nhanh hơn (giảm Δt) hoặc tăng số vòng dây N đều làm kim điện kế lệch mạnh hơn (${emf.toFixed(2)} V).`,
      };
    },
  },
  "heat-conduction": {
    slug: "heat-conduction",
    formulaLatex: "Q = m \\cdot c \\cdot \\Delta T",
    visualKind: "thermal",
    parameters: [
      { key: "m", labelVi: "Khối lượng chất", symbol: "m", unit: "kg", min: 0.2, max: 10, step: 0.2, defaultValue: 2, descriptionVi: "Khối lượng nước / kim loại" },
      { key: "c", labelVi: "Nhiệt dung riêng", symbol: "c", unit: "J/kg·K", min: 380, max: 4200, step: 20, defaultValue: 4200, descriptionVi: "Đồng 380, Sắt 460, Nước 4200" },
      { key: "dT", labelVi: "Độ tăng nhiệt độ", symbol: "ΔT", unit: "°C", min: 1, max: 80, step: 1, defaultValue: 25, descriptionVi: "Chênh lệch nhiệt độ" },
    ],
    compute: (p) => {
      const q = p.m * p.c * p.dT;
      return {
        primaryLabelVi: "Nhiệt lượng cần cung cấp Q",
        primaryValue: Number((q / 1000).toFixed(2)),
        primaryUnit: "kJ",
        visualProgress: Math.min(1, p.dT / 80),
        metrics: [{ labelVi: "Nhiệt lượng (J)", value: Math.round(q), unit: "J" }],
        explanationVi: `Nước có nhiệt dung riêng rất lớn (4200 J/kg·K) nên giữ nhiệt và điều hòa khí hậu tốt hơn kim loại nhiều lần.`,
      };
    },
  },
  "phase-change": {
    slug: "phase-change",
    formulaLatex: "Q_{\\text{nóng chảy}} = \\lambda m, \\quad Q_{\\text{hóa hơi}} = L m",
    visualKind: "thermal",
    parameters: [
      { key: "mass", labelVi: "Khối lượng nước đá", symbol: "m", unit: "kg", min: 0.1, max: 5, step: 0.1, defaultValue: 1, descriptionVi: "Ban đầu ở -10 °C" },
      { key: "heatKJ", labelVi: "Nhiệt lượng đã cấp", symbol: "Q", unit: "kJ", min: 0, max: 3200, step: 25, defaultValue: 450, descriptionVi: "Tăng Q để quan sát đường cong nóng chảy & sôi" },
    ],
    compute: (p) => {
      const qIce = p.mass * 2.1 * 10; // -10 to 0 C (kJ)
      const qMelt = p.mass * 334; // latent fusion (kJ)
      const qWater = p.mass * 4.2 * 100; // 0 to 100 C (kJ)
      const qBoil = p.mass * 2260; // latent vaporization (kJ)
      let tempC = -10;
      let phaseVi = "Nước đá (Rắn)";
      if (p.heatKJ <= qIce) {
        tempC = -10 + (p.heatKJ / Math.max(0.01, qIce)) * 10;
      } else if (p.heatKJ <= qIce + qMelt) {
        tempC = 0;
        phaseVi = "Đang nóng chảy (Rắn + Lỏng ở 0 °C)";
      } else if (p.heatKJ <= qIce + qMelt + qWater) {
        tempC = ((p.heatKJ - qIce - qMelt) / Math.max(0.01, qWater)) * 100;
        phaseVi = "Nước lỏng đang nóng lên";
      } else if (p.heatKJ <= qIce + qMelt + qWater + qBoil) {
        tempC = 100;
        phaseVi = "Đang sôi hóa hơi (Lỏng + Hơi ở 100 °C)";
      } else {
        tempC = 100 + (p.heatKJ - qIce - qMelt - qWater - qBoil) / (p.mass * 2.0);
        phaseVi = "Hơi nước quá nhiệt";
      }
      return {
        primaryLabelVi: phaseVi,
        primaryValue: Number(tempC.toFixed(1)),
        primaryUnit: "°C",
        visualProgress: Math.min(1, Math.max(0, (tempC + 10) / 130)),
        metrics: [
          { labelVi: "Nhiệt nóng chảy cần", value: Math.round(qMelt), unit: "kJ" },
          { labelVi: "Nhiệt hóa hơi cần", value: Math.round(qBoil), unit: "kJ" },
        ],
        explanationVi: `Trong suốt quá trình nóng chảy (0 °C) và sôi (100 °C), nhiệt độ giữ KHÔNG ĐỔI vì toàn bộ nhiệt lượng dùng để phá vỡ liên kết phân tử.`,
      };
    },
  },
  "ideal-gas-law": {
    slug: "ideal-gas-law",
    formulaLatex: "P \\cdot V = n \\cdot R \\cdot T \\quad (R = 8.314\\,\\text{J/mol}\\cdot\\text{K})",
    visualKind: "gas-piston",
    parameters: [
      { key: "n", labelVi: "Số mol khí", symbol: "n", unit: "mol", min: 0.5, max: 5, step: 0.5, defaultValue: 1, descriptionVi: "Lượng khí trong xi-lanh" },
      { key: "T", labelVi: "Nhiệt độ tuyệt đối", symbol: "T", unit: "K", min: 200, max: 600, step: 10, defaultValue: 300, descriptionVi: "27 °C ≈ 300 K" },
      { key: "V", labelVi: "Thể tích xi-lanh", symbol: "V", unit: "L", min: 5, max: 50, step: 1, defaultValue: 22.4, descriptionVi: "1 L = 0.001 m³" },
    ],
    compute: (p) => {
      const vM3 = p.V / 1000;
      const pressureKPa = (p.n * 8.314 * p.T) / vM3 / 1000;
      const atm = pressureKPa / 101.325;
      return {
        primaryLabelVi: "Áp suất khí P",
        primaryValue: Number(pressureKPa.toFixed(2)),
        primaryUnit: "kPa",
        visualProgress: p.V / 50,
        metrics: [
          { labelVi: "Áp suất (atm)", value: Number(atm.toFixed(3)), unit: "atm" },
          { labelVi: "Nhiệt độ (°C)", value: Number((p.T - 273.15).toFixed(1)), unit: "°C" },
        ],
        explanationVi: `Nén nhỏ thể tích V hoặc tăng nhiệt độ T làm mật độ va chạm phân tử vào thành bình tăng lên, đẩy áp suất lên ${pressureKPa.toFixed(1)} kPa.`,
      };
    },
  },
  "photoelectric-effect": {
    slug: "photoelectric-effect",
    formulaLatex: "\\frac{hc}{\\lambda} = A + E_{\\text{đ},\\max}",
    visualKind: "photoelectric",
    parameters: [
      { key: "wavelengthNm", labelVi: "Bước sóng ánh sáng", symbol: "λ", unit: "nm", min: 180, max: 700, step: 10, defaultValue: 320, descriptionVi: "Tím ~400 nm, Tử ngoại < 380 nm" },
      { key: "workFunctionEv", labelVi: "Công thoát kim loại", symbol: "A", unit: "eV", min: 1.5, max: 5.5, step: 0.1, defaultValue: 2.3, descriptionVi: "Natri ~2.3 eV, Kẽm ~4.3 eV" },
    ],
    compute: (p) => {
      const photonEv = 1240 / p.wavelengthNm;
      const emitted = photonEv >= p.workFunctionEv;
      const keMax = emitted ? photonEv - p.workFunctionEv : 0;
      const cutoffNm = 1240 / p.workFunctionEv;
      return {
        primaryLabelVi: emitted ? "Quang electron bật ra! E_đmax" : "Không xảy ra quang điện",
        primaryValue: Number(keMax.toFixed(2)),
        primaryUnit: "eV",
        visualProgress: emitted ? Math.min(1, keMax / 4) : 0,
        metrics: [
          { labelVi: "Năng lượng photon", value: Number(photonEv.toFixed(2)), unit: "eV" },
          { labelVi: "Giới hạn quang điện λ₀", value: Number(cutoffNm.toFixed(0)), unit: "nm" },
        ],
        explanationVi: emitted
          ? `Photon mang năng lượng ${photonEv.toFixed(2)} eV ≥ công thoát ${p.workFunctionEv} eV nên bứt được quang electron.`
          : `Bước sóng ${p.wavelengthNm} nm lớn hơn giới hạn λ₀ = ${cutoffNm.toFixed(0)} nm nên không thể bứt electron dù tăng cường độ sáng.`,
      };
    },
  },
};

export function evaluateParametricPhysics(
  slug: string,
  params?: Record<string, number>,
  t = 1
) {
  const spec = PARAMETRIC_PHYSICS_MODELS[slug] ?? PARAMETRIC_PHYSICS_MODELS["mechanical-work"];
  const resolved: Record<string, number> = {};
  for (const p of spec.parameters) {
    resolved[p.key] = params?.[p.key] ?? p.defaultValue;
  }
  return { spec, params: resolved, output: spec.compute(resolved, t) };
}

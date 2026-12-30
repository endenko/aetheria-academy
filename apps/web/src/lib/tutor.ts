import type { TutorContext, TutorMessage } from "@aetheria/shared-types";
import { LESSONS } from "@aetheria/educational-content";
import { FORMULA_LIBRARY, evaluateFormula } from "@aetheria/formula-engine";
import { calculateMolarMass, evaluatePhState } from "@aetheria/chemistry-engine";
import { analyzeQuadratic, computePythagoras } from "@aetheria/mathematics-engine";
import { computePendulumSmallAnglePeriod } from "@aetheria/physics-engine";

export function generateLumiReply(
  question: string,
  context?: TutorContext
): Omit<TutorMessage, "id" | "role" | "timestamp"> {
  const q = question.toLowerCase();
  const grade = context?.grade ?? 10;
  const params = context?.parameters ?? {};
  const results = context?.results ?? {};
  const verifiedCalculations: Array<{ label: string; value: string }> = [];
  const sources: string[] = ["Kho tri thức đã kiểm chứng Aetheria Academy (GDPT 2018)"];

  // 1. Context-aware Newton II / Mass-Force-Acceleration analysis
  if (
    q.includes("khối lượng") ||
    q.includes("gia tốc") ||
    q.includes("newton") ||
    q.includes("chậm hơn") ||
    context?.lesson?.includes("newton") ||
    context?.simulationSlug?.includes("newton")
  ) {
    const f = Number(params.netForce ?? params.appliedForceA ?? 20);
    const m = Number(params.mass ?? params.massA ?? 10);
    const formula = FORMULA_LIBRARY.find((x) => x.slug === "newton-second-law")!;
    const evalA = evaluateFormula(formula, { F_net: f, m }, "a");
    const doubleF = evaluateFormula(formula, { F_net: f * 2, m }, "a");
    if (evalA.valid && evalA.value !== null) {
      verifiedCalculations.push({ label: "Hợp lực F_net", value: `${f} N` });
      verifiedCalculations.push({ label: "Khối lượng m", value: `${m} kg` });
      verifiedCalculations.push({ label: "Gia tốc tính xác định a = F/m", value: `${evalA.value} m/s²` });
    }
    const content =
      `Chào em (chương trình lớp ${grade})! Lumi vừa kiểm tra trực tiếp thông số mô phỏng của em: với hợp lực F_net = ${f} N và khối lượng m = ${m} kg, bộ tính xác định cho gia tốc a = ${evalA.value ?? "?"} m/s².\n\n` +
      `Vì gia tốc tỉ lệ nghịch với khối lượng (a = F_net / m), khi giữ nguyên lực mà tăng khối lượng lên gấp đôi thì mức quán tính tăng gấp đôi nên gia tốc giảm đi một nửa — sau cùng khoảng thời gian, xe nặng hơn sẽ có vận tốc nhỏ hơn.\n\n` +
      `Gợi ý thực nghiệm cho em: Thử tăng lực lên gấp đôi thành ${f * 2} N xem gia tốc có tăng lên đúng ${doubleF.value ?? "?"} m/s² không nhé!`;
    return {
      content,
      verifiedCalculations,
      suggestedLessons: [
        { slug: "dinh-luat-ii-newton", titleVi: "Định luật II Newton – Lực, Khối lượng & Gia tốc" },
        { slug: "dinh-luat-i-newton", titleVi: "Định luật I Newton – Quán tính" },
      ],
      sources: [...sources, "Isaac Newton — Principia (1687)", "SGK Vật lý 10 GDPT 2018"],
    };
  }

  // 2. Pendulum
  if (q.includes("con lắc") || q.includes("chu kỳ") || context?.simulationSlug === "simple-pendulum") {
    const l = Number(params.length ?? 1);
    const g = Number(params.gravity ?? 9.8);
    const tSmall = computePendulumSmallAnglePeriod(l, g);
    verifiedCalculations.push({ label: "Chiều dài dây l", value: `${l} m` });
    verifiedCalculations.push({ label: "Gia tốc trọng trường g", value: `${g} m/s²` });
    verifiedCalculations.push({ label: "Chu kỳ góc nhỏ T = 2π√(l/g)", value: `${tSmall.toFixed(3)} s` });
    return {
      content:
        `Với chiều dài dây l = ${l} m và g = ${g} m/s², chu kỳ góc nhỏ của con lắc là T ≈ ${tSmall.toFixed(3)} s. Lưu ý thú vị: khối lượng quả nặng KHÔNG xuất hiện trong công thức T = 2π√(l/g)! Nhưng nếu em kéo góc lệch lớn hơn 15°, lực kéo về tỉ lệ với sin(θ) nhỏ hơn θ nên chu kỳ thực tế (giải bằng RK4) sẽ lớn hơn một chút so với công thức gần đúng.\n\nEm thử dự đoán: muốn chu kỳ tăng gấp đôi thì cần tăng chiều dài dây lên mấy lần?`,
      verifiedCalculations,
      suggestedLessons: [{ slug: "con-lac-don-nang-luong", titleVi: "Con lắc đơn & Chuyển hóa Cơ năng" }],
      sources,
    };
  }

  // 3. pH / Chemistry
  if (q.includes("ph") || q.includes("axit") || q.includes("bazơ") || q.includes("mol") || q.includes("nước") || context?.subject === "chemistry") {
    const phVal = Number(params.ph ?? 7);
    const phState = evaluatePhState(phVal, "universal");
    const h2o = calculateMolarMass("H2O");
    verifiedCalculations.push({ label: "Giá trị pH đang xét", value: `${phState.ph} (${phState.regionVi})` });
    verifiedCalculations.push({ label: "Nồng độ [H⁺]", value: `${phState.hConc.toExponential(1)} mol/L` });
    verifiedCalculations.push({ label: "Khối lượng mol chuẩn H₂O", value: `${h2o.molarMass} g/mol` });
    return {
      content:
        `Ở mốc pH = ${phState.ph}, dung dịch thuộc ${phState.regionVi} với [H⁺] = ${phState.hConc.toExponential(1)} mol/L. Hãy nhớ thang pH là thang logarit: giảm 1 đơn vị pH nghĩa là nồng độ ion H⁺ tăng gấp 10 lần!\n\nMỗi chất chỉ thị (như quỳ tím, phenolphthalein hay bắp cải tím) lại có khoảng chuyển màu khác nhau. Em thử chọn mẫu Nước chanh (pH 2.2) rồi chuyển đổi các chất chỉ thị để quan sát sự khác biệt nhé!`,
      verifiedCalculations,
      suggestedLessons: [
        { slug: "thang-ph-va-chat-chi-thi", titleVi: "Thang pH & Sắc màu Chất chỉ thị" },
        { slug: "can-bang-phuong-trinh-hoa-hoc", titleVi: "Cân bằng Phương trình Hóa học" },
      ],
      sources: [...sources, "IUPAC Periodic & Acid-Base Reference"],
    };
  }

  // 4. Quadratic / Pythagoras / Math
  if (q.includes("parabol") || q.includes("bậc hai") || q.includes("pythagoras") || q.includes("đồ thị") || context?.subject === "mathematics") {
    const a = Number(params.a ?? 1);
    const b = Number(params.b ?? -5);
    const c = Number(params.c ?? 6);
    const quad = analyzeQuadratic(a, b, c);
    const pyth = computePythagoras(3, 4);
    verifiedCalculations.push({ label: `Phân tích y = ${a}x² + (${b})x + ${c}`, value: quad.isDegenerateLinear ? "Đường thẳng (a = 0)" : `Δ = ${quad.discriminant}, nghiệm: ${quad.roots.join(", ") || "vô nghiệm"}` });
    verifiedCalculations.push({ label: "Bộ Pythagoras mẫu (3, 4)", value: `c = ${pyth.c}` });
    return {
      content:
        `${quad.explanationVi}\n\nMẹo ghi nhớ nhanh từ Giáo sư Fibonaccius: Hệ số a điều khiển bề lõm và độ mở (nếu a = 0 parabol biến thành đường thẳng), hệ số c luôn là giao điểm với trục tung (0, c), còn trục đối xứng nằm tại x = -b/(2a). Em thử kéo riêng từng thanh trượt trong Máy vẽ đồ thị để tự kiểm chứng nhé!`,
      verifiedCalculations,
      suggestedLessons: [
        { slug: "ham-so-bac-hai-parabol", titleVi: "Hàm số bậc hai & Đồ thị Parabol" },
        { slug: "dinh-ly-pythagoras-truc-quan", titleVi: "Định lý Pythagoras tương tác" },
      ],
      sources,
    };
  }

  // 5. Ohm's law
  if (q.includes("ohm") || q.includes("điện") || q.includes("mạch") || context?.simulationSlug === "ohm-law") {
    const u = Number(params.voltage ?? 12);
    const r = Math.max(0.1, Number(params.resistance ?? 6));
    const i = u / r;
    const p = u * i;
    verifiedCalculations.push({ label: "Cường độ dòng điện I = U/R", value: `${i.toFixed(2)} A` });
    verifiedCalculations.push({ label: "Công suất tiêu thụ P = U·I", value: `${p.toFixed(2)} W` });
    return {
      content:
        `Với nguồn U = ${u} V và điện trở R = ${r} Ω, định luật Ohm xác nhận cường độ dòng điện là I = ${i.toFixed(2)} A và công suất bóng đèn là P = ${p.toFixed(2)} W.\n\nTrước khi Lumi bật mí đáp án: theo em nếu ta giữ nguyên U = ${u} V nhưng tăng R gấp đôi thì dòng điện I sẽ tăng hay giảm?`,
      verifiedCalculations,
      suggestedLessons: [{ slug: "dinh-luat-ohm-mach-dien", titleVi: "Định luật Ohm & Mạch điện cổ điển" }],
      sources,
    };
  }

  // 6. General helpful Socratic response grounded in active simulation context
  const paramSummary = Object.entries(params)
    .slice(0, 4)
    .map(([k, v]) => `${k} = ${v}`)
    .join(", ");
  const resultSummary = Object.entries(results)
    .slice(0, 3)
    .map(([k, v]) => `${k} = ${v}`)
    .join(", ");

  const matchingLessons = LESSONS.filter((l) => l.subject === (context?.subject ?? "physics")).slice(0, 2);

  return {
    content:
      `Lumi đã nhận câu hỏi của em (trình độ Lớp ${grade})! ` +
      (paramSummary ? `Thông số hiện tại trong thí nghiệm của em là (${paramSummary})${resultSummary ? ` → kết quả đo được (${resultSummary})` : ""}. ` : "") +
      `Để hiểu thật sâu bản chất, em hãy áp dụng 3 bước của Học viện Aetheria:\n1. Xác định các đại lượng đầu vào nào đang thay đổi và đại lượng nào đang giữ cố định.\n2. Dự đoán chiều tăng/giảm trước khi kéo thanh trượt.\n3. Đối chiếu ngay với công thức toán học và đồ thị.\n\nEm có thể hỏi Lumi cụ thể hơn về Định luật Newton, Rơi tự do, Con lắc đơn, Định luật Ohm, Thang pH, Cân bằng phương trình hay Parabol nhé!`,
    verifiedCalculations: Object.entries(results)
      .slice(0, 3)
      .map(([k, v]) => ({ label: k, value: String(v) })),
    suggestedLessons: matchingLessons.map((l) => ({ slug: l.slug, titleVi: l.titleVi })),
    sources,
  };
}

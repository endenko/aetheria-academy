import type { TutorContext, TutorMessage } from "@aetheria/shared-types";
import { LESSONS } from "@aetheria/educational-content";
import { FORMULA_LIBRARY, evaluateFormula } from "@aetheria/formula-engine";
import { calculateMolarMass, evaluatePhState } from "@aetheria/chemistry-engine";
import { analyzeQuadratic, computePythagoras } from "@aetheria/mathematics-engine";
import { computePendulumSmallAnglePeriod } from "@aetheria/physics-engine";
import { computeMendelianPunnett } from "@aetheria/biology-engine";
import { computeMoonPhase } from "@aetheria/astronomy-engine";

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

  // Prioritize explicit topic keywords in the student's question FIRST before falling back to context
  const askPendulum = q.includes("con lắc") || q.includes("chu kỳ");
  const askChemistry =
    /(^|[\s,(])ph($|[\s,?.!)=0-9])/i.test(q) ||
    /(^|[\s,(])mol($|[\s,?.!)=0-9])/i.test(q) ||
    q.includes("axit") ||
    q.includes("bazơ") ||
    q.includes("dung dịch") ||
    q.includes("nguyên tố") ||
    q.includes("phương trình hóa") ||
    q.includes("hóa học");
  const askMath = q.includes("parabol") || q.includes("bậc hai") || q.includes("pythagoras") || q.includes("đồ thị") || q.includes("hệ số a");
  const askOhm = /(^|[\s,(])ohm($|[\s,?.!)=])/i.test(q) || q.includes("điện trở") || q.includes("mạch điện") || q.includes("dòng điện") || q.includes("song song") || q.includes("nối tiếp");
  const askFreeFall = q.includes("rơi tự do") || q.includes("chân không") || q.includes("ném xiên") || q.includes("chạm đất");
  const askBio = q.includes("tế bào") || q.includes("quang hợp") || q.includes("di truyền") || q.includes("mendel") || /(^|[\s,(])(dna|adn)($|[\s,?.!)=])/i.test(q) || q.includes("tuần hoàn") || q.includes("hô hấp");
  const askAstro = q.includes("mặt trăng") || q.includes("nhật thực") || q.includes("nguyệt thực") || q.includes("hành tinh") || q.includes("quỹ đạo") || q.includes("bốn mùa");
  const askNewton = q.includes("newton") || q.includes("gia tốc") || q.includes("chậm hơn") || q.includes("quán tính") || (q.includes("khối lượng") && !askPendulum);

  const hasExplicitTopic = askPendulum || askChemistry || askMath || askOhm || askFreeFall || askBio || askAstro || askNewton;

  // 1. Pendulum
  if (askPendulum || (!hasExplicitTopic && context?.simulationSlug === "simple-pendulum")) {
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

  // 2. pH / Chemistry
  if (askChemistry || (!hasExplicitTopic && context?.subject === "chemistry")) {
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

  // 3. Quadratic / Pythagoras / Math
  if (askMath || (!hasExplicitTopic && context?.subject === "mathematics")) {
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

  // 4. Ohm's law (supports single, series R1+R2, and parallel R1//R2)
  if (askOhm || (!hasExplicitTopic && context?.simulationSlug === "ohm-law")) {
    const u = Number(params.voltage ?? 12);
    const r1 = Math.max(0.1, Number(params.resistance ?? 6));
    const r2 = Math.max(0.1, Number(params.resistance2 ?? 6));
    const mode = String(params.circuitMode ?? "single");
    const rEq = mode === "series" ? r1 + r2 : mode === "parallel" ? (r1 * r2) / (r1 + r2) : r1;
    const i = u / rEq;
    const p = u * i;
    const modeVi = mode === "series" ? "Mạch nối tiếp (R₁ + R₂)" : mode === "parallel" ? "Mạch song song (R₁ // R₂)" : "Mạch đơn (1 điện trở)";
    verifiedCalculations.push({ label: `Điện trở tương đương (${modeVi})`, value: `${rEq.toFixed(2)} Ω` });
    verifiedCalculations.push({ label: "Cường độ dòng điện I = U/R_eq", value: `${i.toFixed(2)} A` });
    verifiedCalculations.push({ label: "Công suất tiêu thụ P = U·I", value: `${p.toFixed(2)} W` });
    return {
      content:
        `Trong ${modeVi} với nguồn U = ${u} V và R_eq = ${rEq.toFixed(2)} Ω, định luật Ohm xác nhận cường độ dòng điện mạch chính là I = ${i.toFixed(2)} A và công suất P = ${p.toFixed(2)} W.\n\n` +
        (mode === "series"
          ? `Vì mắc nối tiếp nên dòng điện qua R₁ và R₂ bằng nhau, còn hiệu điện thế chia tỉ lệ thuận: U₁ = ${(i * r1).toFixed(2)} V và U₂ = ${(i * r2).toFixed(2)} V.`
          : mode === "parallel"
          ? `Vì mắc song song nên hai nhánh cùng áp ${u} V, dòng điện chia nhánh: I₁ = ${(u / r1).toFixed(2)} A và I₂ = ${(u / r2).toFixed(2)} A (tổng I₁ + I₂ = ${i.toFixed(2)} A).`
          : `Trước khi Lumi bật mí đáp án: theo em nếu ta giữ nguyên U = ${u} V nhưng tăng R gấp đôi thì dòng điện I sẽ tăng hay giảm?`),
      verifiedCalculations,
      suggestedLessons: [{ slug: "dinh-luat-ohm-mach-dien", titleVi: "Định luật Ohm & Mạch điện cổ điển" }],
      sources,
    };
  }

  // 5. Free fall & Projectile Motion
  if (askFreeFall || (!hasExplicitTopic && (context?.simulationSlug === "free-fall" || context?.simulationSlug === "projectile-motion"))) {
    const h = Math.max(0.5, Number(params.height ?? 25));
    const g = Math.max(0.5, Number(params.gravity ?? 9.8));
    const tFall = Math.sqrt((2 * h) / g);
    const vImpact = g * tFall;
    verifiedCalculations.push({ label: "Độ cao thả h", value: `${h} m` });
    verifiedCalculations.push({ label: "Thời gian rơi chân không t = √(2h/g)", value: `${tFall.toFixed(2)} s` });
    verifiedCalculations.push({ label: "Vận tốc chạm đất v = g·t", value: `${vImpact.toFixed(2)} m/s` });
    return {
      content:
        `Trong chân không (không có sức cản không khí), mọi vật thả từ độ cao h = ${h} m với trọng trường g = ${g} m/s² đều rơi với cùng gia tốc g và chạm đất sau đúng t = √(2h/g) ≈ ${tFall.toFixed(2)} s (v = ${vImpact.toFixed(2)} m/s) — không phụ thuộc vào khối lượng nặng hay nhẹ!\n\nKhi có không khí, lực cản tỉ lệ với diện tích mặt cản nên lông vũ và tờ giấy phẳng rơi chậm hơn nhiều so với bi kim loại.`,
      verifiedCalculations,
      suggestedLessons: [{ slug: "su-roi-tu-do", titleVi: "Sự rơi tự do – Thí nghiệm Galileo" }],
      sources: [...sources, "Galileo Galilei — Two New Sciences (1638)"],
    };
  }

  // 6. Biology (Cells, Photosynthesis, Genetics)
  if (askBio || (!hasExplicitTopic && context?.subject === "biology")) {
    const punnett = computeMendelianPunnett("Aa", "Aa");
    verifiedCalculations.push({ label: "Phép lai chuẩn Aa × Aa", value: punnett.phenotypeSummaryVi });
    verifiedCalculations.push({ label: "Phương trình Quang hợp", value: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂" });
    return {
      content:
        `Chào nhà sinh học trẻ lớp ${grade}! Trong tế bào nhân thực, Ti thể đóng vai trò nhà máy tạo ATP qua hô hấp tế bào, còn Lục lạp (chỉ có ở tế bào thực vật) chuyển hóa quang năng thành hóa năng.\n\nVề di truyền học Mendel, khi lai hai cá thể dị hợp Aa × Aa, bảng Punnett xác định tỉ lệ kiểu gen 1 AA : 2 Aa : 1 aa và kiểu hình ${punnett.phenotypeSummaryVi}. Em hãy thử đổi kiểu gen P₁, P₂ trong phòng thí nghiệm Sinh học để đối chiếu nhé!`,
      verifiedCalculations,
      suggestedLessons: [{ slug: "cau-tao-te-bao-va-quang-hop", titleVi: "Cấu tạo Tế bào & Quang hợp" }],
      sources,
    };
  }

  // 7. Astronomy (Solar system, Moon phases, Orbits)
  if (askAstro || (!hasExplicitTopic && context?.subject === "astronomy")) {
    const moon = computeMoonPhase(Number(params.moonDay ?? 14.7));
    verifiedCalculations.push({ label: `Pha Mặt Trăng ngày ${params.moonDay ?? 14.7}`, value: `${moon.phaseNameVi} (${moon.illuminationPct}%)` });
    verifiedCalculations.push({ label: "Độ nghiêng trục Trái Đất", value: "23.44° (Nguyên nhân sinh ra 4 mùa)" });
    return {
      content:
        `Từ Đài thiên văn Aetheria: Mặt Trăng không tự phát sáng mà phản xạ ánh sáng Mặt Trời — góc nhìn thay đổi trong chu kỳ 29.5 ngày tạo nên các pha (${moon.phaseNameVi}: ${moon.illuminationPct}% chiếu sáng).\n\nKhi Trái Đất chuyển động quanh Mặt Trời, lực hấp dẫn F = G·M·m/r² đóng vai trò lực hướng tâm giữ hành tinh trên quỹ đạo elip. Em thử thay đổi tỉ số vận tốc tiếp tuyến trong mô phỏng Quỹ đạo để xem lúc nào hành tinh thoát ly nhé!`,
      verifiedCalculations,
      suggestedLessons: [{ slug: "he-mat-troi-va-quy-dao", titleVi: "Hệ Mặt Trời, Pha Mặt Trăng & Quỹ đạo" }],
      sources,
    };
  }

  // 8. Newton's Laws / Mass-Force-Acceleration analysis
  if (
    askNewton ||
    (!hasExplicitTopic && (context?.lesson?.includes("newton") || context?.simulationSlug?.includes("newton")))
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

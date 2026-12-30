import type { QuizDefinition, QuizQuestion } from "@aetheria/shared-types";
import { PRACTICE_QUESTION_BANK, filterPracticeQuestions } from "./question-bank";

export { PRACTICE_QUESTION_BANK, filterPracticeQuestions };

export const QUIZ_BANK: QuizDefinition[] = [
  {
    id: "quiz-newton-laws",
    titleVi: "Kiểm tra: Ba Định luật Newton & Quán tính",
    subject: "physics",
    grade: 10,
    lessonSlug: "dinh-luat-ii-newton",
    timeLimitMinutes: 15,
    questions: [
      {
        id: "q-n1-mc",
        type: "multiple_choice",
        difficulty: "nhan_biet",
        subject: "physics",
        grade: 10,
        promptVi: "Khi hợp lực tác dụng lên một vật đang chuyển động bằng 0 N, vật sẽ như thế nào?",
        options: [
          "Lập tức dừng lại",
          "Chuyển động chậm dần rồi dừng",
          "Tiếp tục chuyển động thẳng đều với vận tốc cũ",
          "Tăng tốc đều mãi mãi",
        ],
        correctIndex: 2,
        explanationVi: "Theo định luật I Newton, khi ΣF = 0 thì gia tốc a = 0 nên vận tốc không đổi.",
        misconceptionTag: "force-needed-for-motion",
        xpValue: 10,
      },
      {
        id: "q-n2-num",
        type: "numeric_input",
        difficulty: "thong_hieu",
        subject: "physics",
        grade: 10,
        promptVi: "Một chiếc xe có khối lượng 5 kg chịu hợp lực 20 N trên mặt phẳng không ma sát. Gia tốc của xe là bao nhiêu (m/s²)?",
        formulaLatex: "a = \\frac{F_{\\text{net}}}{m}",
        numericAnswer: 4,
        numericTolerance: 0.05,
        numericUnit: "m/s²",
        explanationVi: "a = F_net / m = 20 / 5 = 4 m/s².",
        misconceptionTag: "newton2-ratio",
        xpValue: 15,
      },
      {
        id: "q-n2-sim",
        type: "simulation_based",
        difficulty: "van_dung",
        subject: "physics",
        grade: 10,
        promptVi: "Một chiếc xe khối lượng 4 kg xuất phát từ trạng thái đứng yên. Hãy nhập hợp lực F (N) để sau 5 giây xe đạt vận tốc 10 m/s.",
        simulationSlug: "newton-second-law",
        simulationTarget: { parameterKey: "appliedForceA", expectedValue: 8, tolerance: 0.1 },
        numericAnswer: 8,
        numericTolerance: 0.1,
        numericUnit: "N",
        explanationVi: "Gia tốc cần đạt: a = (10 − 0) / 5 = 2 m/s². Vậy F = m·a = 4 × 2 = 8 N.",
        misconceptionTag: "kinematics-force-link",
        xpValue: 20,
      },
      {
        id: "q-n3-tf",
        type: "true_false",
        difficulty: "thong_hieu",
        subject: "physics",
        grade: 10,
        promptVi: "Đúng hay Sai: Cặp lực và phản lực trong định luật III Newton luôn cân bằng nhau vì chúng có cùng độ lớn và ngược chiều.",
        correctBoolean: false,
        explanationVi: "Sai! Lực và phản lực đặt vào HAI VẬT KHÁC NHAU nên không phải hai lực cân bằng và không triệt tiêu nhau.",
        misconceptionTag: "action-reaction-cancel",
        xpValue: 15,
      },
      {
        id: "q-n2-multi",
        type: "multiple_select",
        difficulty: "van_dung",
        subject: "physics",
        grade: 10,
        promptVi: "Chọn TẤT CẢ các cách làm tăng gia tốc của một xe thí nghiệm không ma sát lên gấp đôi:",
        options: [
          "Giữ nguyên khối lượng và tăng hợp lực gấp đôi",
          "Giữ nguyên hợp lực và giảm khối lượng đi một nửa",
          "Tăng cả hợp lực và khối lượng lên gấp đôi",
          "Giảm cả hợp lực và khối lượng đi một nửa",
        ],
        correctIndices: [0, 1],
        explanationVi: "Vì a = F/m, tăng F gấp đôi (giữ m) hoặc giảm m một nửa (giữ F) đều làm a tăng gấp đôi.",
        xpValue: 20,
      },
      {
        id: "q-n2-formula",
        type: "formula_completion",
        difficulty: "nhan_biet",
        subject: "physics",
        grade: 10,
        promptVi: "Hoàn thành công thức biến đổi tìm khối lượng từ định luật II Newton: m = ___ (với a ≠ 0).",
        options: ["F / a", "F × a", "a / F", "F + a"],
        correctIndex: 0,
        explanationVi: "Từ F = m·a suy ra m = F / a khi gia tốc a khác 0.",
        xpValue: 10,
      },
      {
        id: "q-n1-error",
        type: "error_identification",
        difficulty: "van_dung_cao",
        subject: "physics",
        grade: 10,
        promptVi: "Trong thí nghiệm có ma sát, khi một bạn tắt lực kéo, mô phỏng lỗi lại khiến chiếc xe dừng rồi chạy giật lùi. Lỗi vật lý ở đây là gì?",
        options: [
          "Lực ma sát trượt luôn đổi chiều để cản trở chuyển động và bằng 0 khi xe dừng — ma sát không bao giờ tự làm vật chạy ngược lại",
          "Lực ma sát phải làm xe tăng tốc về phía trước",
          "Khối lượng xe tự biến mất khi dừng",
          "Không có lỗi vật lý nào cả",
        ],
        correctIndex: 0,
        explanationVi: "Ma sát chỉ chống lại chuyển động tương đối; khi vận tốc về 0 và không có ngoại lực, ma sát triệt tiêu về 0.",
        misconceptionTag: "friction-reversal",
        xpValue: 25,
      },
      {
        id: "q-n2-explain",
        type: "short_explanation",
        difficulty: "van_dung",
        subject: "physics",
        grade: 10,
        promptVi: "Giải thích ngắn gọn tại sao cùng một lực đẩy 20 N nhưng xe 10 kg tăng tốc chậm hơn xe 5 kg.",
        expectedKeywords: ["khối lượng", "tỉ lệ nghịch", "gia tốc", "quán tính"],
        explanationVi: "Do khối lượng lớn hơn gấp đôi nên mức quán tính lớn hơn và theo a = F/m, gia tốc tỉ lệ nghịch với khối lượng (giảm còn một nửa).",
        xpValue: 20,
      },
    ],
  },
  {
    id: "quiz-chemistry-essentials",
    titleVi: "Kiểm tra: Thang pH, Bảng tuần hoàn & Cân bằng phương trình",
    subject: "chemistry",
    grade: 9,
    lessonSlug: "thang-ph-va-chat-chi-thi",
    timeLimitMinutes: 12,
    questions: [
      {
        id: "q-che-ph",
        type: "prediction",
        difficulty: "nhan_biet",
        subject: "chemistry",
        grade: 9,
        promptVi: "Nhỏ phenolphthalein vào dung dịch NaOH (pH ≈ 12.5). Dự đoán màu dung dịch sau khi nhỏ:",
        options: ["Không màu", "Chuyển màu hồng cánh sen", "Chuyển màu xanh lá", "Tạo kết tủa đen"],
        correctIndex: 1,
        explanationVi: "Phenolphthalein không màu ở pH < 8.2 và chuyển hồng đậm trong môi trường bazơ.",
        xpValue: 15,
      },
      {
        id: "q-che-molar",
        type: "numeric_input",
        difficulty: "nhan_biet",
        subject: "chemistry",
        grade: 8,
        promptVi: "Tính khối lượng mol của nước H₂O (biết H = 1, O = 16) theo đơn vị g/mol:",
        numericAnswer: 18,
        numericTolerance: 0.1,
        numericUnit: "g/mol",
        explanationVi: "M(H₂O) = 2×1 + 16 = 18 g/mol.",
        xpValue: 15,
      },
      {
        id: "q-che-match",
        type: "matching",
        difficulty: "thong_hieu",
        subject: "chemistry",
        grade: 9,
        promptVi: "Ghép đúng mẫu dung dịch với khoảng pH tương ứng:",
        matchingPairs: [
          { left: "Nước chanh", right: "pH ≈ 2.2 (Axit)" },
          { left: "Nước cất", right: "pH = 7.0 (Trung tính)" },
          { left: "Dung dịch xà phòng", right: "pH ≈ 10.5 (Bazơ)" },
        ],
        explanationVi: "Axit có pH < 7, trung tính pH = 7, bazơ pH > 7 ở 25 °C.",
        xpValue: 20,
      },
      {
        id: "q-che-order",
        type: "drag_drop",
        difficulty: "thong_hieu",
        subject: "chemistry",
        grade: 8,
        promptVi: "Sắp xếp các bước cân bằng phương trình hóa học theo thứ tự hợp lý:",
        dragItems: [
          "Viết sơ đồ phản ứng gồm chất tham gia và sản phẩm",
          "Đếm số nguyên tử mỗi nguyên tố ở hai vế",
          "Đặt hệ số tỉ lượng nguyên tối giản trước công thức",
          "Kiểm tra lại sự bảo toàn nguyên tử ở cả hai vế",
        ],
        correctOrder: [
          "Viết sơ đồ phản ứng gồm chất tham gia và sản phẩm",
          "Đếm số nguyên tử mỗi nguyên tố ở hai vế",
          "Đặt hệ số tỉ lượng nguyên tối giản trước công thức",
          "Kiểm tra lại sự bảo toàn nguyên tử ở cả hai vế",
        ],
        explanationVi: "Luôn giữ nguyên chỉ số trong công thức hóa học và chỉ điều chỉnh hệ số đứng trước.",
        xpValue: 20,
      },
    ],
  },
  {
    id: "quiz-math-geometry",
    titleVi: "Kiểm tra: Hàm số bậc hai, Pythagoras & Hình học 3D",
    subject: "mathematics",
    grade: 9,
    lessonSlug: "ham-so-bac-hai-parabol",
    timeLimitMinutes: 15,
    questions: [
      {
        id: "q-mat-pyth",
        type: "numeric_input",
        difficulty: "nhan_biet",
        subject: "mathematics",
        grade: 8,
        promptVi: "Tam giác vuông có hai cạnh góc vuông a = 3 cm và b = 4 cm. Tính độ dài cạnh huyền c (cm):",
        numericAnswer: 5,
        numericTolerance: 0.01,
        numericUnit: "cm",
        explanationVi: "c = √(3² + 4²) = √25 = 5 cm.",
        xpValue: 15,
      },
      {
        id: "q-mat-quad-graph",
        type: "graph_interpretation",
        difficulty: "thong_hieu",
        subject: "mathematics",
        grade: 10,
        promptVi: "Cho đồ thị parabol y = x² − 5x + 6. Hai giao điểm của đồ thị với trục hoành Ox có hoành độ là:",
        options: ["x = -2 và x = -3", "x = 2 và x = 3", "x = 1 và x = 6", "Không cắt trục hoành"],
        correctIndex: 1,
        explanationVi: "Giải x² − 5x + 6 = (x − 2)(x − 3) = 0 cho hai nghiệm x = 2 và x = 3.",
        xpValue: 15,
      },
      {
        id: "q-mat-cube",
        type: "step_by_step",
        difficulty: "nhan_biet",
        subject: "mathematics",
        grade: 7,
        promptVi: "Tính thể tích hình lập phương có cạnh a = 3 cm (đơn vị cm³):",
        numericAnswer: 27,
        numericTolerance: 0.01,
        numericUnit: "cm³",
        explanationVi: "Áp dụng V = a³ = 3 × 3 × 3 = 27 cm³.",
        xpValue: 15,
      },
      {
        id: "q-mat-label",
        type: "diagram_labeling",
        difficulty: "thong_hieu",
        subject: "mathematics",
        grade: 10,
        promptVi: "Điểm thấp nhất của parabol y = ax² + bx + c (với a > 0) được gọi là gì?",
        options: ["Đỉnh parabol I(-b/2a, -Δ/4a)", "Gốc tọa độ O(0, 0)", "Tiệm cận đứng", "Tâm đường tròn"],
        correctIndex: 0,
        explanationVi: "Với a > 0, parabol quay bề lõm lên nên đỉnh I chính là điểm có tung độ nhỏ nhất.",
        xpValue: 15,
      },
    ],
  },
  {
    id: "quiz-biology-astronomy",
    titleVi: "Kiểm tra: Tế bào, Di truyền Mendel & Hệ Mặt Trời",
    subject: "biology",
    grade: 9,
    lessonSlug: "cau-tao-te-bao-va-quang-hop",
    timeLimitMinutes: 12,
    questions: [
      ...PRACTICE_QUESTION_BANK.filter((q) => q.subject === "biology").slice(0, 4),
      ...PRACTICE_QUESTION_BANK.filter((q) => q.subject === "astronomy").slice(0, 3),
    ],
  },
  {
    id: "quiz-exam-grade9",
    titleVi: "Đề Ôn thi vào Lớp 10 Tổng hợp (Toán – Lý – Hóa 9)",
    subject: "natural-science",
    grade: 9,
    timeLimitMinutes: 25,
    questions: [
      ...PRACTICE_QUESTION_BANK.filter((q) => q.grade === 9 && q.subject === "physics").slice(0, 4),
      ...PRACTICE_QUESTION_BANK.filter((q) => q.grade === 9 && q.subject === "chemistry").slice(0, 3),
      ...PRACTICE_QUESTION_BANK.filter((q) => q.grade === 9 && q.subject === "mathematics").slice(0, 3),
    ],
  },
  {
    id: "quiz-exam-grade12",
    titleVi: "Đề Luyện thi THPT Quốc gia (Vật lý – Hóa học – Toán 10–12)",
    subject: "physics",
    grade: 12,
    timeLimitMinutes: 30,
    questions: [
      ...PRACTICE_QUESTION_BANK.filter((q) => q.subject === "physics" && q.grade >= 10).slice(0, 4),
      ...PRACTICE_QUESTION_BANK.filter((q) => q.subject === "chemistry" && q.grade >= 10).slice(0, 3),
      ...PRACTICE_QUESTION_BANK.filter((q) => q.subject === "mathematics" && q.grade >= 10).slice(0, 3),
    ],
  },
];

export interface SubmittedAnswer {
  questionId: string;
  selectedIndex?: number;
  selectedIndices?: number[];
  booleanAnswer?: boolean;
  numericAnswer?: number;
  textAnswer?: string;
  orderedItems?: string[];
  matchedPairs?: Record<string, string>;
}

export interface GradedQuestionResult {
  questionId: string;
  correct: boolean;
  earnedXp: number;
  feedbackVi: string;
  misconceptionTag?: string;
}

export interface QuizGradeReport {
  quizId: string;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  totalXpEarned: number;
  results: GradedQuestionResult[];
  detectedMisconceptions: string[];
  recommendedNextDifficulty: "nhan_biet" | "thong_hieu" | "van_dung" | "van_dung_cao";
}

export function gradeQuestion(q: QuizQuestion, answer: SubmittedAnswer): GradedQuestionResult {
  let correct = false;

  switch (q.type) {
    case "multiple_choice":
    case "formula_completion":
    case "graph_interpretation":
    case "diagram_labeling":
    case "prediction":
    case "error_identification":
      correct = answer.selectedIndex === q.correctIndex;
      break;
    case "multiple_select": {
      const expected = [...(q.correctIndices ?? [])].sort().join(",");
      const got = [...(answer.selectedIndices ?? [])].sort().join(",");
      correct = expected.length > 0 && expected === got;
      break;
    }
    case "true_false":
      correct = answer.booleanAnswer === q.correctBoolean;
      break;
    case "numeric_input":
    case "simulation_based":
    case "experiment_challenge":
    case "step_by_step": {
      const tol = q.numericTolerance ?? 0.05;
      if (typeof answer.numericAnswer === "number" && typeof q.numericAnswer === "number") {
        correct = Math.abs(answer.numericAnswer - q.numericAnswer) <= tol;
      }
      break;
    }
    case "short_explanation": {
      const text = (answer.textAnswer ?? "").toLowerCase();
      const keywords = q.expectedKeywords ?? [];
      const hits = keywords.filter((kw) => text.includes(kw.toLowerCase())).length;
      correct = text.length >= 12 && hits >= Math.min(2, keywords.length);
      break;
    }
    case "drag_drop": {
      const expected = (q.correctOrder ?? []).join("|");
      const got = (answer.orderedItems ?? []).join("|");
      correct = expected.length > 0 && expected === got;
      break;
    }
    case "matching": {
      const pairs = q.matchingPairs ?? [];
      correct =
        pairs.length > 0 &&
        pairs.every((p) => answer.matchedPairs?.[p.left] === p.right);
      break;
    }
  }

  return {
    questionId: q.id,
    correct,
    earnedXp: correct ? q.xpValue : 0,
    feedbackVi: correct
      ? `Chính xác! ${q.explanationVi}`
      : `Chưa chính xác. Gợi ý giải thích: ${q.explanationVi}`,
    misconceptionTag: !correct ? q.misconceptionTag : undefined,
  };
}

export function gradeQuiz(quiz: QuizDefinition, answers: SubmittedAnswer[]): QuizGradeReport {
  const map = new Map(answers.map((a) => [a.questionId, a]));
  const results = quiz.questions.map((q) =>
    gradeQuestion(q, map.get(q.id) ?? { questionId: q.id })
  );
  const correctCount = results.filter((r) => r.correct).length;
  const scorePercent = quiz.questions.length > 0 ? Math.round((correctCount / quiz.questions.length) * 100) : 0;
  const totalXpEarned = results.reduce((sum, r) => sum + r.earnedXp, 0) + (scorePercent >= 70 ? 50 : 15);
  const detectedMisconceptions = Array.from(
    new Set(results.map((r) => r.misconceptionTag).filter((x): x is string => Boolean(x)))
  );
  const recommendedNextDifficulty =
    scorePercent >= 85
      ? "van_dung_cao"
      : scorePercent >= 65
      ? "van_dung"
      : scorePercent >= 40
      ? "thong_hieu"
      : "nhan_biet";

  return {
    quizId: quiz.id,
    totalQuestions: quiz.questions.length,
    correctCount,
    scorePercent,
    totalXpEarned,
    results,
    detectedMisconceptions,
    recommendedNextDifficulty,
  };
}

export function getQuizById(id: string): QuizDefinition | undefined {
  return QUIZ_BANK.find((q) => q.id === id);
}

export const MISCONCEPTION_EXPLANATIONS: Record<string, { titleVi: string; remedyVi: string; simulationSlug: string }> = {
  "force-needed-for-motion": {
    titleVi: "Hiểu nhầm: Cần hợp lực khác 0 để duy trì chuyển động đều",
    remedyVi: "Mở mô phỏng Định luật I Newton ở chế độ Không ma sát để thấy xe chạy đều mãi khi F_net = 0.",
    simulationSlug: "newton-first-law",
  },
  "newton2-ratio": {
    titleVi: "Hiểu nhầm tỉ số F, m và a",
    remedyVi: "Dùng chế độ so sánh 2 xe trong Định luật II Newton để quan sát gia tốc tỉ lệ nghịch khối lượng.",
    simulationSlug: "newton-second-law",
  },
  "action-reaction-cancel": {
    titleVi: "Hiểu nhầm lực và phản lực triệt tiêu nhau",
    remedyVi: "Quan sát hai xe trượt trong Định luật III Newton — hai mũi tên lực đặt lên hai vật khác nhau nên cả hai cùng tách ra!",
    simulationSlug: "newton-third-law",
  },
  "friction-reversal": {
    titleVi: "Hiểu nhầm chiều của lực ma sát khi vật dừng",
    remedyVi: "Chạy thí nghiệm C trong Định luật I Newton để thấy ma sát giảm về 0 ngay khi vận tốc đạt 0.",
    simulationSlug: "newton-first-law",
  },
  "kinematics-force-link": {
    titleVi: "Chưa kết nối gia tốc từ vận tốc sang lực",
    remedyVi: "Tìm a = Δv / Δt trước, sau đó nhân với khối lượng m để tìm hợp lực F.",
    simulationSlug: "newton-second-law",
  },
};

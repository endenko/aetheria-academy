"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { LearningMode, QuizQuestion, SimulationCatalogEntry, TutorMessage } from "@aetheria/shared-types";
import { getFormulaBySlug } from "@aetheria/formula-engine";
import { LESSONS } from "@aetheria/educational-content";
import { filterPracticeQuestions, gradeQuestion } from "@aetheria/assessment-engine";
import { AcademyButton, AcademyCard, CharacterDialogue, MathFormula, ParchmentPanel, StatusBadge } from "@aetheria/ui";
import { ContextMediaShowcase } from "@/components/media/MultimediaStudio";
import {
  FreeFallSim,
  Newton1Sim,
  Newton2Sim,
  Newton3Sim,
  OhmLawSim,
  ParametricPhysicsSim,
  PendulumSim,
  ProjectileSim,
} from "./PhysicsSimulations";
import {
  EquationBalancerSim,
  MolecularBuilderSim,
  ParametricChemistrySim,
  PeriodicTableSim,
  PhScaleSim,
  VirtualChemistryLabSim,
} from "./ChemistrySimulations";
import {
  AstronomyObservatorySim,
  BiologyModelSim,
  Geometry3DSim,
  ParametricMathSim,
  PythagorasSim,
  QuadraticGraphSim,
} from "./MathBioAstroSimulations";
import { BookmarkPlus, BookOpen, CheckCircle2, HelpCircle, MessageCircle, Save, Send, Trophy, XCircle } from "lucide-react";

const LEARNING_MODES: Array<{ id: LearningMode; labelVi: string; descVi: string }> = [
  { id: "guided", labelVi: "Hướng dẫn", descVi: "Giáo sư hướng dẫn từng bước" },
  { id: "sandbox", labelVi: "Tự do", descVi: "Tự do điều chỉnh thông số" },
  { id: "prediction", labelVi: "Dự đoán", descVi: "Dự đoán trước khi thí nghiệm" },
  { id: "challenge", labelVi: "Thử thách", descVi: "Đạt mục tiêu nhận XP" },
  { id: "comparison", labelVi: "So sánh", descVi: "So sánh hai kịch bản" },
  { id: "story", labelVi: "Câu chuyện", descVi: "Ngữ cảnh lịch sử khoa học" },
  { id: "exam", labelVi: "Kiểm tra", descVi: "Đánh giá kết quả thực nghiệm" },
  { id: "teacher", labelVi: "Giáo viên", descVi: "Ghi chú trình chiếu trên lớp" },
];

export function UniversalSimulationWorkspace({ entry }: { entry: SimulationCatalogEntry }) {
  const [mode, setMode] = useState<LearningMode>("guided");
  const [predictionPick, setPredictionPick] = useState<number | null>(null);
  const [predictionSubmitted, setPredictionSubmitted] = useState(false);
  const [latestParams, setLatestParams] = useState<Record<string, number | string | boolean>>({});
  const [latestResults, setLatestResults] = useState<Record<string, number | string | boolean>>({});
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const [lumiInput, setLumiInput] = useState("");
  const [lumiReply, setLumiReply] = useState<TutorMessage | null>(null);
  const [lumiLoading, setLumiLoading] = useState(false);
  const [snapshotA, setSnapshotA] = useState<{ params: Record<string, number | string | boolean>; results: Record<string, number | string | boolean> } | null>(null);
  const [snapshotB, setSnapshotB] = useState<{ params: Record<string, number | string | boolean>; results: Record<string, number | string | boolean> } | null>(null);
  const [examVerified, setExamVerified] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [quickNoteText, setQuickNoteText] = useState("");
  const [quickNoteSaved, setQuickNoteSaved] = useState(false);
  const [studyOpen, setStudyOpen] = useState(true);
  const [miniNumAns, setMiniNumAns] = useState<Record<string, string>>({});
  const [miniChoiceAns, setMiniChoiceAns] = useState<Record<string, number>>({});
  const [miniFeedback, setMiniFeedback] = useState<Record<string, { ok: boolean; msg: string }>>({});
  const initialParamSigRef = useRef<string | null>(null);
  const awardedKeysRef = useRef<Set<string>>(new Set());

  const linkedFormulas = useMemo(
    () => entry.formulaSlugs.map((s) => getFormulaBySlug(s)).filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [entry.formulaSlugs]
  );

  const linkedLessons = useMemo(() => {
    const exact = LESSONS.filter((l) => l.simulationSlug === entry.slug);
    return exact.length > 0 ? exact.slice(0, 2) : LESSONS.filter((l) => l.subject === entry.subject).slice(0, 2);
  }, [entry.slug, entry.subject]);

  const miniQuestions: QuizQuestion[] = useMemo(() => {
    const seed = entry.id.split("").reduce((s, ch) => s + ch.charCodeAt(0), 0);
    const pool = filterPracticeQuestions({ subject: entry.subject, limit: 60 }).items;
    if (pool.length === 0) return [];
    const q1 = pool[seed % pool.length];
    const q2 = pool[(seed + 7) % pool.length];
    return q1.id === q2.id ? [q1] : [q1, q2];
  }, [entry.id, entry.subject]);

  const saveQuickNote = async () => {
    const body = quickNoteText.trim();
    if (!body) return;
    const paramLine = Object.entries(latestParams).slice(0, 4).map(([k, v]) => `${k}=${v}`).join(", ");
    const resLine = Object.entries(latestResults).slice(0, 3).map(([k, v]) => `${k}=${v}`).join(", ");
    const res = await fetch("/api/notebooks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `Ghi chú ${entry.shortTitleVi}`,
        folder: `Mô phỏng Lớp ${entry.grades[0] ?? 10}`,
        subject: entry.subject,
        content: `${body}${paramLine ? `\n\n[Thông số đo: ${paramLine}${resLine ? ` → ${resLine}` : ""}]` : ""}`,
        formulas: linkedFormulas.map((f) => f.latex).slice(0, 2),
        tags: [entry.slug, "mo-phong"],
      }),
    });
    if (res.ok) {
      setQuickNoteSaved(true);
      setQuickNoteText("");
      setTimeout(() => setQuickNoteSaved(false), 3000);
    }
  };

  const checkMiniQuestion = (q: QuizQuestion) => {
    if (q.type === "numeric_input") {
      const parsed = Number((miniNumAns[q.id] ?? "").replace(",", "."));
      if (!miniNumAns[q.id]?.trim() || !Number.isFinite(parsed)) {
        setMiniFeedback((prev) => ({ ...prev, [q.id]: { ok: false, msg: "Nhập một đáp số hợp lệ trước khi kiểm tra." } }));
        return;
      }
      const r = gradeQuestion(q, { questionId: q.id, numericAnswer: parsed });
      setMiniFeedback((prev) => ({ ...prev, [q.id]: { ok: r.correct, msg: r.feedbackVi } }));
      if (r.correct) awardXp(`sim-mini:${q.id}`, q.xpValue, `Chính xác câu hỏi vận dụng (+${q.xpValue} XP)!`);
      return;
    }
    if (miniChoiceAns[q.id] === undefined) {
      setMiniFeedback((prev) => ({ ...prev, [q.id]: { ok: false, msg: "Hãy chọn một đáp án trước." } }));
      return;
    }
    const r = gradeQuestion(q, { questionId: q.id, selectedIndex: miniChoiceAns[q.id] });
    setMiniFeedback((prev) => ({ ...prev, [q.id]: { ok: r.correct, msg: r.feedbackVi } }));
    if (r.correct) awardXp(`sim-mini:${q.id}`, q.xpValue, `Chính xác câu hỏi vận dụng (+${q.xpValue} XP)!`);
  };

  const awardXp = async (activityKey: string, xpAmount: number, toastMsg: string) => {
    if (awardedKeysRef.current.has(activityKey)) return;
    awardedKeysRef.current.add(activityKey);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ awardActivityKey: activityKey, xpAmount }),
      });
      if (res.ok) {
        setSaveToast(toastMsg);
        setTimeout(() => setSaveToast(null), 4000);
      }
    } catch {
      // ignore network error in offline mode
    }
  };

  const challengePassed = (() => {
    if (!entry.challenge) return false;
    const val = Number(latestResults[entry.challenge.targetMetric]);
    if (!Number.isFinite(val)) return false;
    return Math.abs(val - entry.challenge.targetValue) <= entry.challenge.tolerance;
  })();

  useEffect(() => {
    if (challengePassed && entry.challenge && (mode === "challenge" || hasInteracted)) {
      awardXp(
        `challenge:${entry.slug}`,
        entry.challenge.xpReward,
        `Hoàn thành thử thách (+${entry.challenge.xpReward} XP đã lưu vào hồ sơ)!`
      );
    }
  }, [challengePassed, entry.challenge, entry.slug, mode, hasInteracted]);

  const STORY_BY_SUBJECT: Record<string, { era: string; scientist: string; scientistSlug: string; storyVi: string }> = {
    physics: {
      era: "Thế kỷ XVII (1638–1687)",
      scientist: "Galileo Galilei & Isaac Newton",
      scientistSlug: "isaac-newton",
      storyVi: "Từ tháp nghiêng Pisa đến tác phẩm Principia (1687), vật lý thực nghiệm đã chuyển từ suy đoán triết học sang các định luật định lượng chính xác cho chuyển động, năng lượng, sóng và điện từ.",
    },
    chemistry: {
      era: "Thế kỷ XVIII–XIX (1789–1869)",
      scientist: "Antoine Lavoisier & Dmitri Mendeleev",
      scientistSlug: "dmitri-mendeleev",
      storyVi: "Định luật bảo toàn khối lượng của Lavoisier và Bảng tuần hoàn 1869 của Mendeleev đã biến thuật giả kim thành khoa học hóa học hiện đại có khả năng tiên đoán tính chất chất chưa từng phát hiện.",
    },
    mathematics: {
      era: "Từ Hy Lạp Cổ đại đến Thế kỷ XVII",
      scientist: "Pythagoras, Euclid & René Descartes",
      scientistSlug: "pythagoras",
      storyVi: "Sự kết hợp giữa hình học cổ điển của Pythagoras–Euclid và hệ tọa độ giải tích của Descartes giúp ta biến mọi phương trình thành đường cong trực quan có thể chạm và khảo sát.",
    },
    biology: {
      era: "Thế kỷ XVII–XIX (1665–1866)",
      scientist: "Robert Hooke & Gregor Mendel",
      scientistSlug: "gregor-mendel",
      storyVi: "Kính hiển vi hé lộ thế giới tế bào sống, trong khi thí nghiệm lai hàng chục nghìn cây đậu Hà Lan của Mendel đặt nền móng toán học cho di truyền học hiện đại.",
    },
    astronomy: {
      era: "Thế kỷ XVI–XVII (1543–1619)",
      scientist: "Nicolaus Copernicus, Galileo & Johannes Kepler",
      scientistSlug: "galileo-galilei",
      storyVi: "Mô hình nhật tâm cùng ba định luật quỹ đạo của Kepler và kính thiên văn của Galileo đã mở rộng chân trời nhân loại ra toàn bộ Hệ Mặt Trời và vũ trụ sâu thẳm.",
    },
  };
  const storyContext = STORY_BY_SUBJECT[entry.subject] ?? STORY_BY_SUBJECT.physics;

  const handleSave = async (payload: {
    parameters: Record<string, number | string | boolean>;
    results: Record<string, number | string | boolean>;
    csv: string;
  }) => {
    const res = await fetch("/api/experiments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: `Thí nghiệm ${entry.shortTitleVi} (${new Date().toLocaleTimeString("vi-VN")})`,
        simulationId: entry.slug,
        subject: entry.subject,
        hypothesis: entry.predictionQuestion?.promptVi || "",
        initialParameters: payload.parameters,
        finalParameters: payload.parameters,
        results: payload.results,
        relatedFormulas: entry.formulaSlugs,
      }),
    });
    if (res.ok) {
      setSaveToast("Đã lưu thí nghiệm vào Sổ tay & Kho thí nghiệm (+15 XP lần đầu)!");
      setTimeout(() => setSaveToast(null), 4000);
    }
  };

  const askLumi = async () => {
    if (!lumiInput.trim()) return;
    setLumiLoading(true);
    try {
      const r = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: lumiInput,
          context: {
            grade: entry.grades[0] ?? 10,
            subject: entry.subject,
            simulationSlug: entry.slug,
            parameters: latestParams,
            results: latestResults,
            learningMode: mode,
          },
        }),
      });
      const json = await r.json();
      if (json?.message) setLumiReply(json.message);
      setLumiInput("");
    } finally {
      setLumiLoading(false);
    }
  };

  const renderEngine = () => {
    const callbacks = {
      onTelemetry: (p: Record<string, number | string | boolean>, r: Record<string, number | string | boolean>) => {
        const sig = JSON.stringify(p);
        if (initialParamSigRef.current === null) {
          initialParamSigRef.current = sig;
        } else if (sig !== initialParamSigRef.current) {
          setHasInteracted(true);
        }
        setLatestParams(p);
        setLatestResults(r);
      },
      onSaveRequest: handleSave,
    };

    switch (entry.engineType) {
      case "newton-1":
        return <Newton1Sim {...callbacks} />;
      case "newton-2":
        return <Newton2Sim {...callbacks} />;
      case "newton-3":
        return <Newton3Sim {...callbacks} />;
      case "free-fall":
        return <FreeFallSim {...callbacks} />;
      case "pendulum":
        return <PendulumSim {...callbacks} />;
      case "projectile":
        return <ProjectileSim {...callbacks} />;
      case "ohm-law":
        return <OhmLawSim {...callbacks} />;
      case "periodic-table":
        return <PeriodicTableSim {...callbacks} />;
      case "ph-scale":
        return <PhScaleSim {...callbacks} />;
      case "equation-balancer":
        return <EquationBalancerSim {...callbacks} />;
      case "molecule-builder":
        return <MolecularBuilderSim />;
      case "chemistry-lab":
        return <VirtualChemistryLabSim />;
      case "chemistry-parametric":
        return <ParametricChemistrySim slug={entry.slug} />;
      case "quadratic-graph":
        return <QuadraticGraphSim {...callbacks} />;
      case "math-parametric":
        return <ParametricMathSim slug={entry.slug} {...callbacks} />;
      case "pythagoras":
        return <PythagorasSim {...callbacks} />;
      case "geometry-3d":
        return <Geometry3DSim />;
      case "biology-model":
        return <BiologyModelSim slug={entry.slug} />;
      case "astronomy-3d":
        return <AstronomyObservatorySim slug={entry.slug} />;
      case "physics-parametric":
      default:
        return <ParametricPhysicsSim slug={entry.slug} {...callbacks} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + 8 Learning Modes */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#243447] text-[#FFF8E7]">{entry.id}</span>
            <StatusBadge status={entry.status} />
            <span className="text-xs font-mono text-[#74513C]">Lớp {entry.grades.join(", ")}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {saveToast && (
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#426B57] text-[#FFF8E7]">
                {saveToast}
              </span>
            )}
            <AcademyButton
              variant="secondary"
              onClick={() =>
                handleSave({
                  parameters: latestParams,
                  results: latestResults,
                  csv: "",
                })
              }
            >
              <Save className="w-4 h-4" /> Lưu thí nghiệm
            </AcademyButton>
          </div>
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447]">{entry.titleVi}</h1>
        <p className="text-[#4A433B]">{entry.descriptionVi}</p>

        <div className="flex flex-wrap gap-1.5 pt-1" role="tablist" aria-label="8 chế độ học tập">
          {LEARNING_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              onClick={() => setMode(m.id)}
              title={m.descVi}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                mode === m.id
                  ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]"
                  : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/40 hover:bg-[#F4E4C1]"
              }`}
            >
              {m.labelVi}
            </button>
          ))}
        </div>
      </div>

      {/* Mode-specific Prompt / Prediction / Challenge Banner */}
      {mode === "guided" && (
        <div className="space-y-3">
          <CharacterDialogue
            character={entry.guideCharacter}
            state="Explaining"
            message={`Chào mừng em đến với thí nghiệm "${entry.shortTitleVi}"! Hãy thử thay đổi từng thanh trượt và quan sát công thức cùng đồ thị biến đổi đồng thời nhé.`}
          />
          <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 p-4 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl bg-[#F4E4C1]/45 p-2.5">
              <div className="font-bold text-[#243447]">Bước 1 · Quan sát</div>
              <p className="text-[#4A433B] mt-0.5">Nhận diện các đại lượng đầu vào &amp; giá trị ban đầu trong khung mô phỏng bên dưới.</p>
            </div>
            <div className="rounded-xl bg-[#F4E4C1]/45 p-2.5">
              <div className="font-bold text-[#243447]">Bước 2 · Dự đoán</div>
              <p className="text-[#4A433B] mt-0.5">Thử đoán xem kết quả đầu ra sẽ tăng hay giảm khi tăng gấp đôi một biến số.</p>
            </div>
            <div className="rounded-xl bg-[#F4E4C1]/45 p-2.5">
              <div className="font-bold text-[#243447]">Bước 3 · Thay 1 biến</div>
              <p className="text-[#4A433B] mt-0.5">Chỉ kéo 1 thanh trượt tại một thời điểm để thấy rõ quan hệ nhân – quả trực tiếp.</p>
            </div>
            <div className="rounded-xl bg-[#F4E4C1]/45 p-2.5">
              <div className="font-bold text-[#243447]">Bước 4 · Kết luận</div>
              <p className="text-[#4A433B] mt-0.5">Đối chiếu số liệu đo được với công thức chuẩn ở Phiếu Tóm Tắt và lưu Sổ tay.</p>
            </div>
          </div>
        </div>
      )}

      {mode === "sandbox" && (
        <div className="rounded-2xl bg-[#F4E4C1]/55 border border-[#C99A43]/60 p-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[#243447]">
          <div>
            <strong className="font-serif">Chế độ Tự do (Sandbox):</strong> Toàn bộ thanh trượt và điều kiện biên đã mở khóa. Hãy tự đặt giả thuyết, thử các giá trị cực đại/cực tiểu và nhấn <strong>Lưu thí nghiệm</strong> để ghi lại kết quả!
          </div>
          <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-[#FFFDF7] border border-[#C99A43]/50">
            {Object.keys(latestParams).length} tham số đang theo dõi
          </span>
        </div>
      )}

      {mode === "prediction" && (
        entry.predictionQuestion ? (
          <ParchmentPanel title="Chế độ Dự đoán (Predict before Experiment)" subtitle="Hãy chọn dự đoán của em trước khi chạy mô phỏng để kiểm chứng!">
            <p className="font-semibold text-[#243447] mb-3">{entry.predictionQuestion.promptVi}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {entry.predictionQuestion.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setPredictionPick(idx);
                    setPredictionSubmitted(true);
                    if (idx === entry.predictionQuestion!.correctIndex) {
                      awardXp(`predict:${entry.slug}`, 10, "Dự đoán chính xác (+10 XP đã lưu vào hồ sơ)!");
                    }
                  }}
                  className={`p-3 rounded-xl border text-left text-sm font-medium cursor-pointer ${
                    predictionSubmitted && idx === entry.predictionQuestion!.correctIndex
                      ? "bg-[#426B57]/20 border-[#426B57] text-[#243447]"
                      : predictionPick === idx
                      ? "bg-[#8C3B47]/15 border-[#8C3B47]"
                      : "bg-[#FFFDF7] border-[#C99A43]/50 hover:bg-[#FFF8E7]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {predictionSubmitted && (
              <p className="mt-3 text-sm font-medium text-[#243447] bg-[#FFFDF7] rounded-xl p-3 border border-[#C99A43]/50">
                {predictionPick === entry.predictionQuestion.correctIndex ? "✓ Dự đoán chính xác (+10 XP)! " : "Hãy chạy thí nghiệm bên dưới để kiểm chứng: "}
                {entry.predictionQuestion.explanationVi}
              </p>
            )}
          </ParchmentPanel>
        ) : (
          <ParchmentPanel title="Chế độ Dự đoán (Predict before Experiment)" subtitle="Tự viết ra dự đoán trước khi thay đổi thanh trượt!">
            <p className="text-sm text-[#243447]">
              Trước khi điều chỉnh mô phỏng <strong>{entry.shortTitleVi}</strong>, hãy tự đặt câu hỏi: <em>Nếu tăng đại lượng đầu vào đầu tiên lên gấp đôi trong khi giữ nguyên các yếu tố khác, kết quả đo được sẽ tăng, giảm hay không đổi?</em> Sau đó chạy mô phỏng bên dưới để tự kiểm chứng!
            </p>
          </ParchmentPanel>
        )
      )}

      {mode === "challenge" && (
        entry.challenge ? (
          <div
            className={`rounded-2xl border-2 p-4 flex flex-wrap items-center justify-between gap-3 ${
              challengePassed ? "bg-[#426B57]/15 border-[#426B57]" : "bg-[#F6CD91]/30 border-[#C99A43]"
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-serif font-bold text-[#243447]">
                <Trophy className="w-5 h-5 text-[#C99A43]" />
                Thử thách thực nghiệm (+{entry.challenge.xpReward} XP)
              </div>
              <p className="text-sm text-[#282622]">{entry.challenge.promptVi}</p>
              <p className="text-xs text-[#74513C]">Gợi ý: {entry.challenge.hintVi}</p>
            </div>
            {challengePassed ? (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#426B57] text-[#FFF8E7] px-4 py-2 text-sm font-bold">
                <CheckCircle2 className="w-4 h-4" /> Đã hoàn thành mục tiêu!
              </span>
            ) : (
              <span className="font-mono text-xs bg-[#FFFDF7] px-3 py-1.5 rounded-lg border border-[#C99A43]">
                Mục tiêu: {entry.challenge.targetDescriptionVi}
              </span>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#C99A43] bg-[#F6CD91]/25 p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <div>
              <strong className="font-serif text-[#243447]">Nhiệm vụ Thực nghiệm (+15 XP):</strong> Thực hiện tối thiểu 1 lần thay đổi thông số trong <strong>{entry.shortTitleVi}</strong> và lưu lại báo cáo kết quả vào Kho thí nghiệm!
            </div>
            <AcademyButton variant="gold" onClick={() => handleSave({ parameters: latestParams, results: latestResults, csv: "" })}>
              <Trophy className="w-4 h-4" /> Nộp kết quả thí nghiệm
            </AcademyButton>
          </div>
        )
      )}

      {mode === "comparison" && (
        <ParchmentPanel
          title="Chế độ So sánh Hai Kịch bản (A vs B)"
          subtitle="Chụp cấu hình A, sau đó thay đổi thông số trong mô phỏng và chụp cấu hình B để đối chiếu định lượng!"
        >
          <div className="flex flex-wrap gap-2 mb-3">
            <AcademyButton variant="primary" onClick={() => setSnapshotA({ params: { ...latestParams }, results: { ...latestResults } })}>
              Chụp Kịch bản A
            </AcademyButton>
            <AcademyButton variant="burgundy" onClick={() => setSnapshotB({ params: { ...latestParams }, results: { ...latestResults } })}>
              Chụp Kịch bản B
            </AcademyButton>
            {(snapshotA || snapshotB) && (
              <AcademyButton variant="ghost" onClick={() => { setSnapshotA(null); setSnapshotB(null); }}>
                Xóa so sánh
              </AcademyButton>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div className="rounded-xl bg-[#FFFDF7] border border-[#426B57]/50 p-3 space-y-1">
              <div className="font-bold text-[#426B57]">Kịch bản A</div>
              {snapshotA ? (
                Object.entries({ ...snapshotA.params, ...snapshotA.results }).slice(0, 6).map(([k, v]) => (
                  <div key={k} className="flex justify-between"><span>{k}:</span><strong>{String(v)}</strong></div>
                ))
              ) : (
                <div className="text-[#74513C] font-sans">Chưa chụp — nhấn &ldquo;Chụp Kịch bản A&rdquo;.</div>
              )}
            </div>
            <div className="rounded-xl bg-[#FFFDF7] border border-[#8C3B47]/50 p-3 space-y-1">
              <div className="font-bold text-[#8C3B47]">Kịch bản B</div>
              {snapshotB ? (
                Object.entries({ ...snapshotB.params, ...snapshotB.results }).slice(0, 6).map(([k, v]) => (
                  <div key={k} className="flex justify-between"><span>{k}:</span><strong>{String(v)}</strong></div>
                ))
              ) : (
                <div className="text-[#74513C] font-sans">Thay đổi thanh trượt rồi nhấn &ldquo;Chụp Kịch bản B&rdquo;.</div>
              )}
            </div>
          </div>
          {snapshotA && snapshotB && (
            <div className="mt-4 overflow-x-auto rounded-xl border border-[#C99A43]/60 bg-[#FFFDF7]">
              <table className="w-full text-xs font-mono">
                <thead className="bg-[#243447] text-[#FFF8E7]">
                  <tr>
                    <th className="p-2 text-left">Đại lượng / Chỉ số</th>
                    <th className="p-2 text-right">Kịch bản A</th>
                    <th className="p-2 text-right">Kịch bản B</th>
                    <th className="p-2 text-right">Chênh lệch (Δ = B − A)</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys({ ...snapshotA.params, ...snapshotA.results }).slice(0, 8).map((k) => {
                    const aVal = snapshotA.params[k] ?? snapshotA.results[k];
                    const bVal = snapshotB.params[k] ?? snapshotB.results[k];
                    const isNum = typeof aVal === "number" && typeof bVal === "number";
                    const delta = isNum ? Number((bVal - aVal).toFixed(3)) : null;
                    const pct = isNum && aVal !== 0 ? Math.round(((bVal - aVal) / Math.abs(aVal)) * 100) : null;
                    return (
                      <tr key={k} className="border-t border-[#C99A43]/25">
                        <td className="p-2 font-bold text-[#243447]">{k}</td>
                        <td className="p-2 text-right">{String(aVal ?? "—")}</td>
                        <td className="p-2 text-right">{String(bVal ?? "—")}</td>
                        <td className={`p-2 text-right font-bold ${delta && delta > 0 ? "text-[#426B57]" : delta && delta < 0 ? "text-[#8C3B47]" : "text-[#74513C]"}`}>
                          {delta !== null ? `${delta > 0 ? "+" : ""}${delta}${pct !== null ? ` (${pct > 0 ? "+" : ""}${pct}%)` : ""}` : "Đổi trạng thái"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </ParchmentPanel>
      )}

      {mode === "story" && (
        <ParchmentPanel
          title={`Câu chuyện Lịch sử Khoa học — ${storyContext.era}`}
          subtitle={`Gắn liền với dấu ấn của ${storyContext.scientist}`}
        >
          <p className="text-sm text-[#282622] leading-relaxed mb-3">{storyContext.storyVi}</p>
          <div className="flex flex-wrap gap-2">
            <Link href={`/scientists/${storyContext.scientistSlug}`}>
              <AcademyButton variant="secondary">Tiểu sử {storyContext.scientist}</AcademyButton>
            </Link>
            <Link href="/explore/time-machine">
              <AcademyButton variant="gold">Mở Cỗ máy Thời gian Khoa học</AcademyButton>
            </Link>
          </div>
        </ParchmentPanel>
      )}

      {mode === "exam" && (
        <ParchmentPanel
          title="Chế độ Kiểm tra Thực nghiệm"
          subtitle="Xác nhận kết quả đo đạc thực tế từ mô phỏng và hoàn thành câu hỏi kiểm chứng."
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-[#282622]">
              Thông số đo hiện tại:{" "}
              <span className="font-mono font-bold text-[#243447]">
                {Object.entries(latestResults).slice(0, 3).map(([k, v]) => `${k}=${v}`).join(" · ") || "Hãy tương tác với mô phỏng bên dưới"}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="primary"
                onClick={() => {
                  setExamVerified(true);
                  awardXp(`exam-sim:${entry.slug}`, 20, "Đã ghi nhận hoàn thành bài thực hành kiểm tra (+20 XP)!");
                }}
              >
                <CheckCircle2 className="w-4 h-4" /> {examVerified ? "Đã xác nhận thực nghiệm" : "Nộp kết quả đo thực nghiệm"}
              </AcademyButton>
              <Link href="/practice">
                <AcademyButton variant="secondary">Làm trắc nghiệm môn này</AcademyButton>
              </Link>
            </div>
          </div>
        </ParchmentPanel>
      )}

      {mode === "teacher" && (
        <div className="rounded-xl bg-[#243447] text-[#FFF8E7] p-4 text-sm flex flex-wrap items-center justify-between gap-3">
          <span><strong>Chế độ Giáo viên:</strong> Dùng Phòng Trình chiếu để phóng lớn công thức và phát câu hỏi dự đoán ẩn danh đồng bộ cho cả lớp.</span>
          <Link href={`/presentation?sim=${encodeURIComponent(entry.slug)}`} className="px-3.5 py-2 rounded-xl bg-[#C99A43] text-[#243447] font-bold text-xs">
            Mở Phòng Trình chiếu cho bài này
          </Link>
        </div>
      )}

      {/* Main Live Simulation Engine */}
      <AcademyCard className="p-4 sm:p-6">{renderEngine()}</AcademyCard>

      {/* Study Support Deck: Key Formulas, Quick Note to Notebook & Instant Check */}
      <ParchmentPanel
        title="Phiếu Tóm Tắt Lý Thuyết, Ghi Chép Nhanh & Kiểm Tra Vận Dụng"
        subtitle="Tra cứu công thức liên quan, lưu kết quả thí nghiệm vào Sổ tay và tự kiểm tra ngay trên trang."
        action={
          <button
            type="button"
            onClick={() => setStudyOpen((o) => !o)}
            className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#FFFDF7] border border-[#C99A43]/60 text-[#243447] cursor-pointer"
          >
            {studyOpen ? "Thu gọn" : "Mở rộng"}
          </button>
        }
      >
        {studyOpen && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Linked Formulas & Lessons Cheat-Sheet */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#74513C]">
                  <BookOpen className="w-4 h-4" /> Công thức & Bài học cốt lõi liên quan
                </div>
                {linkedFormulas.map((f) => (
                  <div key={f.id} className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/50 p-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-serif font-bold text-sm text-[#243447]">{f.nameVi}</div>
                      <div className="mt-1"><MathFormula latex={f.latex} /></div>
                    </div>
                    <Link href={`/formulas/${f.slug}`} className="text-xs font-semibold text-[#426B57] underline">
                      Thử đổi biến →
                    </Link>
                  </div>
                ))}
                {linkedLessons.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {linkedLessons.map((ls) => (
                      <Link
                        key={ls.slug}
                        href={`/lessons/${ls.slug}`}
                        className="px-3 py-1.5 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/60 text-xs font-semibold text-[#243447] hover:bg-[#F4E4C1]"
                      >
                        Bài học: {ls.titleVi} →
                      </Link>
                    ))}
                  </div>
                )}
                {(Object.keys(latestParams).length > 0 || Object.keys(latestResults).length > 0) && (
                  <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/50 p-3 space-y-1.5">
                    <div className="text-[11px] font-bold text-[#243447]">Bảng Thông Số Đầu Vào &amp; Kết Quả Đang Đo Trực Tiếp:</div>
                    <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
                      {Object.entries(latestParams).slice(0, 4).map(([k, v]) => (
                        <div key={`p-${k}`} className="rounded bg-[#F4E4C1]/50 px-2 py-1 flex justify-between">
                          <span className="text-[#74513C]">{k}:</span>
                          <strong>{String(v)}</strong>
                        </div>
                      ))}
                      {Object.entries(latestResults).slice(0, 4).map(([k, v]) => (
                        <div key={`r-${k}`} className="rounded bg-[#426B57]/12 px-2 py-1 flex justify-between">
                          <span className="text-[#2E5240]">{k}:</span>
                          <strong className="text-[#426B57]">{String(v)}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Note-to-Notebook Composer */}
              <div className="lg:col-span-6 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#74513C]">
                    <BookmarkPlus className="w-4 h-4" /> Ghi nhanh kết luận thực nghiệm
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const paramStr = Object.entries(latestParams).slice(0, 4).map(([k, v]) => `${k} = ${v}`).join(", ");
                      const resStr = Object.entries(latestResults).slice(0, 3).map(([k, v]) => `${k} = ${v}`).join(", ");
                      setQuickNoteText(`Quan sát ${entry.shortTitleVi}: Với (${paramStr || "thông số mặc định"}) thu được (${resStr || "kết quả chuẩn"}). Nhận xét: `);
                    }}
                    className="text-[11px] font-semibold text-[#8C3B47] underline cursor-pointer"
                  >
                    Điền tự động thông số đang đo
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={quickNoteText}
                  onChange={(e) => setQuickNoteText(e.target.value)}
                  placeholder="Viết ngắn gọn nhận xét hoặc kết luận em vừa khám phá từ thí nghiệm..."
                  className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-3 text-sm"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <AcademyButton variant="primary" onClick={saveQuickNote}>
                    <BookmarkPlus className="w-4 h-4" /> {quickNoteSaved ? "✓ Đã lưu vào Sổ tay!" : "Lưu ghi chú nhanh"}
                  </AcademyButton>
                  <Link href="/notebook" className="text-xs font-semibold text-[#243447] underline">
                    Mở Sổ tay cá nhân →
                  </Link>
                </div>
              </div>
            </div>

            {/* Instant Practice Verification Questions */}
            {miniQuestions.length > 0 && (
              <div className="border-t border-[#C99A43]/35 pt-4 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#74513C]">
                  <HelpCircle className="w-4 h-4" /> Câu hỏi Vận dụng nhanh ngay tại thí nghiệm
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {miniQuestions.map((mq) => {
                    const fb = miniFeedback[mq.id];
                    return (
                      <div key={mq.id} className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/50 p-3.5 space-y-2">
                        <p className="text-xs sm:text-sm font-semibold text-[#243447]">{mq.promptVi}</p>
                        {mq.type === "numeric_input" ? (
                          <div className="flex gap-2 items-center">
                            <input
                              type="number"
                              step="any"
                              value={miniNumAns[mq.id] ?? ""}
                              onChange={(e) => setMiniNumAns((prev) => ({ ...prev, [mq.id]: e.target.value }))}
                              placeholder="Đáp số..."
                              className="flex-1 rounded-lg border border-[#C99A43] bg-[#FFF8E7] px-2.5 py-1.5 font-mono text-xs"
                            />
                            {mq.numericUnit && <span className="font-mono text-xs text-[#74513C]">{mq.numericUnit}</span>}
                            <AcademyButton variant="secondary" onClick={() => checkMiniQuestion(mq)}>Kiểm tra</AcademyButton>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            {mq.options?.map((opt, oi) => (
                              <button
                                key={oi}
                                type="button"
                                onClick={() => setMiniChoiceAns((prev) => ({ ...prev, [mq.id]: oi }))}
                                className={`w-full text-left px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer ${
                                  miniChoiceAns[mq.id] === oi ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/40"
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                            <AcademyButton variant="secondary" onClick={() => checkMiniQuestion(mq)}>Kiểm tra</AcademyButton>
                          </div>
                        )}
                        {fb && (
                          <div className={`rounded-lg p-2 text-xs flex items-start gap-1.5 ${fb.ok ? "bg-[#426B57]/15 text-[#2E5240]" : "bg-[#8C3B47]/15 text-[#8C3B47]"}`}>
                            {fb.ok ? <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" /> : <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />}
                            <span>{fb.msg}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </ParchmentPanel>

      {/* Real YouTube Lab Videos, Offline MP4s, Scientific Photos & CSV Downloads */}
      <ContextMediaShowcase
        simSlug={entry.slug}
        subject={entry.subject}
        liveTitle={entry.shortTitleVi}
        liveParams={latestParams}
        liveResults={latestResults}
      />

      {/* Inline Context-Aware Lumi AI Helper */}
      <ParchmentPanel
        title="Hỏi Trợ lý Lumi AI về thí nghiệm đang chạy"
        subtitle="Lumi đọc trực tiếp các thông số hiện tại và dùng bộ tính xác định để giải thích."
      >
        <div className="flex flex-wrap gap-1.5 mb-3">
          {[
            `Tại sao khi thay đổi biến đầu vào trong ${entry.shortTitleVi} thì kết quả lại biến đổi?`,
            `Nêu 2 ứng dụng thực tế và 1 sai lầm hay gặp của ${entry.shortTitleVi}?`,
            "Phân tích ý nghĩa các thông số em đang đo ở thí nghiệm này giúp em!",
          ].map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setLumiInput(prompt)}
              className="px-2.5 py-1 rounded-xl bg-[#C9B6E4]/25 border border-[#C9B6E4] text-xs font-medium text-[#243447] hover:bg-[#C9B6E4]/45 cursor-pointer"
            >
              ✦ {prompt}
            </button>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={lumiInput}
            onChange={(e) => setLumiInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && askLumi()}
            placeholder="Ví dụ: Tại sao em tăng khối lượng mà chiếc xe lại chạy chậm hơn?"
            className="flex-1 rounded-xl border border-[#C99A43]/60 bg-[#FFFDF7] px-4 py-2.5 text-sm"
          />
          <AcademyButton variant="primary" onClick={askLumi} disabled={lumiLoading}>
            <Send className="w-4 h-4" /> {lumiLoading ? "Đang phân tích..." : "Hỏi Lumi"}
          </AcademyButton>
        </div>
        {lumiReply && (
          <div className="mt-4 rounded-2xl bg-[#FFFDF7] border border-[#C9B6E4] p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5B4582]">
              <MessageCircle className="w-4 h-4" /> Lumi AI (Ngữ cảnh trực tiếp)
            </div>
            <p className="text-sm whitespace-pre-line text-[#282622] leading-relaxed">{lumiReply.content}</p>
            {lumiReply.verifiedCalculations && lumiReply.verifiedCalculations.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {lumiReply.verifiedCalculations.map((c, idx) => (
                  <span key={idx} className="text-xs font-mono bg-[#F4E4C1]/70 px-2.5 py-1 rounded-lg text-[#243447]">
                    {c.label}: <strong>{c.value}</strong>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </ParchmentPanel>
    </div>
  );
}

"use client";
import React, { useState } from "react";
import type { LearningMode, SimulationCatalogEntry, TutorMessage } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard, CharacterDialogue, ParchmentPanel, StatusBadge } from "@aetheria/ui";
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
import { CheckCircle2, MessageCircle, Save, Send, Trophy } from "lucide-react";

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

  const challengePassed = (() => {
    if (!entry.challenge) return false;
    const val = Number(latestResults[entry.challenge.targetMetric]);
    if (!Number.isFinite(val)) return false;
    return Math.abs(val - entry.challenge.targetValue) <= entry.challenge.tolerance;
  })();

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
        <CharacterDialogue
          character={entry.guideCharacter}
          state="Explaining"
          message={`Chào mừng em đến với thí nghiệm "${entry.shortTitleVi}"! Hãy thử thay đổi từng thanh trượt và quan sát công thức cùng đồ thị biến đổi đồng thời nhé.`}
        />
      )}

      {mode === "prediction" && entry.predictionQuestion && (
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
      )}

      {mode === "challenge" && entry.challenge && (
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
      )}

      {mode === "teacher" && (
        <div className="rounded-xl bg-[#243447] text-[#FFF8E7] p-4 text-sm flex flex-wrap items-center justify-between gap-3">
          <span><strong>Chế độ Giáo viên:</strong> Dùng nút Toàn màn hình hoặc mở trang Trình chiếu để phóng lớn công thức và mở bình chọn dự đoán cho cả lớp.</span>
          <a href="/presentation" className="px-3.5 py-2 rounded-xl bg-[#C99A43] text-[#243447] font-bold text-xs">
            Mở Phòng Trình chiếu
          </a>
        </div>
      )}

      {/* Main Live Simulation Engine */}
      <AcademyCard className="p-4 sm:p-6">{renderEngine()}</AcademyCard>

      {/* Inline Context-Aware Lumi AI Helper */}
      <ParchmentPanel
        title="Hỏi Trợ lý Lumi AI về thí nghiệm đang chạy"
        subtitle="Lumi đọc trực tiếp các thông số hiện tại và dùng bộ tính xác định để giải thích."
      >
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

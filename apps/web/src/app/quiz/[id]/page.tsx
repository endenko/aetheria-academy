"use client";
import React, { use, useState } from "react";
import Link from "next/link";
import {
  getQuizById,
  MISCONCEPTION_EXPLANATIONS,
  type QuizGradeReport,
  type SubmittedAnswer,
} from "@aetheria/assessment-engine";
import { AcademyButton, AcademyCard, MathFormula, ParchmentPanel } from "@aetheria/ui";
import { CheckCircle2, XCircle } from "lucide-react";

const DIFF_LABELS: Record<string, string> = {
  nhan_biet: "Nhận biết",
  thong_hieu: "Thông hiểu",
  van_dung: "Vận dụng",
  van_dung_cao: "Vận dụng cao",
};

export default function QuizDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const quiz = getQuizById(id);
  const [answers, setAnswers] = useState<Record<string, SubmittedAnswer>>({});
  const [rawNumInputs, setRawNumInputs] = useState<Record<string, string>>({});
  const [report, setReport] = useState<QuizGradeReport | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!quiz) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14 text-center space-y-4">
        <h1 className="font-serif text-2xl font-bold text-[#243447]">Không tìm thấy bài kiểm tra</h1>
        <Link href="/practice"><AcademyButton variant="primary">Quay lại Phòng Khảo Thí</AcademyButton></Link>
      </div>
    );
  }

  const updateAns = (qid: string, partial: Partial<SubmittedAnswer>) => {
    setAnswers((prev) => ({
      ...prev,
      [qid]: { ...(prev[qid] ?? { questionId: qid }), ...partial },
    }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    const list = quiz.questions.map((q) => {
      const existing = answers[q.id];
      if (existing) return existing;
      if (q.type === "drag_drop" && q.dragItems) {
        return { questionId: q.id, orderedItems: q.dragItems };
      }
      return { questionId: q.id };
    });
    const res = await fetch("/api/quizzes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quizId: quiz.id, answers: list }),
    });
    const json = await res.json();
    setSubmitting(false);
    if (json?.report) setReport(json.report);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <Link href="/practice" className="text-sm font-semibold text-[#426B57] underline">← Quay lại Phòng Khảo Thí</Link>
        <h1 className="font-serif text-3xl font-bold text-[#243447] mt-2">{quiz.titleVi}</h1>
        <p className="text-sm text-[#5A4636]">Lớp {quiz.grade} · {quiz.questions.length} câu hỏi · Thời gian gợi ý {quiz.timeLimitMinutes} phút</p>
      </div>

      <div className="space-y-5">
        {quiz.questions.map((q, idx) => {
          const cur = answers[q.id] ?? { questionId: q.id };
          const graded = report?.results.find((r) => r.questionId === q.id);

          return (
            <AcademyCard key={q.id} className="p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="px-2.5 py-0.5 rounded bg-[#243447] text-[#FFF8E7]">Câu {idx + 1} · {DIFF_LABELS[q.difficulty]}</span>
                <span className="text-[#74513C]">Dạng: {q.type} · +{q.xpValue} XP</span>
              </div>
              <p className="font-semibold text-[#243447] text-base">{q.promptVi}</p>
              {q.formulaLatex && <MathFormula latex={q.formulaLatex} displayMode />}

              {/* Single choice types */}
              {q.options && q.type !== "multiple_select" && (
                <div className="space-y-2">
                  {q.options.map((opt, oi) => (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => updateAns(q.id, { selectedIndex: oi })}
                      className={`w-full text-left p-3 rounded-xl border text-sm cursor-pointer ${
                        cur.selectedIndex === oi ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {/* Multiple select */}
              {q.options && q.type === "multiple_select" && (
                <div className="space-y-2">
                  {q.options.map((opt, oi) => {
                    const selected = cur.selectedIndices?.includes(oi) ?? false;
                    return (
                      <label key={oi} className="flex items-center gap-2.5 p-3 rounded-xl border border-[#C99A43]/45 bg-[#FFF8E7] cursor-pointer text-sm">
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => {
                            const list = new Set(cur.selectedIndices ?? []);
                            if (list.has(oi)) list.delete(oi);
                            else list.add(oi);
                            updateAns(q.id, { selectedIndices: Array.from(list) });
                          }}
                        />
                        {opt}
                      </label>
                    );
                  })}
                </div>
              )}

              {/* True / False */}
              {q.type === "true_false" && (
                <div className="flex gap-3">
                  {[true, false].map((val) => (
                    <button
                      key={String(val)}
                      type="button"
                      onClick={() => updateAns(q.id, { booleanAnswer: val })}
                      className={`flex-1 p-3 rounded-xl border font-semibold cursor-pointer ${
                        cur.booleanAnswer === val ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
                      }`}
                    >
                      {val ? "Đúng" : "Sai"}
                    </button>
                  ))}
                </div>
              )}

              {/* Numeric / Simulation / Step-by-step */}
              {(q.type === "numeric_input" || q.type === "simulation_based" || q.type === "step_by_step" || q.type === "experiment_challenge") && (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="any"
                    value={rawNumInputs[q.id] ?? (cur.numericAnswer !== undefined ? String(cur.numericAnswer) : "")}
                    onChange={(e) => {
                      const txt = e.target.value;
                      setRawNumInputs((prev) => ({ ...prev, [q.id]: txt }));
                      const trimmed = txt.trim();
                      const parsed = Number(trimmed.replace(",", "."));
                      updateAns(q.id, {
                        numericAnswer: trimmed !== "" && Number.isFinite(parsed) ? parsed : undefined,
                      });
                    }}
                    placeholder="Nhập giá trị số..."
                    className="w-48 rounded-xl border border-[#C99A43] bg-[#FFF8E7] px-3.5 py-2.5 font-mono text-base"
                  />
                  {q.numericUnit && <span className="font-mono text-sm text-[#74513C]">{q.numericUnit}</span>}
                  {q.simulationSlug && (
                    <Link href={`/simulations/${q.simulationSlug}`} target="_blank" className="text-xs underline text-[#426B57] font-semibold">
                      Mở mô phỏng để thử nghiệm ↗
                    </Link>
                  )}
                </div>
              )}

              {/* Short explanation */}
              {q.type === "short_explanation" && (
                <textarea
                  rows={3}
                  value={cur.textAnswer ?? ""}
                  onChange={(e) => updateAns(q.id, { textAnswer: e.target.value })}
                  placeholder="Viết giải thích khoa học ngắn gọn của em..."
                  className="w-full rounded-xl border border-[#C99A43] bg-[#FFF8E7] p-3 text-sm"
                />
              )}

              {/* Matching */}
              {q.type === "matching" && q.matchingPairs && (
                <div className="space-y-2">
                  {q.matchingPairs.map((pair) => (
                    <div key={pair.left} className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center bg-[#FFF8E7] p-2.5 rounded-xl border border-[#C99A43]/35">
                      <span className="font-semibold text-sm text-[#243447]">{pair.left}</span>
                      <select
                        value={cur.matchedPairs?.[pair.left] ?? ""}
                        onChange={(e) =>
                          updateAns(q.id, {
                            matchedPairs: { ...(cur.matchedPairs ?? {}), [pair.left]: e.target.value },
                          })
                        }
                        className="rounded-lg border border-[#C99A43] bg-[#FFFDF7] p-2 text-sm"
                      >
                        <option value="">-- Chọn mô tả khớp --</option>
                        {q.matchingPairs!.map((p2) => (
                          <option key={p2.right} value={p2.right}>{p2.right}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              )}

              {/* Drag & Order */}
              {q.type === "drag_drop" && q.dragItems && (
                <div className="space-y-1.5">
                  {(cur.orderedItems ?? q.dragItems).map((item, oi, arr) => (
                    <div key={item} className="flex items-center justify-between gap-2 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 px-3 py-2 text-sm">
                      <span>{oi + 1}. {item}</span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          disabled={oi === 0}
                          onClick={() => {
                            const next = [...arr];
                            [next[oi - 1], next[oi]] = [next[oi], next[oi - 1]];
                            updateAns(q.id, { orderedItems: next });
                          }}
                          className="px-2 py-1 rounded bg-[#F4E4C1] text-xs font-bold cursor-pointer disabled:opacity-40"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          disabled={oi === arr.length - 1}
                          onClick={() => {
                            const next = [...arr];
                            [next[oi + 1], next[oi]] = [next[oi], next[oi + 1]];
                            updateAns(q.id, { orderedItems: next });
                          }}
                          className="px-2 py-1 rounded bg-[#F4E4C1] text-xs font-bold cursor-pointer disabled:opacity-40"
                        >
                          ↓
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {graded && (
                <div className={`rounded-xl p-3 text-sm flex items-start gap-2 ${graded.correct ? "bg-[#426B57]/15 text-[#2E5240]" : "bg-[#8C3B47]/15 text-[#8C3B47]"}`}>
                  {graded.correct ? <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 shrink-0 mt-0.5" />}
                  <span>{graded.feedbackVi}</span>
                </div>
              )}
            </AcademyCard>
          );
        })}
      </div>

      <AcademyButton variant="primary" size="lg" className="w-full" onClick={handleSubmit} disabled={submitting}>
        {submitting ? "Đang chấm bài..." : "Nộp bài & Chấm điểm tự động"}
      </AcademyButton>

      {report && (
        <ParchmentPanel title={`Kết quả: ${report.correctCount}/${report.totalQuestions} câu đúng (${report.scorePercent}%)`}>
          <div className="space-y-3 text-sm">
            <div className="font-mono font-bold text-[#426B57]">
              Điểm thưởng nhận được: +{report.totalXpEarned} XP · Mức độ đề xuất tiếp theo: {DIFF_LABELS[report.recommendedNextDifficulty]}
            </div>
            {report.detectedMisconceptions.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="font-serif font-bold text-[#8C3B47]">Lumi phát hiện một số điểm cần củng cố:</div>
                {report.detectedMisconceptions.map((tag) => {
                  const info = MISCONCEPTION_EXPLANATIONS[tag];
                  if (!info) return null;
                  return (
                    <div key={tag} className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/60 p-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-bold text-[#243447]">{info.titleVi}</div>
                        <div className="text-xs text-[#5A4636]">{info.remedyVi}</div>
                      </div>
                      <Link href={`/simulations/${info.simulationSlug}`}><AcademyButton variant="secondary">Thí nghiệm lại</AcademyButton></Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </ParchmentPanel>
      )}
    </div>
  );
}

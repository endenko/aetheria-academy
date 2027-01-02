"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FORMULA_LIBRARY } from "@aetheria/formula-engine";
import { filterPracticeQuestions, gradeQuestion } from "@aetheria/assessment-engine";
import { SUBJECT_THEMES } from "@aetheria/design-system";
import type { QuizQuestion, SubjectId } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard, MathFormula, ParchmentPanel } from "@aetheria/ui";
import { AlertTriangle, CheckCircle2, Clock, Layers, RotateCw, Shuffle, Timer, XCircle } from "lucide-react";

type ExamTrack = "all" | "thcs" | "thpt";

export function ExamPrepStudio() {
  const [track, setTrack] = useState<ExamTrack>("all");
  const [subject, setSubject] = useState<SubjectId | "all">("all");
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>({});

  // Timed Mini-Mock Sprint State
  const [sprintSeed, setSprintSeed] = useState(0);
  const [sprintRunning, setSprintRunning] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [sprintSubmitted, setSprintSubmitted] = useState(false);
  const [numAns, setNumAns] = useState<Record<string, string>>({});
  const [choiceAns, setChoiceAns] = useState<Record<string, number>>({});
  const [sprintReport, setSprintReport] = useState<Array<{ id: string; ok: boolean; msg: string }>>([]);

  // Flashcards deck filtered by track & subject
  const deck = useMemo(() => {
    return FORMULA_LIBRARY.filter((f) => {
      if (subject !== "all" && f.subject !== subject) return false;
      if (track === "thcs" && !f.grades.some((g) => g <= 9)) return false;
      if (track === "thpt" && !f.grades.some((g) => g >= 10)) return false;
      return true;
    }).slice(0, 36);
  }, [track, subject]);

  const safeIdx = deck.length > 0 ? cardIdx % deck.length : 0;
  const activeCard = deck[safeIdx];
  const masteredCount = deck.filter((c) => masteredIds[c.id]).length;

  // Deterministic 5-question sprint sampled cleanly across chosen track/subject
  const sprintQuestions: QuizQuestion[] = useMemo(() => {
    const { items } = filterPracticeQuestions({
      subject,
      limit: 120,
      offset: 0,
    });
    const byTrack = items.filter((q) => {
      if (track === "thcs") return q.grade <= 9;
      if (track === "thpt") return q.grade >= 10;
      return true;
    });
    const pool = byTrack.length >= 5 ? byTrack : items;
    if (pool.length === 0) return [];
    const picks: QuizQuestion[] = [];
    const seen = new Set<string>();
    const stride = Math.max(1, Math.floor(pool.length / 5));
    for (let i = 0; i < pool.length && picks.length < 5; i++) {
      const candidate = pool[(sprintSeed * 7 + i * stride) % pool.length];
      if (!seen.has(candidate.id)) {
        seen.add(candidate.id);
        picks.push(candidate);
      }
    }
    return picks;
  }, [track, subject, sprintSeed]);

  useEffect(() => {
    if (!sprintRunning || sprintSubmitted) return;
    const timer = setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [sprintRunning, sprintSubmitted]);

  const startNewSprint = () => {
    setSprintSeed((s) => s + 1);
    setNumAns({});
    setChoiceAns({});
    setSprintReport([]);
    setSprintSubmitted(false);
    setElapsedSec(0);
    setSprintRunning(true);
  };

  const submitSprint = () => {
    const results = sprintQuestions.map((q) => {
      if (q.type === "numeric_input") {
        const parsed = Number((numAns[q.id] ?? "").replace(",", "."));
        if (!numAns[q.id]?.trim() || !Number.isFinite(parsed)) {
          return { id: q.id, ok: false, msg: "Chưa nhập đáp số." };
        }
        const r = gradeQuestion(q, { questionId: q.id, numericAnswer: parsed });
        return { id: q.id, ok: r.correct, msg: r.feedbackVi };
      }
      if (choiceAns[q.id] === undefined) {
        return { id: q.id, ok: false, msg: "Chưa chọn đáp án." };
      }
      const r = gradeQuestion(q, { questionId: q.id, selectedIndex: choiceAns[q.id] });
      return { id: q.id, ok: r.correct, msg: r.feedbackVi };
    });
    setSprintReport(results);
    setSprintSubmitted(true);
    setSprintRunning(false);
    const correctTotal = results.filter((r) => r.ok).length;
    if (correctTotal > 0) {
      fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ awardActivityKey: `exam-sprint:${track}:${sprintSeed}`, xpAmount: correctTotal * 10 }),
      }).catch(() => {});
    }
  };

  const formatTimer = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

  return (
    <div className="space-y-8">
      {/* Unified Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/60 p-4">
        <div className="flex flex-wrap gap-1.5">
          {([
            ["all", "Tất cả khối lớp (6–12)"],
            ["thcs", "Ôn thi vào Lớp 10 (THCS)"],
            ["thpt", "Luyện thi Tốt nghiệp THPT (10–12)"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => { setTrack(id); setCardIdx(0); setFlipped(false); }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
                track === id ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <select
          aria-label="Lọc bộ ôn tập theo môn"
          value={subject}
          onChange={(e) => { setSubject(e.target.value as SubjectId | "all"); setCardIdx(0); setFlipped(false); }}
          className="rounded-xl border border-[#C99A43] bg-[#FFF8E7] px-3 py-2 text-sm text-[#243447]"
        >
          <option value="all">Tất cả môn học</option>
          <option value="physics">Vật lý</option>
          <option value="chemistry">Hóa học</option>
          <option value="mathematics">Toán học</option>
          <option value="biology">Sinh học</option>
          <option value="astronomy">Thiên văn học</option>
        </select>
      </div>

      {/* Section 1: Active Recall Flashcards */}
      <ParchmentPanel
        title={`Thẻ Ghi Nhớ Công Thức Chủ Động (Active Recall · ${deck.length} thẻ)`}
        subtitle={`Đã thuộc: ${masteredCount} / ${deck.length} công thức trong bộ lọc hiện tại`}
        action={
          <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-[#426B57] text-[#FFF8E7]">
            Thẻ {safeIdx + 1} / {Math.max(1, deck.length)}
          </span>
        }
      >
        {activeCard ? (
          <div className="space-y-4">
            <div className="h-2 rounded-full bg-[#FFFDF7] border border-[#C99A43]/40 overflow-hidden">
              <div
                className="h-full bg-[#426B57] transition-all duration-300"
                style={{ width: `${Math.round((masteredCount / Math.max(1, deck.length)) * 100)}%` }}
              />
            </div>

            <AcademyCard className="p-6 bg-[#FFFDF7] border-2 border-[#C99A43] min-h-[250px] flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-xs font-mono font-bold px-2.5 py-1 rounded-full text-[#243447]"
                  style={{ backgroundColor: SUBJECT_THEMES[activeCard.subject]?.accentHex ?? "#F4E4C1" }}
                >
                  {SUBJECT_THEMES[activeCard.subject]?.nameVi} · Lớp {activeCard.grades.join(", ")}
                </span>
                {masteredIds[activeCard.id] && (
                  <span className="text-xs font-mono font-bold text-[#426B57]">✓ Đã ghi nhớ</span>
                )}
              </div>

              {!flipped ? (
                <div className="text-center py-4 space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#74513C]">
                    <Layers className="w-4 h-4" /> MẶT TRƯỚC — TỰ NHỚ LẠI TRƯỚC KHI LẬT
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447]">{activeCard.nameVi}</h3>
                  <p className="text-sm text-[#5A4636] max-w-xl mx-auto">
                    Chủ đề: <strong>{activeCard.topicVi}</strong>. Em hãy thử nhẩm lại biểu thức toán học, đơn vị SI của các đại lượng rồi lật thẻ để tự kiểm tra!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-[#FFF8E7] border border-[#C99A43]/60 p-4 text-center">
                    <MathFormula latex={activeCard.latex} displayMode className="text-xl sm:text-2xl" />
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {activeCard.variables.map((v) => (
                      <span key={v.symbol} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#F4E4C1]/65 text-[#243447]">
                        <strong>{v.symbol}</strong>: {v.nameVi} ({v.unit || "—"})
                      </span>
                    ))}
                  </div>
                  {activeCard.commonMisconceptionsVi[0] && (
                    <div className="rounded-xl bg-[#8C3B47]/10 border border-[#8C3B47]/35 p-3 text-xs text-[#8C3B47] flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span><strong>Lưu ý hay sai khi thi:</strong> {activeCard.commonMisconceptionsVi[0]}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#C99A43]/30">
                <div className="flex gap-2">
                  <AcademyButton variant="secondary" onClick={() => { setCardIdx((i) => (i - 1 + deck.length) % deck.length); setFlipped(false); }}>
                    ← Thẻ trước
                  </AcademyButton>
                  <AcademyButton variant="gold" onClick={() => setFlipped((f) => !f)}>
                    <RotateCw className="w-4 h-4" /> {flipped ? "Úp thẻ lại" : "Lật thẻ xem công thức"}
                  </AcademyButton>
                  <AcademyButton variant="secondary" onClick={() => { setCardIdx((i) => (i + 1) % deck.length); setFlipped(false); }}>
                    Thẻ kế →
                  </AcademyButton>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMasteredIds((prev) => ({ ...prev, [activeCard.id]: true }));
                      setCardIdx((i) => (i + 1) % deck.length);
                      setFlipped(false);
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#426B57] text-[#FFF8E7] hover:bg-[#355746] cursor-pointer"
                  >
                    ✓ Đã thuộc
                  </button>
                  <Link href={`/formulas/${activeCard.slug}`} className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#C99A43] text-[#243447] hover:bg-[#F4E4C1]">
                    Thử tính số →
                  </Link>
                </div>
              </div>
            </AcademyCard>
          </div>
        ) : (
          <p className="text-sm text-[#5A4636]">Không có thẻ công thức nào khớp bộ lọc hiện tại.</p>
        )}
      </ParchmentPanel>

      {/* Section 2: Timed 5-Question Exam Sprint */}
      <ParchmentPanel
        title="Đề Thi Thử Tốc Độ (5 Câu Chuẩn Xác · Có Đồng Hồ Bấm Giờ)"
        subtitle="Sinh đề luyện ngẫu nhiên từ ngân hàng 1.050+ câu hỏi tính toán và khái niệm trọng tâm."
        action={
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold px-3 py-1.5 rounded-xl bg-[#243447] text-[#F6CD91]">
              <Clock className="w-3.5 h-3.5" /> {formatTimer(elapsedSec)}
            </span>
            <AcademyButton variant="gold" onClick={startNewSprint}>
              <Shuffle className="w-4 h-4" /> Đề mới (Bấm giờ)
            </AcademyButton>
          </div>
        }
      >
        <div className="space-y-4">
          {sprintQuestions.map((q, idx) => {
            const rep = sprintReport.find((r) => r.id === q.id);
            return (
              <AcademyCard key={q.id} className="p-4 bg-[#FFFDF7] space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-[#74513C]">
                  <span>Câu {idx + 1}/5 · Lớp {q.grade}</span>
                  <span>+{q.xpValue} XP</span>
                </div>
                <p className="text-sm font-semibold text-[#243447]">{q.promptVi}</p>
                {q.type === "numeric_input" ? (
                  <div className="flex items-center gap-2 max-w-sm">
                    <input
                      type="number"
                      step="any"
                      disabled={sprintSubmitted}
                      value={numAns[q.id] ?? ""}
                      onChange={(e) => {
                        if (!sprintRunning && !sprintSubmitted) setSprintRunning(true);
                        setNumAns((prev) => ({ ...prev, [q.id]: e.target.value }));
                      }}
                      placeholder="Nhập đáp số..."
                      className="flex-1 rounded-xl border border-[#C99A43] bg-[#FFF8E7] px-3 py-2 font-mono text-sm"
                    />
                    {q.numericUnit && <span className="font-mono text-xs text-[#74513C]">{q.numericUnit}</span>}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {q.options?.map((opt, oi) => (
                      <button
                        key={oi}
                        type="button"
                        disabled={sprintSubmitted}
                        onClick={() => {
                          if (!sprintRunning && !sprintSubmitted) setSprintRunning(true);
                          setChoiceAns((prev) => ({ ...prev, [q.id]: oi }));
                        }}
                        className={`text-left px-3 py-2 rounded-xl border text-xs sm:text-sm cursor-pointer ${
                          choiceAns[q.id] === oi ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/40"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
                {rep && (
                  <div className={`rounded-xl p-2.5 text-xs flex items-start gap-2 ${rep.ok ? "bg-[#426B57]/15 text-[#2E5240]" : "bg-[#8C3B47]/15 text-[#8C3B47]"}`}>
                    {rep.ok ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 shrink-0 mt-0.5" />}
                    <span>{rep.msg}</span>
                  </div>
                )}
              </AcademyCard>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {!sprintSubmitted ? (
              <AcademyButton variant="primary" onClick={submitSprint}>
                <Timer className="w-4 h-4" /> Nộp bài thi tốc độ & Chấm điểm ngay
              </AcademyButton>
            ) : (
              <div className="rounded-xl bg-[#243447] text-[#FFF8E7] px-4 py-3 text-sm font-mono flex flex-wrap items-center gap-4">
                <span>
                  Kết quả: <strong className="text-[#F6CD91]">{sprintReport.filter((r) => r.ok).length} / 5</strong> câu đúng
                </span>
                <span>Thời gian: <strong className="text-[#B8D8B2]">{formatTimer(elapsedSec)}</strong></span>
                <AcademyButton variant="gold" onClick={startNewSprint}>Làm đề mới →</AcademyButton>
              </div>
            )}
          </div>
        </div>
      </ParchmentPanel>
    </div>
  );
}

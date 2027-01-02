"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  filterPracticeQuestions,
  gradeQuestion,
  PRACTICE_QUESTION_BANK,
  QUIZ_BANK,
} from "@aetheria/assessment-engine";
import type { GradeLevel, QuizQuestion, SubjectId } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard, MathFormula, ParchmentPanel } from "@aetheria/ui";
import { CheckCircle2, Lightbulb, MessageCircle, Search, XCircle } from "lucide-react";

const DIFF_LABELS: Record<string, string> = {
  all: "Tất cả mức độ",
  nhan_biet: "Nhận biết",
  thong_hieu: "Thông hiểu",
  van_dung: "Vận dụng",
  van_dung_cao: "Vận dụng cao",
};

export default function PracticePage() {
  const [subject, setSubject] = useState<SubjectId | "all">("all");
  const [grade, setGrade] = useState<GradeLevel | 0>(0);
  const [difficulty, setDifficulty] = useState<QuizQuestion["difficulty"] | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(0);
  const [numInputs, setNumInputs] = useState<Record<string, string>>({});
  const [choiceInputs, setChoiceInputs] = useState<Record<string, number>>({});
  const [shownHints, setShownHints] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<Record<string, { ok: boolean; msg: string }>>({});
  const [sessionXp, setSessionXp] = useState(0);

  const PAGE_SIZE = 6;
  const { total, items } = useMemo(
    () =>
      filterPracticeQuestions({
        subject,
        grade,
        difficulty,
        query: searchQuery,
        limit: PAGE_SIZE,
        offset: page * PAGE_SIZE,
      }),
    [subject, grade, difficulty, searchQuery, page]
  );

  const checkedList = Object.values(feedback);
  const checkedCorrect = checkedList.filter((f) => f.ok).length;

  const checkOne = (q: QuizQuestion) => {
    const firstCheck = feedback[q.id] === undefined;
    if (q.type === "numeric_input") {
      const raw = (numInputs[q.id] ?? "").trim();
      const parsed = Number(raw.replace(",", "."));
      if (!raw || !Number.isFinite(parsed)) {
        setFeedback((prev) => ({
          ...prev,
          [q.id]: { ok: false, msg: "Vui lòng nhập một đáp số hợp lệ trước khi kiểm tra." },
        }));
        return;
      }
      const res = gradeQuestion(q, { questionId: q.id, numericAnswer: parsed });
      setFeedback((prev) => ({ ...prev, [q.id]: { ok: res.correct, msg: res.feedbackVi } }));
      if (res.correct) {
        if (firstCheck || !feedback[q.id]?.ok) setSessionXp((s) => s + q.xpValue);
        fetch("/api/profile", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ awardActivityKey: `practice:${q.id}`, xpAmount: q.xpValue }),
        }).catch(() => {});
      }
      return;
    }

    if (choiceInputs[q.id] === undefined) {
      setFeedback((prev) => ({
        ...prev,
        [q.id]: { ok: false, msg: "Vui lòng chọn một phương án trước khi kiểm tra." },
      }));
      return;
    }
    const res = gradeQuestion(q, { questionId: q.id, selectedIndex: choiceInputs[q.id] });
    setFeedback((prev) => ({ ...prev, [q.id]: { ok: res.correct, msg: res.feedbackVi } }));
    if (res.correct) {
      if (firstCheck || !feedback[q.id]?.ok) setSessionXp((s) => s + q.xpValue);
      fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ awardActivityKey: `practice:${q.id}`, xpAmount: q.xpValue }),
      }).catch(() => {});
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Phòng Khảo Thí & Luyện Tập</h1>
          <p className="text-[#5A4636] mt-1">
            <strong>{QUIZ_BANK.length}</strong> đề kiểm tra đa dạng 15 loại câu hỏi cùng ngân hàng{" "}
            <strong>{PRACTICE_QUESTION_BANK.length.toLocaleString("vi-VN")}</strong> câu hỏi khoa học tính xác định chuẩn SI.
          </p>
        </div>
        <Link href="/exam-preparation">
          <AcademyButton variant="gold">Luyện thi Lớp 9 & THPT Quốc gia →</AcademyButton>
        </Link>
      </div>

      {/* Full Multi-Type Quizzes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {QUIZ_BANK.map((q) => (
          <AcademyCard key={q.id} className="p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#F4E4C1] text-[#74513C] font-bold">
                Lớp {q.grade} · {q.timeLimitMinutes} phút · {q.questions.length} câu hỏi
              </span>
              <h2 className="font-serif text-xl font-bold text-[#243447] mt-2">{q.titleVi}</h2>
              <p className="text-sm text-[#4A433B] mt-2">
                Tự động chấm điểm bằng bộ tính xác định, phát hiện sai lầm thường gặp và gợi ý mức độ tiếp theo.
              </p>
            </div>
            <Link href={`/quiz/${q.id}`} className="mt-5 block">
              <AcademyButton variant="primary" className="w-full">Bắt đầu làm bài</AcademyButton>
            </Link>
          </AcademyCard>
        ))}
      </div>

      {/* Instant 1,050+ Practice Bank */}
      <ParchmentPanel
        title={`Ngân hàng Luyện tập Tức thì (${PRACTICE_QUESTION_BANK.length.toLocaleString("vi-VN")} câu hỏi chuẩn xác)`}
        subtitle={`Đang lọc: ${total.toLocaleString("vi-VN")} câu hỏi phù hợp · Có gợi ý công thức & hỏi Lumi AI từng câu`}
        action={
          <div className="font-mono text-xs px-3 py-1.5 rounded-xl bg-[#243447] text-[#F6CD91] flex items-center gap-2">
            <span>Phiên này: <strong>{checkedCorrect}/{checkedList.length}</strong> đúng</span>
            <span>·</span>
            <span className="text-[#B8D8B2]">+{sessionXp} XP</span>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3 mb-5">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[#74513C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setPage(0); }}
              placeholder="Tìm câu hỏi theo từ khóa (vd: Newton, Ohm, pH, Mendel)..."
              aria-label="Tìm câu hỏi luyện tập"
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#C99A43] bg-[#FFFDF7] text-sm"
            />
          </div>
          <select
            aria-label="Lọc theo môn học"
            value={subject}
            onChange={(e) => { setSubject(e.target.value as SubjectId | "all"); setPage(0); }}
            className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm"
          >
            <option value="all">Tất cả môn học</option>
            <option value="physics">Vật lý</option>
            <option value="chemistry">Hóa học</option>
            <option value="mathematics">Toán học</option>
            <option value="biology">Sinh học</option>
            <option value="astronomy">Thiên văn học</option>
          </select>
          <select
            aria-label="Lọc theo khối lớp"
            value={grade}
            onChange={(e) => { setGrade(Number(e.target.value) as GradeLevel | 0); setPage(0); }}
            className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm"
          >
            <option value={0}>Mọi khối lớp (6–12)</option>
            {[6, 7, 8, 9, 10, 11, 12].map((g) => (
              <option key={g} value={g}>Lớp {g}</option>
            ))}
          </select>
          <select
            aria-label="Lọc theo mức độ nhận thức"
            value={difficulty}
            onChange={(e) => { setDifficulty(e.target.value as QuizQuestion["difficulty"] | "all"); setPage(0); }}
            className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm"
          >
            {Object.entries(DIFF_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((q) => {
            const fb = feedback[q.id];
            const hintOn = Boolean(shownHints[q.id]);
            return (
              <AcademyCard key={q.id} className="p-4 space-y-3 bg-[#FFFDF7]">
                <div className="flex items-center justify-between text-xs font-mono text-[#74513C]">
                  <span>{q.id.toUpperCase()} · Lớp {q.grade}</span>
                  <span>{DIFF_LABELS[q.difficulty]} · +{q.xpValue} XP</span>
                </div>
                <p className="text-sm font-semibold text-[#243447] leading-relaxed">{q.promptVi}</p>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setShownHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF8E7] border border-[#C99A43]/60 text-[#74513C] font-semibold cursor-pointer hover:bg-[#F4E4C1]"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[#C99A43]" /> {hintOn ? "Ẩn gợi ý" : "Gợi ý phương pháp"}
                  </button>
                  <Link
                    href={`/tutor?subject=${encodeURIComponent(q.subject)}&grade=${q.grade}&q=${encodeURIComponent(q.promptVi)}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#C9B6E4]/25 border border-[#C9B6E4] text-[#5B4582] font-semibold hover:bg-[#C9B6E4]/45"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Hỏi Lumi AI
                  </Link>
                </div>

                {hintOn && (
                  <div className="rounded-xl bg-[#F4E4C1]/55 border border-[#C99A43]/50 p-2.5 text-xs text-[#243447] space-y-1">
                    {q.formulaLatex ? <MathFormula latex={q.formulaLatex} /> : <div>Gợi ý: Xác định rõ các đại lượng đầu vào đã cho, đổi về đơn vị chuẩn SI trước khi tính toán.</div>}
                  </div>
                )}

                {q.type === "numeric_input" ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      step="any"
                      value={numInputs[q.id] ?? ""}
                      onChange={(e) => setNumInputs((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      placeholder="Nhập đáp số..."
                      className="flex-1 rounded-xl border border-[#C99A43] bg-[#FFF8E7] px-3 py-2 font-mono text-sm"
                    />
                    {q.numericUnit && <span className="font-mono text-xs text-[#74513C]">{q.numericUnit}</span>}
                    <AcademyButton variant="primary" onClick={() => checkOne(q)}>Kiểm tra</AcademyButton>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {q.options?.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setChoiceInputs((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`w-full text-left px-3 py-2 rounded-xl border text-xs sm:text-sm cursor-pointer ${
                          choiceInputs[q.id] === idx
                            ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]"
                            : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/40"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                    <AcademyButton variant="primary" onClick={() => checkOne(q)}>Kiểm tra đáp án</AcademyButton>
                  </div>
                )}

                {fb && (
                  <div className={`rounded-xl p-2.5 text-xs flex items-start gap-2 ${fb.ok ? "bg-[#426B57]/15 text-[#2E5240]" : "bg-[#8C3B47]/15 text-[#8C3B47]"}`}>
                    {fb.ok ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 shrink-0 mt-0.5" />}
                    <span>{fb.msg}</span>
                  </div>
                )}
              </AcademyCard>
            );
          })}
        </div>

        {total > PAGE_SIZE && (
          <div className="mt-5 flex items-center justify-between text-sm">
            <AcademyButton variant="secondary" disabled={page === 0} onClick={() => setPage((p) => Math.max(0, p - 1))}>
              ← Trang trước
            </AcademyButton>
            <span className="font-mono text-xs text-[#74513C]">
              Trang {page + 1} / {Math.ceil(total / PAGE_SIZE)}
            </span>
            <AcademyButton
              variant="secondary"
              disabled={(page + 1) * PAGE_SIZE >= total}
              onClick={() => setPage((p) => p + 1)}
            >
              Trang sau →
            </AcademyButton>
          </div>
        )}
      </ParchmentPanel>

      <ParchmentPanel title="Thử thách Thực nghiệm Đặc biệt">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/explore/science-detective" className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/60 p-4 hover:border-[#243447]">
            <div className="font-serif font-bold text-[#243447]">Thám tử Khoa học</div>
            <p className="text-xs text-[#5A4636] mt-1">Tìm lỗi sai vật lý/hóa học trong mô phỏng hỏng.</p>
          </Link>
          <Link href="/explore/reverse-simulation" className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/60 p-4 hover:border-[#243447]">
            <div className="font-serif font-bold text-[#243447]">Thí nghiệm Ngược</div>
            <p className="text-xs text-[#5A4636] mt-1">Cho trước kết quả mục tiêu — tự tìm thông số ban đầu.</p>
          </Link>
          <Link href="/explore/formula-battle" className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/60 p-4 hover:border-[#243447]">
            <div className="font-serif font-bold text-[#243447]">Đấu trường Công thức</div>
            <p className="text-xs text-[#5A4636] mt-1">Thi đấu 2 người giải thử thách khoa học chính xác.</p>
          </Link>
        </div>
      </ParchmentPanel>
    </div>
  );
}

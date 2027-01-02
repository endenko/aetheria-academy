"use client";
import React, { use, useState } from "react";
import Link from "next/link";
import { getLessonBySlug, LESSONS } from "@aetheria/educational-content";
import { getSimulationBySlug } from "@aetheria/simulation-core";
import { getFormulaBySlug } from "@aetheria/formula-engine";
import {
  AcademyButton,
  AcademyCard,
  BookNavigation,
  CharacterDialogue,
  MathFormula,
  ParchmentPanel,
  StatusBadge,
} from "@aetheria/ui";
import { UniversalSimulationWorkspace } from "@/components/simulations/UniversalSimulationWorkspace";
import { ContextMediaShowcase } from "@/components/media/MultimediaStudio";
import { ArrowLeft, ArrowRight, BookmarkPlus, CheckCircle2, ClipboardCheck, GraduationCap, Presentation, Printer } from "lucide-react";

export default function LessonDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const lesson = getLessonBySlug(slug);
  const [activeIdx, setActiveIdx] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [savedStepId, setSavedStepId] = useState<string | null>(null);
  const [teacherMode, setTeacherMode] = useState(false);
  const [hypothesisNote, setHypothesisNote] = useState("");
  const [observationNote, setObservationNote] = useState("");
  const [conclusionNote, setConclusionNote] = useState("");
  const [worksheetSaved, setWorksheetSaved] = useState(false);

  if (!lesson) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14 text-center space-y-4">
        <h1 className="font-serif text-2xl font-bold text-[#243447]">Không tìm thấy bài học</h1>
        <Link href="/library"><AcademyButton variant="primary">Về Thư viện bài học</AcademyButton></Link>
      </div>
    );
  }

  const sim = getSimulationBySlug(lesson.simulationSlug);
  const section = lesson.sections[activeIdx] ?? lesson.sections[0];
  const formulas = lesson.formulaSlugs.map((s) => getFormulaBySlug(s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const chapterLessons = LESSONS.filter((l) => l.chapterSlug === lesson.chapterSlug);
  const curLessonIdx = chapterLessons.findIndex((l) => l.slug === lesson.slug);
  const prevLesson = curLessonIdx > 0 ? chapterLessons[curLessonIdx - 1] : null;
  const nextLesson = curLessonIdx >= 0 && curLessonIdx < chapterLessons.length - 1 ? chapterLessons[curLessonIdx + 1] : null;

  const markComplete = async () => {
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completeLessonSlug: lesson.slug }),
    });
    setCompleted(true);
  };

  const saveStepToNotebook = async () => {
    const res = await fetch("/api/notebooks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `${lesson.titleVi} — ${section.titleVi}`,
        folder: `${lesson.chapterTitleVi} (Lớp ${lesson.grade})`,
        subject: lesson.subject,
        content: section.contentVi + (section.calloutVi ? `\n\nGhi nhớ: ${section.calloutVi}` : ""),
        formulas: section.formulaLatex ? [section.formulaLatex] : [],
        tags: [lesson.slug, `lop-${lesson.grade}`],
      }),
    });
    if (res.ok) setSavedStepId(section.id);
  };

  const saveWorksheetToNotebook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hypothesisNote.trim() && !observationNote.trim() && !conclusionNote.trim()) return;
    const bodyText = [
      `1. Giả thuyết dự đoán: ${hypothesisNote || "(Chưa ghi)"}`,
      `2. Quan sát đo được: ${observationNote || "(Chưa ghi)"}`,
      `3. Kết luận rút ra: ${conclusionNote || "(Chưa ghi)"}`,
    ].join("\n\n");
    const res = await fetch("/api/notebooks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `Phiếu thực hành: ${lesson.titleVi}`,
        folder: `${lesson.chapterTitleVi} (Lớp ${lesson.grade})`,
        subject: lesson.subject,
        content: bodyText,
        formulas: lesson.formulaSlugs,
        tags: ["phieu-thuc-hanh", lesson.slug],
      }),
    });
    if (res.ok) setWorksheetSaved(true);
  };

  const progressPct = Math.round(((activeIdx + 1) / Math.max(1, lesson.sections.length)) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="rounded-3xl observatory-night text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link href={`/chapters/${lesson.chapterSlug}`} className="font-semibold text-[#F6CD91] underline">
            {lesson.chapterTitleVi}
          </Link>
          <span className="opacity-50">/</span>
          <span className="font-mono text-[#F4E4C1]">Lớp {lesson.grade} · {lesson.durationMinutes} phút học</span>
          <span className="inline-flex rounded-full bg-[#FFF8E7] p-0.5"><StatusBadge status={lesson.status} /></span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold">{lesson.titleVi}</h1>
            <p className="text-sm text-[#F4E4C1]/85 mt-1.5">{lesson.curriculumNoteVi}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTeacherMode((t) => !t)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                teacherMode ? "bg-[#C99A43] text-[#243447] border-[#FFF8E7]" : "bg-[#FFF8E7]/10 text-[#FFF8E7] border-[#C99A43]/60"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              {teacherMode ? "Đang bật Gợi ý Giáo viên" : "Chế độ Giảng dạy (GV)"}
            </button>
            <Link href={`/presentation?sim=${encodeURIComponent(lesson.simulationSlug)}`}>
              <AcademyButton variant="gold">
                <Presentation className="w-4 h-4" /> Chiếu lên Bảng
              </AcademyButton>
            </Link>
            <AcademyButton variant="secondary" onClick={() => window.print()}>
              <Printer className="w-4 h-4" /> In phiếu học tập
            </AcademyButton>
          </div>
        </div>
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs font-mono text-[#F6CD91]">
            <span>Tiến trình chu trình 7 bước: Bước {activeIdx + 1} / {lesson.sections.length}</span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-[#FFF8E7]/15 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-[#C99A43] to-[#B8D8B2] transition-all duration-300" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      {/* Learning objectives */}
      <ParchmentPanel title="Mục tiêu học tập & Kiến thức tiên quyết">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="font-bold text-[#243447] mb-1">Sau bài học này em sẽ:</div>
            <ul className="list-disc pl-5 space-y-1 text-[#282622]">
              {lesson.objectivesVi.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
          <div>
            <div className="font-bold text-[#243447] mb-1">Kiến thức tiên quyết:</div>
            <div className="flex flex-wrap gap-2 mt-2">
              {lesson.prerequisitesVi.map((p) => (
                <span key={p} className="px-3 py-1 rounded-full bg-[#FFFDF7] border border-[#C99A43]/50 text-xs font-semibold text-[#243447]">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </ParchmentPanel>

      {/* Book Navigation across 7 learning cycle steps */}
      <div className="space-y-4">
        <BookNavigation
          steps={lesson.sections.map((s) => ({ id: s.id, label: s.titleVi.split("—")[0].trim() }))}
          activeIndex={activeIdx}
          onSelect={setActiveIdx}
        />

        <AcademyCard className="p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="font-serif text-2xl font-bold text-[#243447]">{section.titleVi}</h2>
            <button
              type="button"
              onClick={saveStepToNotebook}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                savedStepId === section.id
                  ? "bg-[#426B57] text-[#FFF8E7] border-[#2F4E3E]"
                  : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/60 hover:bg-[#F4E4C1]"
              }`}
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              {savedStepId === section.id ? "✓ Đã lưu vào Sổ tay!" : "Lưu bước này vào Sổ tay"}
            </button>
          </div>
          <p className="text-base text-[#282622] leading-relaxed">{section.contentVi}</p>
          {section.formulaLatex && (
            <div className="rounded-2xl bg-[#FFF8E7] border border-[#C99A43]/60 p-4 text-center">
              <MathFormula latex={section.formulaLatex} displayMode />
            </div>
          )}
          {section.calloutVi && (
            <div className="rounded-xl bg-[#426B57]/12 border-l-4 border-[#426B57] p-4 text-sm text-[#2E5240] font-medium">
              {section.calloutVi}
            </div>
          )}
          {section.characterDialogue && (
            <CharacterDialogue
              character={section.characterDialogue.character}
              state={section.characterDialogue.state}
              message={section.characterDialogue.textVi}
            />
          )}
          {teacherMode && (
            <div className="rounded-2xl bg-[#F4E4C1]/75 border-2 border-[#C99A43] p-4 space-y-1.5 text-sm">
              <div className="font-serif font-bold text-[#8C3B47] flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" /> Gợi ý Sư phạm cho Giáo viên — Bước {activeIdx + 1}: {section.titleVi}
              </div>
              <p className="text-[#3B2D1F]">
                Cho học sinh thảo luận cặp đôi 60 giây trước khi bấm công bố công thức; đặt câu hỏi mở &ldquo;Nếu đại lượng thay đổi gấp đôi thì hiện tượng biến đổi theo quy luật nào?&rdquo;.
              </p>
            </div>
          )}
          <div className="flex items-center justify-between pt-3 border-t border-[#C99A43]/30">
            <AcademyButton variant="secondary" disabled={activeIdx === 0} onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}>
              ← Bước trước
            </AcademyButton>
            {activeIdx < lesson.sections.length - 1 ? (
              <AcademyButton variant="primary" onClick={() => setActiveIdx((i) => i + 1)}>
                Bước tiếp theo →
              </AcademyButton>
            ) : (
              <AcademyButton variant="gold" onClick={markComplete}>
                <CheckCircle2 className="w-4 h-4" /> {completed ? "Đã hoàn thành (+20 XP)" : "Đánh dấu hoàn thành bài học (+20 XP)"}
              </AcademyButton>
            )}
          </div>
        </AcademyCard>
      </div>

      {/* Embedded Live Simulation */}
      {sim && (
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#243447]">Thực nghiệm trực tiếp trong bài học</h2>
          <UniversalSimulationWorkspace entry={sim} />

          {/* Interactive Lab Worksheet Recorder */}
          <ParchmentPanel
            title="Phiếu Thực Hành Học Sinh (Ghi nhận Giả thuyết → Quan sát → Kết luận)"
            subtitle="Ghi trực tiếp kết quả thực hành trong buổi học để nộp hoặc lưu vào Sổ tay cá nhân."
          >
            <form onSubmit={saveWorksheetToNotebook} className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <label className="text-xs font-semibold text-[#243447] space-y-1 block">
                  <span>1. Dự đoán trước thí nghiệm:</span>
                  <textarea
                    rows={3}
                    value={hypothesisNote}
                    onChange={(e) => setHypothesisNote(e.target.value)}
                    placeholder="Em dự đoán hiện tượng sẽ xảy ra là..."
                    className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm font-normal"
                  />
                </label>
                <label className="text-xs font-semibold text-[#243447] space-y-1 block">
                  <span>2. Quan sát &amp; Số liệu đo được:</span>
                  <textarea
                    rows={3}
                    value={observationNote}
                    onChange={(e) => setObservationNote(e.target.value)}
                    placeholder="Khi tăng/giảm biến số, giá trị đo..."
                    className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm font-normal"
                  />
                </label>
                <label className="text-xs font-semibold text-[#243447] space-y-1 block">
                  <span>3. Kết luận &amp; Giải thích định luật:</span>
                  <textarea
                    rows={3}
                    value={conclusionNote}
                    onChange={(e) => setConclusionNote(e.target.value)}
                    placeholder="Như vậy đại lượng tỉ lệ..."
                    className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm font-normal"
                  />
                </label>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-[#74513C]">Có thể dùng nút &ldquo;In phiếu học tập&rdquo; ở đầu trang để in ra giấy A4.</span>
                <AcademyButton type="submit" variant={worksheetSaved ? "gold" : "primary"}>
                  <ClipboardCheck className="w-4 h-4" />
                  {worksheetSaved ? "✓ Đã lưu Phiếu Thực Hành vào Sổ tay!" : "Lưu Phiếu Thực Hành vào Sổ tay"}
                </AcademyButton>
              </div>
            </form>
          </ParchmentPanel>
        </section>
      )}

      {/* Contextual Real Videos, Microscope/NASA Photos & Downloadable Datasets (shown when lesson has no embedded simulation workspace) */}
      {!sim && (
        <ContextMediaShowcase
          lessonSlug={lesson.slug}
          simSlug={lesson.simulationSlug}
          subject={lesson.subject}
        />
      )}

      {/* Related Formulas & Quiz CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#243447] text-[#FFF8E7] p-6 border border-[#C99A43]">
        <div className="space-y-1">
          <h3 className="font-serif text-xl font-bold">Kiểm tra mức độ hiểu bài của em</h3>
          <div className="flex flex-wrap gap-2 pt-1">
            {formulas.map((f) => (
              <Link key={f.id} href={`/formulas/${f.slug}`} className="text-xs underline text-[#F6CD91]">
                Công thức: {f.nameVi}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/quiz/${lesson.quizId}`}><AcademyButton variant="gold">Làm bài kiểm tra ngay</AcademyButton></Link>
          <Link href="/notebook"><AcademyButton variant="secondary">Ghi vào Sổ tay</AcademyButton></Link>
        </div>
      </div>

      {/* Continuous Chapter Lesson Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {prevLesson ? (
          <Link href={`/lessons/${prevLesson.slug}`}>
            <AcademyCard className="p-4 hover:border-[#243447] transition-colors flex items-center gap-3">
              <ArrowLeft className="w-5 h-5 text-[#426B57] shrink-0" />
              <div>
                <div className="text-xs font-mono text-[#74513C]">Bài trước trong chương</div>
                <div className="font-serif font-bold text-sm text-[#243447]">{prevLesson.titleVi}</div>
              </div>
            </AcademyCard>
          </Link>
        ) : <div />}
        {nextLesson && (
          <Link href={`/lessons/${nextLesson.slug}`}>
            <AcademyCard className="p-4 hover:border-[#243447] transition-colors flex items-center justify-end gap-3 text-right">
              <div>
                <div className="text-xs font-mono text-[#74513C]">Bài tiếp theo trong chương</div>
                <div className="font-serif font-bold text-sm text-[#243447]">{nextLesson.titleVi}</div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#426B57] shrink-0" />
            </AcademyCard>
          </Link>
        )}
      </div>
    </div>
  );
}

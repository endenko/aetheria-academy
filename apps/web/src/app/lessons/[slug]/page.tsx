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
import { ArrowLeft, ArrowRight, CheckCircle2, Printer } from "lucide-react";

export default function LessonDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const lesson = getLessonBySlug(slug);
  const [activeIdx, setActiveIdx] = useState(0);
  const [completed, setCompleted] = useState(false);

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link href={`/chapters/${lesson.chapterSlug}`} className="font-semibold text-[#426B57] underline">
            {lesson.chapterTitleVi}
          </Link>
          <span>/</span>
          <span className="font-mono text-[#74513C]">Lớp {lesson.grade} · {lesson.durationMinutes} phút</span>
          <StatusBadge status={lesson.status} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#243447]">{lesson.titleVi}</h1>
            <p className="text-sm text-[#5A4636] mt-1">{lesson.curriculumNoteVi}</p>
          </div>
          <AcademyButton variant="secondary" onClick={() => window.print()}>
            <Printer className="w-4 h-4" /> In phiếu học tập
          </AcademyButton>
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
          <h2 className="font-serif text-2xl font-bold text-[#243447]">{section.titleVi}</h2>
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
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-[#243447]">Thực nghiệm trực tiếp trong bài học</h2>
          <UniversalSimulationWorkspace entry={sim} />
        </section>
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

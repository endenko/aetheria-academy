"use client";
import React, { useState } from "react";
import Link from "next/link";
import type { GradeLevel, SubjectId } from "@aetheria/shared-types";
import { SUBJECT_THEMES } from "@aetheria/design-system";
import { getSimulationsBySubject } from "@aetheria/simulation-core";
import { CHAPTERS, LESSONS } from "@aetheria/educational-content";
import { FORMULA_LIBRARY } from "@aetheria/formula-engine";
import {
  AcademyButton,
  AcademyCard,
  CharacterDialogue,
  FormulaCard,
  LessonCard,
  SimulationCard,
} from "@aetheria/ui";
import { ACADEMY_CHARACTERS } from "@aetheria/animation-engine";

export function SubjectCatalogView({ subject }: { subject: SubjectId }) {
  const theme = SUBJECT_THEMES[subject];
  const guide = ACADEMY_CHARACTERS[theme.characterId];
  const [gradeFilter, setGradeFilter] = useState<number>(0);
  const [query, setQuery] = useState("");

  const sims = getSimulationsBySubject(subject).filter((s) => {
    if (gradeFilter && !s.grades.includes(gradeFilter as GradeLevel)) return false;
    if (query && !`${s.titleVi} ${s.id} ${s.mainInteractionVi}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const chapters = CHAPTERS.filter((c) => c.subject === subject);
  const lessons = LESSONS.filter((l) => l.subject === subject);
  const formulas = FORMULA_LIBRARY.filter((f) => f.subject === subject).slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div
        className="rounded-3xl border-2 border-[#C99A43] p-6 sm:p-8"
        style={{ backgroundColor: theme.softBgHex }}
      >
        <div className="text-xs font-mono font-bold text-[#74513C] uppercase tracking-wide">{theme.locationVi}</div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#243447] mt-1">Khoa {theme.nameVi}</h1>
        <p className="text-[#4A433B] mt-2 max-w-2xl">
          Chủ đề không gian: <strong>{theme.visualThemeVi}</strong> · {getSimulationsBySubject(subject).length} mô phỏng tương tác và {FORMULA_LIBRARY.filter((f) => f.subject === subject).length} công thức có thể chạm để tính toán.
        </p>
        <div className="mt-5">
          <CharacterDialogue character={theme.characterId} state="Explaining" message={guide.sampleQuoteVi} />
        </div>
      </div>

      {/* Chapters & Lessons */}
      {chapters.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-[#243447]">Các Chương & Bài học Trọng tâm</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {chapters.map((ch) => (
              <AcademyCard key={ch.slug} className="p-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-[#74513C]">Lớp {ch.grades.join(", ")}</span>
                  <h3 className="font-serif text-lg font-bold text-[#243447] mt-1">{ch.titleVi}</h3>
                  <p className="text-sm text-[#4A433B] mt-2">{ch.summaryVi}</p>
                </div>
                <Link href={`/chapters/${ch.slug}`} className="mt-4 block">
                  <AcademyButton variant="secondary" className="w-full">Xem chi tiết chương</AcademyButton>
                </Link>
              </AcademyCard>
            ))}
          </div>
        </section>
      )}

      {lessons.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-[#243447]">Bài học tương tác 7 bước</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lessons.map((l) => (
              <LessonCard
                key={l.id}
                title={l.titleVi}
                subject={l.subject}
                grade={l.grade}
                durationMinutes={l.durationMinutes}
                status={l.status}
                summary={l.objectivesVi[0] || l.curriculumNoteVi}
                footer={<Link href={`/lessons/${l.slug}`}><AcademyButton variant="primary">Học ngay</AcademyButton></Link>}
              />
            ))}
          </div>
        </section>
      )}

      {/* Simulations Catalog */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-bold text-[#243447]">
            Danh mục Mô phỏng {theme.nameVi} ({sims.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(Number(e.target.value))}
              aria-label="Lọc theo khối lớp"
              className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm"
            >
              <option value={0}>Tất cả lớp (6–12)</option>
              {[6, 7, 8, 9, 10, 11, 12].map((g) => (
                <option key={g} value={g}>Lớp {g}</option>
              ))}
            </select>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm mô phỏng..."
              className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sims.map((sim) => (
            <SimulationCard
              key={sim.id}
              code={sim.id}
              titleVi={sim.titleVi}
              subject={sim.subject}
              grades={sim.grades}
              interactionVi={sim.mainInteractionVi}
              status={sim.status}
              mvpBadge={sim.mvpPriority !== undefined}
              action={<Link href={`/simulations/${sim.slug}`}><AcademyButton variant="primary">Mở mô phỏng</AcademyButton></Link>}
            />
          ))}
        </div>
      </section>

      {/* Related Formulas */}
      {formulas.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-[#243447]">Công thức tiêu biểu</h2>
            <Link href="/formulas" className="text-sm font-semibold text-[#426B57] underline">Xem toàn bộ công thức →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {formulas.map((f) => (
              <FormulaCard
                key={f.id}
                nameVi={f.nameVi}
                latex={f.latex}
                subject={f.subject}
                grades={f.grades}
                explanationVi={f.explanationVi}
                action={<Link href={`/formulas/${f.slug}`} className="block"><AcademyButton variant="secondary" className="w-full">Mở công thức</AcademyButton></Link>}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

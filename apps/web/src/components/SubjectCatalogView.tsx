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
import { ContextMediaShowcase } from "@/components/media/MultimediaStudio";

function SubjectArchitecturalMotif({ subject }: { subject: SubjectId }) {
  if (subject === "physics") {
    return (
      <svg viewBox="0 0 260 180" className="pointer-events-none absolute right-2 top-2 w-56 h-40 opacity-20 text-[#243447]" aria-hidden="true">
        <circle cx="195" cy="70" r="44" fill="none" stroke="currentColor" strokeWidth="6" strokeDasharray="10 7" />
        <circle cx="195" cy="70" r="16" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="122" cy="118" r="28" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="8 6" />
        <line x1="62" y1="16" x2="88" y2="112" stroke="currentColor" strokeWidth="3" />
        <circle cx="88" cy="118" r="12" fill="currentColor" />
      </svg>
    );
  }
  if (subject === "chemistry") {
    return (
      <svg viewBox="0 0 260 180" className="pointer-events-none absolute right-2 top-2 w-56 h-40 opacity-20 text-[#8C3B47]" aria-hidden="true">
        <polygon points="180,28 214,48 214,88 180,108 146,88 146,48" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="180" cy="68" r="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 4" />
        <path d="M 88 30 L 106 30 L 106 62 L 132 132 L 62 132 L 88 62 Z" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="96" cy="108" r="5" fill="currentColor" />
        <circle cx="106" cy="92" r="4" fill="currentColor" />
      </svg>
    );
  }
  if (subject === "mathematics") {
    return (
      <svg viewBox="0 0 260 180" className="pointer-events-none absolute right-2 top-2 w-56 h-40 opacity-20 text-[#74513C]" aria-hidden="true">
        <rect x="70" y="24" width="160" height="100" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="170" y1="24" x2="170" y2="124" stroke="currentColor" strokeWidth="2" />
        <path d="M 70 124 A 100 100 0 0 1 170 24 A 60 60 0 0 1 230 84 A 40 40 0 0 1 190 124" fill="none" stroke="currentColor" strokeWidth="4" />
        <polygon points="90,158 135,128 180,158" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>
    );
  }
  if (subject === "biology") {
    return (
      <svg viewBox="0 0 260 180" className="pointer-events-none absolute right-2 top-2 w-56 h-40 opacity-20 text-[#2E5240]" aria-hidden="true">
        <path d="M 74 156 L 74 78 A 82 62 0 0 1 238 78 L 238 156" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <line x1="156" y1="16" x2="156" y2="156" stroke="currentColor" strokeWidth="2" />
        <path d="M 110 144 Q 150 56 218 68 Q 186 148 110 144 Z" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <path d="M 114 142 Q 162 104 212 72" fill="none" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 180" className="pointer-events-none absolute right-2 top-2 w-56 h-40 opacity-25 text-[#243447]" aria-hidden="true">
      <circle cx="176" cy="84" r="56" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 5" />
      <ellipse cx="176" cy="84" rx="76" ry="24" fill="none" stroke="currentColor" strokeWidth="2.5" transform="rotate(-18 176 84)" />
      <circle cx="176" cy="84" r="14" fill="currentColor" />
      <circle cx="222" cy="52" r="6" fill="currentColor" />
      <circle cx="116" cy="112" r="4" fill="currentColor" />
    </svg>
  );
}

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
        className="relative overflow-hidden rounded-3xl border-2 border-[#C99A43] p-6 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_14px_30px_-14px_rgba(36,52,71,0.18)]"
        style={{ backgroundColor: theme.softBgHex }}
      >
        <SubjectArchitecturalMotif subject={subject} />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFDF7]/85 border border-[#C99A43]/60 px-3 py-1 text-xs font-mono font-bold text-[#74513C]">
            ✦ {theme.locationVi}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#243447] mt-2">Khoa {theme.nameVi}</h1>
          <p className="text-[#4A433B] mt-2 max-w-2xl">
            Chủ đề không gian: <strong>{theme.visualThemeVi}</strong> · {getSimulationsBySubject(subject).length} mô phỏng tương tác và {FORMULA_LIBRARY.filter((f) => f.subject === subject).length} công thức có thể chạm để tính toán.
          </p>
          <div className="mt-5">
            <CharacterDialogue character={theme.characterId} state="Explaining" message={guide.sampleQuoteVi} />
          </div>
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

      {/* Real Experiments, Microscope / NASA Visuals & Datasets */}
      <ContextMediaShowcase subject={subject} />
    </div>
  );
}

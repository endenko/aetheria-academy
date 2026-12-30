import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CHAPTERS, getChapterBySlug, LESSONS } from "@aetheria/educational-content";
import { getSimulationBySlug } from "@aetheria/simulation-core";
import { AcademyButton, LessonCard, SimulationCard } from "@aetheria/ui";

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ slug: c.slug }));
}

export default async function ChapterDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);
  if (!chapter) notFound();

  const lessons = LESSONS.filter(
    (l) => l.chapterSlug === chapter.slug || chapter.lessonSlugs.includes(l.slug)
  );
  const sims = chapter.simulationSlugs
    .map((s) => getSimulationBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="space-y-2">
        <Link href="/library" className="text-sm font-semibold text-[#426B57] underline">← Quay lại Thư viện</Link>
        <div className="text-xs font-mono text-[#74513C]">Lớp {chapter.grades.join(", ")}</div>
        <h1 className="font-serif text-3xl font-bold text-[#243447]">{chapter.titleVi}</h1>
        <p className="text-[#4A433B] max-w-3xl">{chapter.summaryVi}</p>
      </div>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-[#243447]">Bài học trong chương</h2>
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
              footer={<Link href={`/lessons/${l.slug}`}><AcademyButton variant="primary">Vào bài học</AcademyButton></Link>}
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-[#243447]">Mô phỏng thực nghiệm đi kèm</h2>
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
              action={<Link href={`/simulations/${sim.slug}`}><AcademyButton variant="primary">Chạy mô phỏng</AcademyButton></Link>}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

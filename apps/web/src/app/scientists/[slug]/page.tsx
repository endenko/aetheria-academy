import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getScientistBySlug, SCIENTISTS } from "@aetheria/educational-content";
import { AcademyButton, AcademyCard, CharacterDialogue, ParchmentPanel } from "@aetheria/ui";
import { ContextMediaShowcase } from "@/components/media/MultimediaStudio";

export function generateStaticParams() {
  return SCIENTISTS.map((s) => ({ slug: s.slug }));
}

export default async function ScientistDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sci = getScientistBySlug(slug);
  if (!sci) notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Link href="/history" className="text-sm font-semibold text-[#426B57] underline">← Quay lại Lịch sử Khoa học</Link>

      <AcademyCard className="p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#8C3B47]">
          <span className="px-2.5 py-1 rounded-full bg-[#F4E4C1] font-bold">{sci.eraLabelVi}</span>
          <span>{sci.lifespan}</span>
          <span>{sci.nationalityVi}</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#243447]">{sci.name}</h1>
        <p className="text-base text-[#282622] leading-relaxed">{sci.biographyVi}</p>
        <p className="text-sm text-[#5A4636] bg-[#FFF8E7] rounded-xl p-3.5 border border-[#C99A43]/40">
          <strong>Bối cảnh khoa học:</strong> {sci.scientificContextVi}
        </p>
      </AcademyCard>

      <CharacterDialogue
        character={sci.narratorCharacter}
        state="Reading"
        message={`Cùng khám phá những đóng góp nổi bật của ${sci.name} và tự tay kiểm chứng định luật ấy ngay trong phòng thí nghiệm Aetheria nhé!`}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ParchmentPanel title="Phát minh & Đóng góp chính">
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#282622]">
            {sci.mainDiscoveriesVi.map((d) => <li key={d}>{d}</li>)}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            {sci.relatedSimulationSlugs.map((slugSim) => (
              <Link key={slugSim} href={`/simulations/${slugSim}`}>
                <AcademyButton variant="primary">Chạy thí nghiệm: {slugSim}</AcademyButton>
              </Link>
            ))}
          </div>
        </ParchmentPanel>

        <AcademyCard className="p-6 space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#8C3B47]">Đính chính Giai thoại phổ biến</h2>
          {sci.mythsAndCorrections.map((m, idx) => (
            <div key={idx} className="space-y-1.5 text-sm border-b border-[#C99A43]/25 pb-3 last:border-0">
              <div className="text-[#8C3B47] font-semibold">Giai thoại: “{m.mythVi}”</div>
              <div className="text-[#2E5240]"><strong>Sự thật lịch sử:</strong> {m.factVi}</div>
            </div>
          ))}
          <div className="text-xs text-[#74513C] pt-2">
            <strong>Nguồn tham khảo:</strong> {sci.sources.join(" · ")}
          </div>
        </AcademyCard>
      </div>
      <ContextMediaShowcase
        simSlug={sci.relatedSimulationSlugs[0]}
        subject={sci.fields[0]}
      />
    </div>
  );
}

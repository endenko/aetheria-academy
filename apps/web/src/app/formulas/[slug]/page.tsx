import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFormulaBySlug } from "@aetheria/formula-engine";
import { InteractiveFormulaPlayground } from "@/components/InteractiveFormulaPlayground";
import { ContextMediaShowcase } from "@/components/media/MultimediaStudio";
import { AcademyCard, ParchmentPanel } from "@aetheria/ui";

export default async function FormulaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const formula = getFormulaBySlug(slug);
  if (!formula) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Link href="/formulas" className="text-sm font-semibold text-[#426B57] underline">← Quay lại Thư viện Công thức</Link>
      <InteractiveFormulaPlayground formula={formula} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ParchmentPanel title="Ví dụ minh họa & Ứng dụng thực tế">
          <p className="font-semibold text-[#243447]">{formula.workedExampleVi.statement}</p>
          <ol className="list-decimal pl-5 mt-2 space-y-1 text-sm text-[#282622]">
            {formula.workedExampleVi.steps.map((st, idx) => <li key={idx}>{st}</li>)}
          </ol>
          <div className="mt-3 font-mono text-sm font-bold text-[#426B57]">Đáp số: {formula.workedExampleVi.answer}</div>
          <p className="mt-4 text-sm text-[#5A4636] border-t border-[#C99A43]/35 pt-3">
            <strong>Ứng dụng đời sống:</strong> {formula.realLifeApplicationVi}
          </p>
        </ParchmentPanel>

        <AcademyCard className="p-6 space-y-3">
          <h3 className="font-serif text-xl font-bold text-[#8C3B47]">Sai lầm thường gặp cần tránh</h3>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#282622]">
            {formula.commonMisconceptionsVi.map((m, idx) => <li key={idx}>{m}</li>)}
          </ul>
          <p className="text-sm text-[#4A433B] pt-2 border-t border-[#C99A43]/30">
            <strong>Chương:</strong> {formula.chapterVi} · <strong>Chủ đề:</strong> {formula.topicVi} · <strong>Khối lớp:</strong> {formula.grades.join(", ")}
          </p>
        </AcademyCard>
      </div>

      <ContextMediaShowcase
        simSlug={formula.linkedSimulationSlug}
        subject={formula.subject}
      />
    </div>
  );
}

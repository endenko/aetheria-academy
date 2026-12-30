import React from "react";
import Link from "next/link";
import { SCIENTISTS } from "@aetheria/educational-content";
import { TIME_MACHINE_ERAS } from "@aetheria/design-system";
import { AcademyButton, AcademyCard, ParchmentPanel } from "@aetheria/ui";

export default function HistoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Hành trình Khám phá Tri thức Nhân loại</h1>
          <p className="text-[#5A4636] mt-1">Dòng thời gian lịch sử khoa học trung thực, tách bạch rõ sự thật lịch sử với giai thoại dân gian.</p>
        </div>
        <Link href="/explore/time-machine">
          <AcademyButton variant="gold">Mở Cỗ máy Thời gian →</AcademyButton>
        </Link>
      </div>

      <ParchmentPanel title="7 Kỷ nguyên Khoa học Trọng đại">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TIME_MACHINE_ERAS.map((era) => (
            <AcademyCard key={era.id} className="p-5 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-[#8C3B47]">{era.yearLabel}</div>
                <h2 className="font-serif text-xl font-bold text-[#243447] mt-1">{era.eraVi}</h2>
                <p className="text-sm font-semibold text-[#426B57] mt-1">{era.experienceVi}</p>
                <p className="text-xs text-[#4A433B] mt-2 leading-relaxed">{era.historicalNoteVi}</p>
              </div>
              <Link href={`/explore/time-machine?era=${era.id}`} className="mt-4 block">
                <AcademyButton variant="secondary" className="w-full">Bước vào thời kỳ này</AcademyButton>
              </Link>
            </AcademyCard>
          ))}
        </div>
      </ParchmentPanel>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#243447]">Hồ sơ {SCIENTISTS.length} Nhà Khoa Học Lịch Sử</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SCIENTISTS.map((sci) => (
            <AcademyCard key={sci.id} className="p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#74513C]">
                  <span>{sci.lifespan}</span>
                  <span>{sci.nationalityVi}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#243447] mt-1">{sci.name}</h3>
                <p className="text-sm text-[#4A433B] mt-2 leading-relaxed">{sci.summaryVi}</p>
              </div>
              <Link href={`/scientists/${sci.slug}`} className="mt-4 block">
                <AcademyButton variant="primary" className="w-full">Đọc hồ sơ & Phát minh</AcademyButton>
              </Link>
            </AcademyCard>
          ))}
        </div>
      </section>
    </div>
  );
}

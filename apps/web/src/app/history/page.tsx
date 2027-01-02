"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { SCIENTISTS } from "@aetheria/educational-content";
import { TIME_MACHINE_ERAS } from "@aetheria/design-system";
import { AcademyButton, AcademyCard, ParchmentPanel } from "@aetheria/ui";
import { ContextMediaShowcase } from "@/components/media/MultimediaStudio";
import { Clock, Search } from "lucide-react";

const FIELD_FILTERS = [
  { id: "all", label: "Tất cả (31)" },
  { id: "physics", label: "Vật lý" },
  { id: "chemistry", label: "Hóa học" },
  { id: "mathematics", label: "Toán học" },
  { id: "biology", label: "Sinh học" },
  { id: "astronomy", label: "Thiên văn học" },
];

export default function HistoryPage() {
  const [field, setField] = useState("all");
  const [query, setQuery] = useState("");

  const filteredScientists = useMemo(
    () =>
      SCIENTISTS.filter((sci) => {
        if (field !== "all" && !sci.fields.includes(field as never)) return false;
        if (query && !`${sci.name} ${sci.nationalityVi} ${sci.summaryVi}`.toLowerCase().includes(query.toLowerCase())) {
          return false;
        }
        return true;
      }),
    [field, query]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      <div className="rounded-3xl observatory-night text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6 shadow-xl">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F6CD91] mb-1">
            <Clock className="w-4 h-4" /> Bảo tàng Lịch sử Khoa học Aetheria
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">Hành trình Khám phá Tri thức Nhân loại</h1>
          <p className="text-[#F4E4C1]/85 mt-2">
            Dòng thời gian lịch sử khoa học trung thực qua 7 kỷ nguyên và 31 chân dung nhà bác học, tách bạch rõ sự kiện lịch sử với giai thoại dân gian.
          </p>
        </div>
        <Link href="/explore/time-machine">
          <AcademyButton variant="gold" size="lg">Mở Cỗ máy Thời gian →</AcademyButton>
        </Link>
      </div>

      {/* Illustrated Chronological Spine Timeline */}
      <ParchmentPanel
        title="7 Kỷ nguyên Khoa học Trọng đại"
        subtitle="Theo dấu những bước ngoặt định hình vật lý, hóa học, toán học, sinh học và thiên văn hiện đại."
      >
        <div className="relative pl-6 sm:pl-10 space-y-5 before:content-[''] before:absolute before:left-2.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-[#C99A43] before:via-[#8C3B47] before:to-[#426B57]">
          {TIME_MACHINE_ERAS.map((era, idx) => (
            <div key={era.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[31px] top-5 w-4 h-4 rounded-full bg-[#243447] border-2 border-[#F6CD91] shadow"
              />
              <AcademyCard className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-3">
                  <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#243447] text-[#F6CD91]">
                    Kỷ nguyên {idx + 1} · {era.yearLabel}
                  </span>
                  <h2 className="font-serif text-xl font-bold text-[#243447] mt-2">{era.eraVi}</h2>
                </div>
                <div className="lg:col-span-6 space-y-1">
                  <p className="text-sm font-semibold text-[#426B57]">{era.experienceVi}</p>
                  <p className="text-sm text-[#4A433B] leading-relaxed">{era.historicalNoteVi}</p>
                </div>
                <div className="lg:col-span-3 flex lg:justify-end">
                  <Link href={`/explore/time-machine?era=${era.id}`} className="w-full lg:w-auto">
                    <AcademyButton variant="secondary" className="w-full">Bước vào thời kỳ này</AcademyButton>
                  </Link>
                </div>
              </AcademyCard>
            </div>
          ))}
        </div>
      </ParchmentPanel>

      {/* Interactive Filterable 31 Scientists Gallery */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#243447]">
              Hồ sơ {filteredScientists.length} / {SCIENTISTS.length} Nhà Khoa Học Lịch Sử
            </h2>
            <p className="text-sm text-[#5A4636] mt-0.5">
              Lọc theo lĩnh vực nghiên cứu hoặc tìm nhanh tên nhà khoa học, phát minh tiêu biểu.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#74513C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm Newton, Curie, Euclid..."
              aria-label="Tìm nhà khoa học lịch sử"
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#C99A43] bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {FIELD_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setField(f.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer ${
                field === f.id
                  ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]"
                  : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/50 hover:bg-[#F4E4C1]/60"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredScientists.map((sci) => (
            <AcademyCard key={sci.id} className="p-5 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-[#C99A43]/70" />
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

      <ContextMediaShowcase simSlug="free-fall" subject="physics" />
    </div>
  );
}

"use client";
import React, { useState } from "react";
import Link from "next/link";
import { TIME_MACHINE_ERAS } from "@aetheria/design-system";
import { AcademyButton, AcademyCard } from "@aetheria/ui";
import { HistoricalInstrumentStage } from "@/components/explore/ExploreVisualizers";

export default function TimeMachinePage() {
  const [eraId, setEraId] = useState(TIME_MACHINE_ERAS[2].id); // 1687 Newton default
  const [stampedEras, setStampedEras] = useState<string[]>([]);
  const [stamping, setStamping] = useState(false);
  const era = TIME_MACHINE_ERAS.find((e) => e.id === eraId) ?? TIME_MACHINE_ERAS[0];
  const isStamped = stampedEras.includes(era.id);

  const handleStamp = async () => {
    if (isStamped || stamping) return;
    setStamping(true);
    try {
      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ awardActivityKey: `time-machine:${era.id}`, xpAmount: 15 }),
      });
    } catch {
      // Allow local stamp feedback even offline
    } finally {
      setStampedEras((prev) => (prev.includes(era.id) ? prev : [...prev, era.id]));
      setStamping(false);
    }
  };

  return (
    <div className="min-h-[82vh] transition-all duration-500 py-8" style={{ background: era.bgGradient }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="space-y-1">
          <span
            className="text-xs font-mono font-bold px-3 py-1 rounded-full border"
            style={{ backgroundColor: era.cardBg, color: era.accentHex, borderColor: era.accentHex }}
          >
            CỖ MÁY THỜI GIAN KHOA HỌC — TIME MACHINE
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold mt-2" style={{ color: era.textHex }}>
            Mở Cuốn Sách Cổ — Bước Vào {era.eraVi} ({era.yearLabel})
          </h1>
        </div>

        {/* Era selector book tabs */}
        <div className="flex flex-wrap gap-2">
          {TIME_MACHINE_ERAS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setEraId(item.id)}
              className={`px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border-2 transition-all cursor-pointer ${
                eraId === item.id
                  ? "bg-[#243447] text-[#F6CD91] border-[#C99A43] scale-105 shadow-md"
                  : "bg-[#FFFDF7]/90 text-[#243447] border-[#C99A43]/50"
              }`}
            >
              <div>{item.eraVi}</div>
              <div className="text-[10px] font-mono opacity-80">{item.yearLabel}</div>
            </button>
          ))}
        </div>

        {/* Dynamic Era Chamber */}
        <div
          className="rounded-3xl border-2 p-6 sm:p-8 shadow-xl space-y-5"
          style={{ backgroundColor: era.cardBg, borderColor: era.accentHex, color: era.textHex }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="font-mono text-xs font-bold opacity-80">{era.yearLabel}</div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold">{era.experienceVi}</h2>
              <p className="text-base leading-relaxed opacity-90">{era.historicalNoteVi}</p>
              <div className="rounded-2xl p-4 border text-sm" style={{ borderColor: era.accentHex }}>
                <strong>Bối cảnh phòng học thời kỳ này:</strong> {era.chamberDecorVi}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href={`/simulations/${era.simulationSlug}`}>
                  <AcademyButton variant="gold" size="lg">Thực hiện thí nghiệm của kỷ nguyên này →</AcademyButton>
                </Link>
                <Link href="/history">
                  <AcademyButton variant="secondary" size="lg">Đọc hồ sơ các nhà khoa học</AcademyButton>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <AcademyCard className="p-5 text-[#243447] space-y-3">
                <div className="font-serif font-bold text-lg">Hiện vật &amp; Nhật ký Kỷ nguyên</div>
                <HistoricalInstrumentStage
                  eraId={era.id}
                  accentHex={era.accentHex}
                  eraVi={era.eraVi}
                  yearLabel={era.yearLabel}
                  simulationSlug={era.simulationSlug}
                  stamped={isStamped}
                  stamping={stamping}
                  onStamp={handleStamp}
                />
              </AcademyCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

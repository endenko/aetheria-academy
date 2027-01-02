"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ACADEMY_CHARACTERS } from "@aetheria/animation-engine";
import type { CharacterAnimationState, CharacterId } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard, CharacterAvatar, ParchmentPanel } from "@aetheria/ui";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";

const PROFESSOR_CARDS: Array<{
  id: CharacterId;
  href: string;
  ctaVi: string;
  accentHex: string;
  specialtyVi: string;
}> = [
  { id: "aurelius", href: "/physics", ctaVi: "Thăm Xưởng Vật lý", accentHex: "#A9D9EE", specialtyVi: "Cơ học Newton, Con lắc RK4, Quang học & Mạch điện" },
  { id: "rosalie", href: "/chemistry", ctaVi: "Vào Phòng Hóa học", accentHex: "#F3B8B8", specialtyVi: "Bảng tuần hoàn 118 nguyên tố, Thang pH & Phản ứng ảo" },
  { id: "fibonaccius", href: "/mathematics", ctaVi: "Vào Thư viện Toán", accentHex: "#F6CD91", specialtyVi: "Parabol, Pythagoras, Tích phân Riemann & Hình học 3D" },
  { id: "flora", href: "/biology", ctaVi: "Vào Nhà kính Sinh học", accentHex: "#B8D8B2", specialtyVi: "Tế bào, DNA → Protein, Di truyền Mendel & Hệ sinh thái" },
  { id: "lumi", href: "/tutor", ctaVi: "Trò chuyện cùng Lumi AI", accentHex: "#C9B6E4", specialtyVi: "Gia sư Socratic đọc trực tiếp dữ liệu thí nghiệm chuẩn SI" },
];

const MOOD_STATES: Array<{ state: CharacterAnimationState; label: string }> = [
  { state: "Explaining", label: "Giảng bài" },
  { state: "Discovering", label: "Khám phá" },
  { state: "Thinking", label: "Suy ngẫm" },
  { state: "Celebrating", label: "Chúc mừng" },
  { state: "Pointing", label: "Chỉ điểm" },
  { state: "Reading", label: "Đọc sách" },
  { state: "Writing", label: "Ghi chép" },
  { state: "Surprised", label: "Ngạc nhiên" },
  { state: "Happy", label: "Vui vẻ" },
  { state: "Confused", label: "Thắc mắc" },
  { state: "Encouraging", label: "Cổ vũ" },
  { state: "Flying", label: "Bay lượn" },
  { state: "Sleeping", label: "Nghỉ ngơi" },
  { state: "Idle", label: "Chờ đợi" },
  { state: "Blink", label: "Chớp mắt" },
];

export function AcademyProfessorsShowcase() {
  const [selectedId, setSelectedId] = useState<CharacterId>("aurelius");
  const [mood, setMood] = useState<CharacterAnimationState>("Explaining");
  const [showAllMoods, setShowAllMoods] = useState(false);

  const activeCard = PROFESSOR_CARDS.find((c) => c.id === selectedId) ?? PROFESSOR_CARDS[0];
  const char = ACADEMY_CHARACTERS[selectedId];

  return (
    <ParchmentPanel
      title="Hội đồng Giáo sư & Linh vật Học viện Aetheria"
      subtitle="Chọn từng nhân vật để thử các trạng thái biểu cảm chibi cổ điển và ghé thăm khu nghiên cứu riêng của họ."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Character Selector Roster */}
        <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
          {PROFESSOR_CARDS.map((card) => {
            const info = ACADEMY_CHARACTERS[card.id];
            const active = card.id === selectedId;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setSelectedId(card.id)}
                className={`text-left rounded-2xl p-3 border transition-all flex items-center gap-3 cursor-pointer ${
                  active
                    ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43] shadow-md"
                    : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45 hover:bg-[#FFF8E7]"
                }`}
              >
                <span
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-[#243447]/15"
                  style={{ backgroundColor: card.accentHex }}
                >
                  <CharacterAvatar character={card.id} state={active ? mood : "Idle"} size={40} />
                </span>
                <div className="min-w-0">
                  <div className="font-serif font-bold text-sm truncate">{info.nameVi}</div>
                  <div className={`text-xs truncate ${active ? "text-[#F6CD91]" : "text-[#74513C]"}`}>{info.roleVi}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Spotlight Stage */}
        <div className="lg:col-span-7">
          <AcademyCard className="p-6 sm:p-7 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-2" style={{ backgroundColor: activeCard.accentHex }} />
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div
                className="w-36 h-36 rounded-3xl border-2 border-[#C99A43] flex items-center justify-center shrink-0 shadow-inner"
                style={{ backgroundColor: `${activeCard.accentHex}55` }}
              >
                <CharacterAvatar character={selectedId} state={mood} size={118} />
              </div>
              <div className="space-y-3 text-center sm:text-left">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#8C3B47] bg-[#F4E4C1] px-2.5 py-0.5 rounded-full border border-[#C99A43]/50">
                    <Sparkles className="w-3 h-3" /> {char.roleVi}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#243447] mt-1">{char.nameVi}</h3>
                  <p className="text-xs text-[#74513C] mt-0.5">{activeCard.specialtyVi}</p>
                </div>

                <blockquote className="rounded-2xl bg-[#FFF8E7] border border-[#C99A43]/50 px-4 py-3 font-handwritten text-lg text-[#243447] leading-snug">
                  “{char.sampleQuoteVi}”
                </blockquote>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                  {(showAllMoods ? MOOD_STATES : MOOD_STATES.slice(0, 5)).map((m) => (
                    <button
                      key={m.state}
                      type="button"
                      onClick={() => setMood(m.state)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                        mood === m.state
                          ? "bg-[#426B57] text-[#FFF8E7] border-[#2F4E3E]"
                          : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45 hover:bg-[#F4E4C1]/60"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setShowAllMoods((v) => !v)}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border border-[#C99A43] bg-[#F4E4C1]/65 text-[#8C3B47] cursor-pointer"
                  >
                    {showAllMoods ? "Thu gọn" : "+ Đủ 15 biểu cảm"}
                  </button>
                </div>

                <div className="pt-1">
                  <Link href={activeCard.href}>
                    <AcademyButton variant="primary">
                      {activeCard.ctaVi} <ArrowRight className="w-4 h-4" />
                    </AcademyButton>
                  </Link>
                </div>
              </div>
            </div>
          </AcademyCard>
        </div>
      </div>
    </ParchmentPanel>
  );
}

export function AcademyFaqAccordion({ items }: { items: Array<{ q: string; a: string }> }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <AcademyCard key={item.q} className="overflow-hidden">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#FFF8E7]/70 transition-colors cursor-pointer"
            >
              <span className="font-serif font-bold text-base sm:text-lg text-[#243447]">{item.q}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#8C3B47] shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-1 border-t border-[#C99A43]/30 text-sm sm:text-base text-[#4A433B] leading-relaxed bg-[#FFF8E7]/45">
                {item.a}
              </div>
            )}
          </AcademyCard>
        );
      })}
    </div>
  );
}

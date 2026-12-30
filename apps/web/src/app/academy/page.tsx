"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SIMULATION_CATALOG } from "@aetheria/simulation-core";
import type { SubjectId, UserProfile } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard, CharacterAvatar } from "@aetheria/ui";
import { Sun, Moon, ZoomIn, ZoomOut } from "lucide-react";

interface CampusBuilding {
  id: string;
  nameVi: string;
  roleVi: string;
  href: string;
  x: number;
  y: number;
  color: string;
  subject?: SubjectId;
  lumiNoteVi: string;
}

const BUILDINGS: CampusBuilding[] = [
  { id: "hall", nameVi: "Đại sảnh học viện", roleVi: "Trang chủ học sinh", href: "/dashboard", x: 50, y: 49, color: "#C99A43", lumiNoteVi: "Nơi theo dõi mục tiêu hàng ngày, chuỗi học tập và Khám phá hôm nay!" },
  { id: "tower", nameVi: "Tháp thiên văn", roleVi: "Thiên văn học", href: "/astronomy", x: 18, y: 22, color: "#C9B6E4", subject: "astronomy", lumiNoteVi: "Ngắm Hệ Mặt Trời 3D, 8 pha Mặt Trăng và phóng thử vệ tinh quỹ đạo!" },
  { id: "workshop", nameVi: "Xưởng cơ khí", roleVi: "Vật lý", href: "/physics", x: 24, y: 70, color: "#A9D9EE", subject: "physics", lumiNoteVi: "Thử ngay 45 thí nghiệm từ Ba định luật Newton đến Hiệu ứng quang điện!" },
  { id: "lab", nameVi: "Phòng thí nghiệm", roleVi: "Hóa học", href: "/chemistry", x: 77, y: 69, color: "#F3B8B8", subject: "chemistry", lumiNoteVi: "Kéo thả lọ hóa chất an toàn, đo thang pH và lắp ghép phân tử 3D!" },
  { id: "library", nameVi: "Thư viện hoàng gia", roleVi: "Toán học & Công thức", href: "/mathematics", x: 79, y: 24, color: "#F6CD91", subject: "mathematics", lumiNoteVi: "Xoay 8 khối Hình học 3D Three.js, kéo tam giác Pythagoras và đồ thị!" },
  { id: "greenhouse", nameVi: "Nhà kính", roleVi: "Sinh học", href: "/biology", x: 50, y: 82, color: "#B8D8B2", subject: "biology", lumiNoteVi: "Chạm vào từng bào quan tế bào, chuỗi DNA và lai đậu Mendel!" },
  { id: "museum", nameVi: "Bảo tàng khoa học", roleVi: "Lịch sử khoa học", href: "/history", x: 49, y: 17, color: "#F4E4C1", lumiNoteVi: "Du hành qua 6 kỷ nguyên và gặp gỡ hồ sơ 31 nhà khoa học vĩ đại!" },
  { id: "exam", nameVi: "Phòng khảo thí", roleVi: "Bài tập & Kiểm tra", href: "/practice", x: 14, y: 47, color: "#E8B4A0", lumiNoteVi: "Chinh phục ngân hàng 1.050+ câu hỏi xác định và 6 bộ đề tự chấm!" },
  { id: "research", nameVi: "Phòng nghiên cứu", roleVi: "Thí nghiệm cá nhân", href: "/experiments", x: 86, y: 46, color: "#D4E2D4", lumiNoteVi: "Xem lại bảng số liệu thí nghiệm em đã lưu và xuất báo cáo CSV!" },
  { id: "professor", nameVi: "Phòng giáo sư", roleVi: "Trợ lý Lumi AI", href: "/tutor", x: 64, y: 42, color: "#C9B6E4", lumiNoteVi: "Hỏi Lumi bất kỳ thắc mắc nào — luôn tính toán xác định chuẩn SI!" },
];

function BuildingMiniIcon({ id }: { id: string }) {
  switch (id) {
    case "tower":
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M 7 15 A 7 7 0 0 1 21 15 Z" fill="#243447" />
          <line x1="17" y1="10" x2="24" y2="5" stroke="#8C3B47" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="8" y="15" width="12" height="10" fill="#243447" rx="1" />
          <circle cx="14" cy="20" r="2" fill="#F6CD91" />
        </svg>
      );
    case "workshop":
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="14" cy="14" r="7" fill="none" stroke="#243447" strokeWidth="3.5" strokeDasharray="3 2" />
          <circle cx="14" cy="14" r="3" fill="#8C3B47" />
        </svg>
      );
    case "lab":
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M 11 5 L 17 5 L 17 11 L 23 22 L 5 22 L 11 11 Z" fill="#FFF8E7" stroke="#243447" strokeWidth="2" />
          <path d="M 8 17 L 20 17 L 22 21 L 6 21 Z" fill="#8C3B47" />
        </svg>
      );
    case "library":
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
          <polygon points="4,11 14,4 24,11" fill="#243447" />
          <rect x="6" y="12" width="3" height="11" fill="#243447" />
          <rect x="12.5" y="12" width="3" height="11" fill="#243447" />
          <rect x="19" y="12" width="3" height="11" fill="#243447" />
          <rect x="4" y="23" width="20" height="2.5" fill="#74513C" />
        </svg>
      );
    case "greenhouse":
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M 5 23 L 5 13 A 9 9 0 0 1 23 13 L 23 23 Z" fill="#FFF8E7" stroke="#243447" strokeWidth="2" />
          <path d="M 14 22 L 14 11 M 14 17 Q 19 15 19 12 M 14 15 Q 9 13 9 11" stroke="#426B57" strokeWidth="2" fill="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
          <polygon points="4,12 14,4 24,12" fill="#8C3B47" />
          <rect x="6" y="12" width="16" height="12" rx="1.5" fill="#243447" />
          <rect x="11.5" y="16" width="5" height="8" rx="2" fill="#F6CD91" />
        </svg>
      );
  }
}

export default function AcademyMapPage() {
  const [nightMode, setNightMode] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [hovered, setHovered] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d?.user) setProfile(d.user);
      })
      .catch(() => {});
  }, []);

  const hoveredBuilding = BUILDINGS.find((b) => b.id === hovered) ?? BUILDINGS[0];
  const completedSet = new Set(profile?.completedSimulations ?? []);

  const getProgressBadge = (b: CampusBuilding): string | null => {
    if (!b.subject) return null;
    const allInSubject = SIMULATION_CATALOG.filter((s) => s.subject === b.subject);
    const doneCount = allInSubject.filter((s) => completedSet.has(s.slug)).length;
    return `${doneCount}/${allInSubject.length}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Bản đồ Khuôn viên Aetheria Academy</h1>
          <p className="text-[#5A4636] mt-1">
            Di chuột để Cú Lumi bay tới dẫn đường và nhấp vào từng tòa nhà cổ điển để bước vào phòng thí nghiệm.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <AcademyButton variant="secondary" onClick={() => setNightMode((n) => !n)}>
            {nightMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            {nightMode ? "Chế độ Ban ngày" : "Chế độ Đêm sao"}
          </AcademyButton>
          <AcademyButton variant="ghost" onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))} aria-label="Thu nhỏ bản đồ">
            <ZoomOut className="w-4 h-4" />
          </AcademyButton>
          <AcademyButton variant="ghost" onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.15).toFixed(2))))} aria-label="Phóng to bản đồ">
            <ZoomIn className="w-4 h-4" />
          </AcademyButton>
        </div>
      </div>

      {/* Interactive Illustrated Campus Canvas */}
      <div
        className={`relative rounded-3xl border-2 border-[#C99A43] overflow-hidden min-h-[480px] transition-colors duration-500 ${
          nightMode
            ? "bg-gradient-to-b from-[#162231] via-[#22344A] to-[#1D352B]"
            : "bg-gradient-to-b from-[#DCEEF7] via-[#F4E4C1] to-[#C8DFC2]"
        }`}
      >
        <div
          className="relative w-full h-[480px] transition-transform duration-300"
          style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
        >
          {/* Illustrated European Academy Scenery: hills, river, arched bridge, fountain plaza, trees & night sky */}
          <svg viewBox="0 0 1000 480" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            {/* Distant rolling hills */}
            <path
              d="M 0 210 Q 190 135 420 185 T 820 165 Q 920 155 1000 185 L 1000 480 L 0 480 Z"
              fill={nightMode ? "#1A3229" : "#D3E3C8"}
              fillOpacity={nightMode ? "0.7" : "0.65"}
            />
            <path
              d="M 0 320 Q 260 270 540 315 T 1000 295 L 1000 480 L 0 480 Z"
              fill={nightMode ? "#172A24" : "#BBD5B5"}
              fillOpacity="0.6"
            />
            {/* Sun or Crescent Moon + Constellations */}
            {nightMode ? (
              <g>
                <circle cx="88" cy="56" r="22" fill="#F6CD91" opacity="0.92" />
                <circle cx="96" cy="50" r="19" fill="#182536" />
                <polyline points="260,36 310,64 368,42 420,66" fill="none" stroke="#F6CD91" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 3" />
              </g>
            ) : (
              <g>
                <circle cx="88" cy="56" r="26" fill="#F6CD91" opacity="0.85" />
                <circle cx="88" cy="56" r="36" fill="#F6CD91" opacity="0.2" />
              </g>
            )}
            {/* Winding Campus River & Stone Bridge */}
            <path
              d="M 0 412 Q 210 375 355 425 T 730 432 Q 870 405 1000 438"
              fill="none"
              stroke={nightMode ? "#2D5270" : "#7CB5D2"}
              strokeWidth="26"
              strokeOpacity="0.72"
              strokeLinecap="round"
            />
            <path
              d="M 465 414 Q 500 396 535 414"
              fill="none"
              stroke="#C99A43"
              strokeWidth="9"
              strokeLinecap="round"
            />
            {/* Park Trees scattered gracefully */}
            {[
              [82, 195], [108, 210], [340, 145], [648, 140], [886, 178],
              [915, 195], [118, 365], [375, 378], [645, 385], [888, 355],
            ].map(([tx, ty], ti) => (
              <g key={ti} transform={`translate(${tx}, ${ty})`}>
                <rect x="-2" y="8" width="4" height="10" fill="#74513C" />
                <circle cx="0" cy="4" r="11" fill={nightMode ? "#254C3B" : "#4E7F64"} fillOpacity="0.85" />
                <circle cx="-5" cy="7" r="7" fill={nightMode ? "#2D5A47" : "#629478"} fillOpacity="0.8" />
              </g>
            ))}
            {/* Courtyard central plaza & stone fountain */}
            <circle cx="500" cy="235" r="82" fill="#FFF8E7" fillOpacity={nightMode ? "0.1" : "0.52"} stroke="#C99A43" strokeWidth="3" strokeDasharray="8 6" />
            <circle cx="500" cy="235" r="24" fill="#A9D9EE" fillOpacity={nightMode ? "0.25" : "0.55"} stroke="#C99A43" strokeWidth="2" />
            {/* Cobblestone avenues radiating from Grand Hall */}
            <path d="M 180 110 Q 500 235 790 115" fill="none" stroke="#C99A43" strokeWidth="6" strokeDasharray="10 8" strokeOpacity="0.72" />
            <path d="M 240 330 Q 500 235 770 330" fill="none" stroke="#C99A43" strokeWidth="6" strokeDasharray="10 8" strokeOpacity="0.72" />
            <path d="M 490 85 L 500 390" fill="none" stroke="#C99A43" strokeWidth="6" strokeDasharray="10 8" strokeOpacity="0.72" />
            <path d="M 140 225 L 860 222" fill="none" stroke="#C99A43" strokeWidth="4.5" strokeDasharray="8 8" strokeOpacity="0.52" />
            {/* Decorative brass compass rose in bottom-right corner */}
            <g transform="translate(935, 425)" opacity="0.65">
              <circle cx="0" cy="0" r="24" fill={nightMode ? "#172333" : "#FFF8E7"} fillOpacity="0.75" stroke={nightMode ? "#F6CD91" : "#74513C"} strokeWidth="1.5" />
              <polygon points="0,-21 5,-4 0,-8 -5,-4" fill="#8C3B47" />
              <polygon points="0,21 5,4 0,8 -5,4" fill={nightMode ? "#FFF8E7" : "#243447"} />
              <text x="-4" y="-26" fontSize="9.5" fontWeight="bold" fill={nightMode ? "#F6CD91" : "#243447"}>B</text>
            </g>
            {nightMode &&
              Array.from({ length: 34 }).map((_, i) => (
                <circle key={i} cx={40 + ((i * 83) % 920)} cy={16 + ((i * 37) % 150)} r={i % 3 === 0 ? 2.2 : 1.5} fill="#FFF8E7" className="animate-twinkle" />
              ))}
          </svg>

          {BUILDINGS.map((b) => {
            const badge = getProgressBadge(b);
            return (
              <Link
                key={b.id}
                href={b.href}
                onMouseEnter={() => setHovered(b.id)}
                onFocus={() => setHovered(b.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ left: `${b.x}%`, top: `${b.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
              >
                <div
                  style={{ backgroundColor: b.color }}
                  className={`rounded-2xl border-2 border-[#243447] px-3 py-2 shadow-lg transition-all duration-150 flex items-center gap-2 ${
                    hovered === b.id ? "scale-110 ring-4 ring-[#FFF8E7]/80 z-20" : "hover:scale-105"
                  }`}
                >
                  <BuildingMiniIcon id={b.id} />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-serif font-bold text-xs sm:text-sm text-[#243447] whitespace-nowrap">{b.nameVi}</span>
                      {badge && (
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#243447] text-[#F6CD91]">
                          {badge}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#282622]/85 whitespace-nowrap">{b.roleVi}</div>
                  </div>
                </div>
              </Link>
            );
          })}

          {/* Lumi glides smoothly above the roof of the hovered building (never overlaps title text) */}
          <div
            className="absolute pointer-events-none transition-all duration-500 ease-out z-30 -translate-x-1/2 -translate-y-full hidden sm:block"
            style={{
              left: `${Math.max(12, Math.min(88, hoveredBuilding.x))}%`,
              top: `${Math.max(14, hoveredBuilding.y - 6)}%`,
            }}
          >
            <CharacterAvatar character="lumi" state="Flying" size={56} />
          </div>
        </div>

        {/* Live Lumi Guide Footer Strip inside Campus */}
        <div className="bg-[#243447]/95 text-[#FFF8E7] px-5 py-3 border-t border-[#C99A43]/60 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div>
            <span className="font-mono text-[#F6CD91] font-bold mr-2">✦ {hoveredBuilding.nameVi}:</span>
            <span>{hoveredBuilding.lumiNoteVi}</span>
          </div>
          <Link href={hoveredBuilding.href} className="font-semibold text-[#F6CD91] underline whitespace-nowrap">
            Bước vào ngay →
          </Link>
        </div>
      </div>

      {/* Accessible List-Based Navigation */}
      <div>
        <h2 className="font-serif text-xl font-bold text-[#243447] mb-3">Danh sách truy cập nhanh (Hỗ trợ bàn phím & trình đọc màn hình)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {BUILDINGS.map((b) => {
            const badge = getProgressBadge(b);
            return (
              <Link key={b.id} href={b.href}>
                <AcademyCard className="p-3.5 hover:border-[#243447] transition-colors h-full flex items-start justify-between gap-2">
                  <div>
                    <div className="font-serif font-bold text-sm text-[#243447]">{b.nameVi}</div>
                    <div className="text-xs text-[#74513C] mt-0.5">{b.roleVi}</div>
                  </div>
                  {badge && <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#F4E4C1] text-[#243447]">{badge}</span>}
                </AcademyCard>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

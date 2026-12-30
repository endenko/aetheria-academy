"use client";
import React, { useState } from "react";
import Link from "next/link";
import { AcademyButton, AcademyCard, CharacterAvatar } from "@aetheria/ui";
import { Sun, Moon, ZoomIn, ZoomOut } from "lucide-react";

const BUILDINGS = [
  { id: "hall", nameVi: "Đại sảnh học viện", roleVi: "Trang chủ học sinh", href: "/dashboard", x: 50, y: 50, color: "#C99A43" },
  { id: "tower", nameVi: "Tháp thiên văn", roleVi: "Thiên văn học", href: "/astronomy", x: 18, y: 24, color: "#C9B6E4" },
  { id: "workshop", nameVi: "Xưởng cơ khí", roleVi: "Vật lý", href: "/physics", x: 24, y: 68, color: "#A9D9EE" },
  { id: "lab", nameVi: "Phòng thí nghiệm", roleVi: "Hóa học", href: "/chemistry", x: 78, y: 66, color: "#F3B8B8" },
  { id: "library", nameVi: "Thư viện hoàng gia", roleVi: "Toán học & Công thức", href: "/mathematics", x: 78, y: 25, color: "#F6CD91" },
  { id: "greenhouse", nameVi: "Nhà kính", roleVi: "Sinh học", href: "/biology", x: 50, y: 80, color: "#B8D8B2" },
  { id: "museum", nameVi: "Bảo tàng khoa học", roleVi: "Lịch sử khoa học", href: "/history", x: 48, y: 18, color: "#F4E4C1" },
  { id: "exam", nameVi: "Phòng khảo thí", roleVi: "Bài tập & Kiểm tra", href: "/practice", x: 14, y: 48, color: "#E8B4A0" },
  { id: "research", nameVi: "Phòng nghiên cứu", roleVi: "Thí nghiệm cá nhân", href: "/experiments", x: 86, y: 46, color: "#D4E2D4" },
  { id: "professor", nameVi: "Phòng giáo sư", roleVi: "Trợ lý Lumi AI", href: "/tutor", x: 65, y: 44, color: "#C9B6E4" },
];

export default function AcademyMapPage() {
  const [nightMode, setNightMode] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Bản đồ Khuôn viên Aetheria Academy</h1>
          <p className="text-[#5A4636] mt-1">Nhấp vào từng tòa nhà để bước vào không gian thí nghiệm, hoặc dùng danh sách truy cập nhanh bên dưới.</p>
        </div>
        <div className="flex items-center gap-2">
          <AcademyButton variant="secondary" onClick={() => setNightMode((n) => !n)}>
            {nightMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            {nightMode ? "Chế độ Ban ngày" : "Chế độ Đêm sao"}
          </AcademyButton>
          <AcademyButton variant="ghost" onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))} aria-label="Thu nhỏ bản đồ">
            <ZoomOut className="w-4 h-4" />
          </AcademyButton>
          <AcademyButton variant="ghost" onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.15).toFixed(2))))} aria-label="Phóng to bản đồ">
            <ZoomIn className="w-4 h-4" />
          </AcademyButton>
        </div>
      </div>

      {/* Interactive Illustrated Campus Canvas */}
      <div
        className={`relative rounded-3xl border-2 border-[#C99A43] overflow-hidden min-h-[460px] transition-colors duration-500 ${
          nightMode
            ? "bg-gradient-to-b from-[#162231] via-[#22344A] to-[#1D352B]"
            : "bg-gradient-to-b from-[#DCEEF7] via-[#F4E4C1] to-[#C8DFC2]"
        }`}
      >
        <div
          className="relative w-full h-[460px] transition-transform duration-300"
          style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
        >
          {/* Decorative cobblestone paths */}
          <svg viewBox="0 0 1000 460" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            <path d="M 180 110 Q 500 230 780 115" fill="none" stroke="#C99A43" strokeWidth="6" strokeDasharray="10 8" strokeOpacity="0.65" />
            <path d="M 240 310 Q 500 230 780 305" fill="none" stroke="#C99A43" strokeWidth="6" strokeDasharray="10 8" strokeOpacity="0.65" />
            <path d="M 490 85 L 500 370" fill="none" stroke="#C99A43" strokeWidth="6" strokeDasharray="10 8" strokeOpacity="0.65" />
            {nightMode &&
              Array.from({ length: 24 }).map((_, i) => (
                <circle key={i} cx={40 + ((i * 83) % 920)} cy={18 + ((i * 37) % 140)} r="2" fill="#FFF8E7" opacity="0.8" />
              ))}
          </svg>

          {BUILDINGS.map((b) => (
            <Link
              key={b.id}
              href={b.href}
              onMouseEnter={() => setHovered(b.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
            >
              <div
                style={{ backgroundColor: b.color }}
                className={`rounded-2xl border-2 border-[#243447] px-3.5 py-2 shadow-lg transition-transform duration-150 ${
                  hovered === b.id ? "scale-110 ring-4 ring-[#FFF8E7]/70" : "hover:scale-105"
                }`}
              >
                <div className="font-serif font-bold text-xs sm:text-sm text-[#243447] whitespace-nowrap">{b.nameVi}</div>
                <div className="text-[11px] text-[#282622]/85 whitespace-nowrap">{b.roleVi}</div>
              </div>
            </Link>
          ))}

          {/* Lumi flying across campus */}
          <div className="absolute bottom-3 left-4 pointer-events-none">
            <CharacterAvatar character="lumi" state="Flying" size={70} />
          </div>
        </div>
      </div>

      {/* Accessible List-Based Navigation */}
      <div>
        <h2 className="font-serif text-xl font-bold text-[#243447] mb-3">Danh sách truy cập nhanh (Hỗ trợ bàn phím & trình đọc màn hình)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {BUILDINGS.map((b) => (
            <Link key={b.id} href={b.href}>
              <AcademyCard className="p-3.5 hover:border-[#243447] transition-colors h-full">
                <div className="font-serif font-bold text-sm text-[#243447]">{b.nameVi}</div>
                <div className="text-xs text-[#74513C] mt-0.5">{b.roleVi}</div>
              </AcademyCard>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

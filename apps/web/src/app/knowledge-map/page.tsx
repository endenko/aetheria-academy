"use client";
import React, { useState } from "react";
import Link from "next/link";
import { EDUCATIONAL_CONCEPT_GRAPH } from "@aetheria/educational-content";
import { SUBJECT_THEMES } from "@aetheria/design-system";
import type { SubjectId } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard } from "@aetheria/ui";
import { Compass, Search } from "lucide-react";

const SUBJECT_LIST: SubjectId[] = ["physics", "chemistry", "mathematics", "biology", "astronomy"];

export default function KnowledgeMapPage() {
  const [selectedId, setSelectedId] = useState("dinh-luat-2-newton");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [trail, setTrail] = useState<string[]>(["dinh-luat-2-newton"]);

  const selectNode = (id: string) => {
    setSelectedId(id);
    setTrail((prev) => {
      const idx = prev.indexOf(id);
      if (idx >= 0) return prev.slice(0, idx + 1);
      return [...prev.slice(-5), id];
    });
  };

  const nodes = EDUCATIONAL_CONCEPT_GRAPH.filter((n) => {
    if (subjectFilter !== "all" && n.subject !== subjectFilter) return false;
    if (query.trim() && !`${n.titleVi} ${n.summaryVi}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });
  const active = EDUCATIONAL_CONCEPT_GRAPH.find((n) => n.id === selectedId) ?? EDUCATIONAL_CONCEPT_GRAPH[0];
  const neighbors = active.relatedIds
    .map((id) => EDUCATIONAL_CONCEPT_GRAPH.find((n) => n.id === id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="rounded-3xl observatory-night text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4 shadow-xl">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F6CD91] mb-1">
            <Compass className="w-4 h-4" /> Đồ thị Chòm sao Tri thức Liên môn
          </div>
          <h1 className="font-serif text-3xl font-bold">Bản đồ Tri thức Khoa học Liên môn</h1>
          <p className="text-sm text-[#F4E4C1]/85 mt-1">
            Nhấp vào từng nút kiến thức để xoay đồ thị mạng lưới liên kết giữa Vật lý, Hóa học, Toán học, Sinh học và Thiên văn học.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-4 h-4 text-[#74513C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm khái niệm..."
              aria-label="Tìm khái niệm trên bản đồ tri thức"
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#C99A43] bg-[#FFFDF7] text-[#243447] text-sm"
            />
          </div>
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="Lọc khái niệm theo môn học"
            className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] text-[#243447] px-3 py-2 text-sm"
          >
            <option value="all">Tất cả ({EDUCATIONAL_CONCEPT_GRAPH.length})</option>
            {SUBJECT_LIST.map((s) => (
              <option key={s} value={s}>{SUBJECT_THEMES[s].nameVi}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Exploration Trail Breadcrumb + Subject Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/50 px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono font-bold text-[#74513C]">Đường khám phá:</span>
          {trail.map((tid, idx) => {
            const tn = EDUCATIONAL_CONCEPT_GRAPH.find((n) => n.id === tid);
            if (!tn) return null;
            return (
              <React.Fragment key={tid}>
                {idx > 0 && <span className="text-[#C99A43]">→</span>}
                <button
                  type="button"
                  onClick={() => selectNode(tid)}
                  className={`px-2 py-0.5 rounded-lg font-semibold cursor-pointer ${
                    tid === active.id ? "bg-[#243447] text-[#F6CD91]" : "bg-[#F4E4C1]/65 text-[#243447] hover:bg-[#F4E4C1]"
                  }`}
                >
                  {tn.titleVi}
                </button>
              </React.Fragment>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {SUBJECT_LIST.map((s) => (
            <span key={s} className="inline-flex items-center gap-1 text-[11px] text-[#5A4636]">
              <span className="w-2.5 h-2.5 rounded-full border border-[#243447]/30" style={{ backgroundColor: SUBJECT_THEMES[s].accentHex }} />
              {SUBJECT_THEMES[s].nameVi}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Concept Graph SVG + Filterable Nodes */}
        <AcademyCard className="lg:col-span-7 p-5 space-y-5">
          <div className="rounded-2xl observatory-night border border-[#C99A43]/75 p-3 shadow-inner">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#F6CD91] px-2 pb-1">
              <span>ĐỒ THỊ MẠNG LƯỚI TRI THỨC TRỰC QUAN</span>
              <span>{neighbors.length} liên kết trực tiếp</span>
            </div>
            <svg viewBox="0 0 540 260" className="w-full h-auto block" role="img" aria-label={`Đồ thị liên kết của khái niệm ${active.titleVi}`}>
              {/* Celestial constellation twinkling starfield */}
              {[
                { cx: 42, cy: 36, r: 1.4, delay: "0s" },
                { cx: 112, cy: 24, r: 1.1, delay: "0.9s" },
                { cx: 492, cy: 32, r: 1.5, delay: "0.4s" },
                { cx: 446, cy: 228, r: 1.3, delay: "1.6s" },
                { cx: 74, cy: 224, r: 1.2, delay: "2.1s" },
                { cx: 508, cy: 142, r: 1.4, delay: "1.2s" },
                { cx: 28, cy: 138, r: 1.1, delay: "0.6s" },
                { cx: 215, cy: 22, r: 1.0, delay: "1.8s" },
                { cx: 342, cy: 238, r: 1.2, delay: "0.3s" },
              ].map((star, idx) => (
                <circle
                  key={idx}
                  cx={star.cx}
                  cy={star.cy}
                  r={star.r}
                  fill="#F6CD91"
                  className="animate-twinkle"
                  style={{ animationDelay: star.delay }}
                />
              ))}

              {/* Celestial constellation orbit rings */}
              <ellipse cx="270" cy="130" rx="178" ry="88" fill="none" stroke="#C99A43" strokeOpacity="0.26" strokeDasharray="4 5" />
              <circle cx="270" cy="130" r="96" fill="none" stroke="#F6CD91" strokeOpacity="0.14" />
              <circle cx="270" cy="130" r="64" fill="#C99A43" fillOpacity="0.06" />

              {neighbors.map((nb, idx) => {
                const angle = (idx / Math.max(1, neighbors.length)) * Math.PI * 2 - Math.PI / 2;
                const nx = 270 + Math.cos(angle) * 178;
                const ny = 130 + Math.sin(angle) * 88;
                const nbTheme = SUBJECT_THEMES[nb.subject];
                return (
                  <g key={nb.id} onClick={() => selectNode(nb.id)} className="cursor-pointer group">
                    <line
                      x1="270"
                      y1="130"
                      x2={nx}
                      y2={ny}
                      stroke="#F6CD91"
                      strokeWidth="2.2"
                      strokeDasharray="6 4"
                      strokeOpacity="0.88"
                      className="animate-dash-flow"
                    />
                    <rect
                      x={nx - 70}
                      y={ny - 22}
                      width="140"
                      height="44"
                      rx="15"
                      fill={nbTheme.accentHex}
                      fillOpacity="0.2"
                    />
                    <rect
                      x={nx - 66}
                      y={ny - 18}
                      width="132"
                      height="36"
                      rx="12"
                      fill={nbTheme.accentHex}
                      stroke="#FFF8E7"
                      strokeWidth="1.8"
                    />
                    <text x={nx} y={ny + 4} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#243447">
                      {nb.titleVi.length > 20 ? `${nb.titleVi.slice(0, 18)}…` : nb.titleVi}
                    </text>
                  </g>
                );
              })}
              {/* Center Active Node with subtle brass halo */}
              <g>
                <rect x="176" y="95" width="188" height="70" rx="22" fill="#C99A43" fillOpacity="0.16" />
                <rect x="180" y="99" width="180" height="62" rx="18" fill="#C99A43" fillOpacity="0.24" />
                <rect x="184" y="104" width="172" height="52" rx="16" fill="#243447" stroke="#C99A43" strokeWidth="3" />
                <text x="270" y="127" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FFF8E7">
                  {active.titleVi.length > 22 ? `${active.titleVi.slice(0, 20)}…` : active.titleVi}
                </text>
                <text x="270" y="144" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F6CD91">
                  {SUBJECT_THEMES[active.subject].nameVi} · Lớp {active.grade}
                </text>
              </g>
            </svg>
          </div>

          <div>
            <div className="text-xs font-mono text-[#74513C] mb-3">
              Đang hiển thị {nodes.length} khái niệm — nhấp để xoay chòm sao:
            </div>
            <div className="flex flex-wrap gap-2">
              {nodes.map((node) => {
                const isSelected = node.id === active.id;
                const isNeighbor = active.relatedIds.includes(node.id);
                const theme = SUBJECT_THEMES[node.subject];
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => selectNode(node.id)}
                    style={{ backgroundColor: isSelected ? "#243447" : theme.accentHex }}
                    className={`px-3 py-2 rounded-2xl text-xs sm:text-sm font-semibold border-2 transition-all cursor-pointer ${
                      isSelected
                        ? "text-[#FFF8E7] border-[#C99A43] scale-105 shadow-md"
                        : isNeighbor
                        ? "text-[#243447] border-[#8C3B47] ring-2 ring-[#8C3B47]/30"
                        : "text-[#243447] border-transparent opacity-80 hover:opacity-100"
                    }`}
                  >
                    {node.titleVi} <span className="text-[11px] font-mono opacity-75">· L{node.grade}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </AcademyCard>

        {/* Active Concept Inspector */}
        <AcademyCard className="lg:col-span-5 p-6 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-mono font-bold text-[#243447]" style={{ backgroundColor: SUBJECT_THEMES[active.subject].accentHex }}>
            {SUBJECT_THEMES[active.subject].nameVi} · Lớp {active.grade}
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#243447]">{active.titleVi}</h2>
          <p className="text-sm text-[#282622] leading-relaxed">{active.summaryVi}</p>

          <div className="flex flex-wrap gap-2">
            {active.simulationSlug && (
              <Link href={`/simulations/${active.simulationSlug}`}>
                <AcademyButton variant="primary">Mở Mô phỏng</AcademyButton>
              </Link>
            )}
            {active.lessonSlug && (
              <Link href={`/lessons/${active.lessonSlug}`}>
                <AcademyButton variant="secondary">Mở Bài học</AcademyButton>
              </Link>
            )}
            {active.formulaSlug && (
              <Link href={`/formulas/${active.formulaSlug}`}>
                <AcademyButton variant="gold">Mở Công thức</AcademyButton>
              </Link>
            )}
          </div>

          <div className="pt-3 border-t border-[#C99A43]/30">
            <div className="text-xs font-bold text-[#74513C] mb-2">Kiến thức liên kết trực tiếp ({neighbors.length}):</div>
            <div className="flex flex-wrap gap-2">
              {neighbors.map((nb) => (
                <button
                  key={nb.id}
                  type="button"
                  onClick={() => selectNode(nb.id)}
                  className="px-3 py-1.5 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/60 text-xs font-semibold text-[#243447] hover:bg-[#F4E4C1] cursor-pointer"
                >
                  → {nb.titleVi}
                </button>
              ))}
            </div>
          </div>
        </AcademyCard>
      </div>
    </div>
  );
}

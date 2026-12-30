"use client";
import React, { useState } from "react";
import Link from "next/link";
import { EDUCATIONAL_CONCEPT_GRAPH } from "@aetheria/educational-content";
import { SUBJECT_THEMES } from "@aetheria/design-system";
import { AcademyButton, AcademyCard } from "@aetheria/ui";

export default function KnowledgeMapPage() {
  const [selectedId, setSelectedId] = useState("dinh-luat-2-newton");
  const [subjectFilter, setSubjectFilter] = useState("all");

  const nodes = EDUCATIONAL_CONCEPT_GRAPH.filter(
    (n) => subjectFilter === "all" || n.subject === subjectFilter
  );
  const active = EDUCATIONAL_CONCEPT_GRAPH.find((n) => n.id === selectedId) ?? EDUCATIONAL_CONCEPT_GRAPH[0];
  const neighbors = active.relatedIds
    .map((id) => EDUCATIONAL_CONCEPT_GRAPH.find((n) => n.id === id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Bản đồ Tri thức Khoa học Liên môn</h1>
          <p className="text-[#5A4636] mt-1">
            Khám phá mạng lưới liên kết giữa Vật lý, Hóa học, Toán học, Sinh học và Thiên văn học (dữ liệu đồ thị độc lập không cần Graphify khi chạy).
          </p>
        </div>
        <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm">
          <option value="all">Tất cả môn học ({EDUCATIONAL_CONCEPT_GRAPH.length} khái niệm)</option>
          <option value="physics">Vật lý</option>
          <option value="chemistry">Hóa học</option>
          <option value="mathematics">Toán học</option>
          <option value="biology">Sinh học</option>
          <option value="astronomy">Thiên văn học</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Concept Graph Nodes */}
        <AcademyCard className="lg:col-span-7 p-5">
          <div className="text-xs font-mono text-[#74513C] mb-3">Nhấp vào một khái niệm để làm nổi bật mọi kiến thức liên quan:</div>
          <div className="flex flex-wrap gap-2.5">
            {nodes.map((node) => {
              const isSelected = node.id === active.id;
              const isNeighbor = active.relatedIds.includes(node.id);
              const theme = SUBJECT_THEMES[node.subject];
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  style={{ backgroundColor: isSelected ? "#243447" : theme.accentHex }}
                  className={`px-3.5 py-2.5 rounded-2xl text-sm font-semibold border-2 transition-all cursor-pointer ${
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
        </AcademyCard>

        {/* Active Concept Inspector */}
        <AcademyCard className="lg:col-span-5 p-6 space-y-4">
          <div className="text-xs font-mono font-bold text-[#8C3B47]">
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
                  onClick={() => setSelectedId(nb.id)}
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

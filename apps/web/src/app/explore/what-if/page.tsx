"use client";
import React, { useState } from "react";
import Link from "next/link";
import { WHAT_IF_SCENARIOS } from "@aetheria/educational-content";
import { AcademyButton, CharacterDialogue, ParchmentPanel } from "@aetheria/ui";

export default function WhatIfPage() {
  const [selectedId, setSelectedId] = useState(WHAT_IF_SCENARIOS[0].id);
  const active = WHAT_IF_SCENARIOS.find((s) => s.id === selectedId) ?? WHAT_IF_SCENARIOS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="text-xs font-mono font-bold text-[#6D5694] bg-[#C9B6E4]/35 px-3 py-1 rounded-full">
          CHẾ ĐỘ ĐẶC BIỆT 01 — WHAT IF?
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#243447] mt-2">Điều gì sẽ xảy ra nếu ta thay đổi quy luật tự nhiên?</h1>
        <p className="text-[#5A4636] mt-1">Thử các giả định táo bạo, quan sát hệ quả định lượng và hiểu rõ giới hạn của từng mô hình khoa học.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {WHAT_IF_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => setSelectedId(sc.id)}
            className={`text-left rounded-2xl border-2 p-5 transition-all cursor-pointer ${
              selectedId === sc.id ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45 hover:border-[#243447]"
            }`}
          >
            <span className="text-xs font-mono opacity-80">{sc.categoryVi}</span>
            <h2 className="font-serif font-bold text-lg mt-1">{sc.titleVi}</h2>
          </button>
        ))}
      </div>

      <ParchmentPanel title={active.titleVi} subtitle={`Lĩnh vực: ${active.categoryVi}`}>
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/60 p-5 space-y-2">
            <div className="font-serif font-bold text-lg text-[#426B57]">Hệ quả mô phỏng định lượng:</div>
            <p className="text-base text-[#282622] leading-relaxed">{active.phenomenonVi}</p>
            <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs">
              {Object.entries(active.presetParams).map(([k, v]) => (
                <span key={k} className="px-2.5 py-1 rounded-lg bg-[#243447] text-[#F6CD91]">{k} = {String(v)}</span>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#8C3B47]/10 border border-[#8C3B47]/40 p-4 text-sm text-[#8C3B47]">
            <strong>Giới hạn của mô hình:</strong> {active.modelLimitVi}
          </div>

          <Link href={`/simulations/${active.simulationSlug}`}>
            <AcademyButton variant="primary" size="lg">
              Mở phòng thí nghiệm & Tự tay thử giả định này →
            </AcademyButton>
          </Link>
        </div>
      </ParchmentPanel>

      <CharacterDialogue
        character="lumi"
        state="Discovering"
        message="Đặt câu hỏi 'Điều gì sẽ xảy ra nếu...' chính là khởi đầu của các thí nghiệm tư tưởng vĩ đại của Galileo và Einstein!"
      />
    </div>
  );
}

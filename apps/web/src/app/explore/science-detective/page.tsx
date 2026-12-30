"use client";
import React, { useState } from "react";
import { SCIENCE_DETECTIVE_CASES } from "@aetheria/educational-content";
import { AcademyButton, AcademyCard, CharacterDialogue } from "@aetheria/ui";
import { CheckCircle2, Search } from "lucide-react";

export default function ScienceDetectivePage() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [repaired, setRepaired] = useState(false);

  const cur = SCIENCE_DETECTIVE_CASES[caseIdx];
  const isCorrect = picked === cur.correctIndex;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="text-xs font-mono font-bold text-[#243447] bg-[#A9D9EE]/50 px-3 py-1 rounded-full">
          CHẾ ĐỘ ĐẶC BIỆT 04 — SCIENCE DETECTIVE
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#243447] mt-2">Thám Tử Khoa Học — Truy Tìm Lỗi Mô Phỏng</h1>
        <p className="text-[#5A4636] mt-1">Một số mô phỏng đang bị cài lỗi vật lý/hóa học cố ý. Em hãy quan sát hiện tượng bất thường, giải thích và vá lại công thức cho đúng!</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SCIENCE_DETECTIVE_CASES.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => { setCaseIdx(idx); setPicked(null); setRepaired(false); }}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
              caseIdx === idx ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
            }`}
          >
            {c.titleVi}
          </button>
        ))}
      </div>

      <AcademyCard className="p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-[#8C3B47] font-bold">
          <Search className="w-4 h-4" /> HIỆN TRƯỜNG MÔ PHỎNG ĐANG CHẠY
        </div>
        <h2 className="font-serif text-2xl font-bold text-[#243447]">{cur.titleVi}</h2>
        <p className="text-base text-[#282622] bg-[#FFF8E7] border border-[#C99A43]/50 rounded-2xl p-4 leading-relaxed">
          {cur.sceneSummaryVi}
        </p>

        {/* Visual comparison of buggy vs repaired */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          <div className="rounded-xl bg-[#8C3B47]/12 border border-[#8C3B47]/50 p-3.5">
            <div className="font-bold text-[#8C3B47] mb-1">Mô hình đang bị lỗi:</div>
            <div>{cur.buggyFormula}</div>
          </div>
          <div className={`rounded-xl border p-3.5 ${repaired ? "bg-[#426B57]/15 border-[#426B57]" : "bg-[#F4E4C1]/40 border-[#C99A43]/40"}`}>
            <div className="font-bold text-[#2E5240] mb-1">Mô hình sau khi Thám tử sửa lỗi:</div>
            <div>{repaired ? cur.fixedFormula : "Chưa sửa — hãy tìm ra nguyên nhân bên dưới!"}</div>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <div className="font-serif font-bold text-[#243447]">{cur.questionVi}</div>
          {cur.options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPicked(idx)}
              className={`w-full text-left p-3.5 rounded-xl border text-sm font-medium cursor-pointer ${
                picked === idx
                  ? idx === cur.correctIndex
                    ? "bg-[#426B57]/20 border-[#426B57] text-[#243447]"
                    : "bg-[#8C3B47]/15 border-[#8C3B47]"
                  : "bg-[#FFFDF7] border-[#C99A43]/45 hover:bg-[#FFF8E7]"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {picked !== null && (
          <div className="space-y-3">
            <p className={`text-sm font-semibold ${isCorrect ? "text-[#2E5240]" : "text-[#8C3B47]"}`}>
              {isCorrect ? `✓ Phá án chính xác (+${cur.xpReward} XP)! ` : "Chưa đúng nguyên nhân gốc. Gợi ý: "}
              {cur.explanationVi}
            </p>
            {isCorrect && !repaired && (
              <AcademyButton
                variant="primary"
                onClick={() => {
                  setRepaired(true);
                  fetch("/api/profile", {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ awardActivityKey: `detective:${cur.id}`, xpAmount: cur.xpReward }),
                  }).catch(() => {});
                }}
              >
                <CheckCircle2 className="w-4 h-4" /> Áp dụng bản vá sửa lại mô hình khoa học!
              </AcademyButton>
            )}
          </div>
        )}
      </AcademyCard>

      <CharacterDialogue character="aurelius" state={repaired ? "Celebrating" : "Thinking"} message={repaired ? "Tuyệt vời! Mô phỏng đã tuân thủ đúng định luật tự nhiên trở lại." : "Một nhà khoa học thực thụ luôn biết nghi ngờ khi kết quả mô phỏng mâu thuẫn với định luật bảo toàn!"} />
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { AcademyButton, MathFormula } from "@aetheria/ui";
import { CheckCircle2, Play, Sparkles, Stamp } from "lucide-react";

interface ScienceDetectiveChamberProps {
  caseId: string;
  repaired: boolean;
  buggyFormula: string;
  fixedFormula: string;
}

const CASE_KATEX: Record<string, { buggy: string; fixed: string }> = {
  "case-vacuum-fall": {
    buggy: String.raw`a = g \cdot \min\!\left(1,\; \frac{m}{0.5}\right)`,
    fixed: String.raw`a = g \approx 9.81\;\text{m/s}^2,\quad h(t) = \frac{1}{2}gt^2`,
  },
  "case-friction-reverse": {
    buggy: String.raw`v_{t+1} = v_t - \mu g \Delta t \;\;(\text{no } v=0 \text{ clamp})`,
    fixed: String.raw`\vec{F}_{ms} = -\mu N \frac{\vec{v}}{|\vec{v}|}\;\;(\vec{v} \neq \vec{0}),\quad v=0 \Rightarrow F_{ms}=0`,
  },
  "case-water-molar": {
    buggy: String.raw`M(\text{HO}) = 1 + 16 = 17\;\text{g/mol}`,
    fixed: String.raw`M(\text{H}_2\text{O}) = 2 \times 1 + 16 = 18\;\text{g/mol}`,
  },
};

export function ScienceDetectiveEvidenceChamber({
  caseId,
  repaired,
  buggyFormula,
  fixedFormula,
}: ScienceDetectiveChamberProps) {
  const [progress, setProgress] = useState(0);
  const [slowMo, setSlowMo] = useState(false);
  const [runSeq, setRunSeq] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let startTime = 0;
    const durationMs = slowMo ? 4200 : 2100;
    setProgress(0);

    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const next = Math.min(1, elapsed / durationMs);
      setProgress(next);
      if (next < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [caseId, repaired, slowMo, runSeq]);

  const katexPair = CASE_KATEX[caseId];
  const tQuad = progress * progress;

  const renderBuggyVisual = () => {
    if (caseId === "case-vacuum-fall") {
      const leadY = 34 + tQuad * 102;
      const featherY = 34 + progress * 38;
      return (
        <svg viewBox="0 0 260 170" className="w-full h-auto" role="img" aria-label="Mô phỏng lỗi rơi trong chân không">
          <rect x="0" y="0" width="260" height="170" rx="14" fill="#FFF5F5" />
          <path d="M55 24 Q130 8 205 24 L205 145 L55 145 Z" fill="#E6F2F8" stroke="#8C3B47" strokeWidth="2.5" />
          <rect x="44" y="145" width="172" height="14" rx="4" fill="#74513C" />
          <circle cx="95" cy="40" r="14" fill="#FFF8E7" stroke="#243447" strokeWidth="1.5" />
          <text x="82" y="43" fontSize="8" fontWeight="bold" fill="#243447">0 atm</text>
          <circle cx="105" cy={leadY} r="10" fill="#243447" />
          <text x="90" y={Math.min(142, leadY + 20)} fontSize="9" fill="#243447">Bi chì (m lớn)</text>
          <g transform={`translate(162, ${featherY})`}>
            <ellipse cx="0" cy="0" rx="12" ry="5" fill="#F4E4C1" stroke="#8C3B47" strokeWidth="1.5" transform="rotate(-18)" />
            <line x1="-10" y1="3" x2="11" y2="-3" stroke="#74513C" strokeWidth="1.2" />
          </g>
          <text x="142" y={Math.min(142, featherY + 19)} fontSize="9" fill="#8C3B47">Lông rơi chậm!</text>
          <text x="14" y="165" fontSize="9.5" fontWeight="bold" fill="#8C3B47">
            LỖI: Hai vật rơi lệch dù đã hút hết không khí
          </text>
        </svg>
      );
    }

    if (caseId === "case-friction-reverse") {
      // Cart goes forward (0 -> 0.5), hits 0, then reverses backward (0.5 -> 1)
      const xPos =
        progress <= 0.5
          ? 28 + Math.sin((progress / 0.5) * (Math.PI / 2)) * 165
          : 193 - Math.pow((progress - 0.5) / 0.5, 1.4) * 110;
      const reversing = progress > 0.52;
      return (
        <svg viewBox="0 0 260 170" className="w-full h-auto" role="img" aria-label="Mô phỏng lỗi ma sát đảo chiều">
          <rect x="0" y="0" width="260" height="170" rx="14" fill="#FFF5F5" />
          <rect x="14" y="118" width="232" height="18" rx="4" fill="#C99A43" opacity="0.35" />
          <line x1="14" y1="118" x2="246" y2="118" stroke="#74513C" strokeWidth="2.5" />
          <g transform={`translate(${xPos}, 84)`}>
            <rect x="0" y="0" width="44" height="24" rx="5" fill="#8C3B47" />
            <circle cx="10" cy="28" r="6" fill="#243447" />
            <circle cx="34" cy="28" r="6" fill="#243447" />
            {reversing ? (
              <path d="M-4 12 L-28 12 M-22 7 L-28 12 L-22 17" stroke="#8C3B47" strokeWidth="2.5" fill="none" />
            ) : (
              <path d="M48 12 L70 12 M64 7 L70 12 L64 17" stroke="#243447" strokeWidth="2" fill="none" />
            )}
          </g>
          <text x="16" y="34" fontSize="10.5" fontWeight="bold" fill={reversing ? "#8C3B47" : "#243447"}>
            {reversing ? "BẤT THƯỜNG: v < 0 (Xe tự chạy lùi!)" : "Xe trượt sang phải đang giảm tốc..."}
          </text>
          <text x="14" y="158" fontSize="9.5" fontWeight="bold" fill="#8C3B47">
            LỖI: Ma sát vẫn trừ vận tốc sau khi xe đã dừng
          </text>
        </svg>
      );
    }

    // case-water-molar
    return (
      <svg viewBox="0 0 260 170" className="w-full h-auto" role="img" aria-label="Mô phỏng lỗi phân tử nước HO 17 g/mol">
        <rect x="0" y="0" width="260" height="170" rx="14" fill="#FFF5F5" />
        <line x1="130" y1="36" x2="130" y2="132" stroke="#74513C" strokeWidth="4" />
        <rect x="92" y="132" width="76" height="10" rx="4" fill="#74513C" />
        <g transform="rotate(-11 130 58)">
          <line x1="56" y1="58" x2="204" y2="58" stroke="#243447" strokeWidth="3.5" />
          <g transform="translate(64, 86)">
            <circle cx="-12" cy="0" r="14" fill="#8C3B47" />
            <text x="-17" y="4" fontSize="10" fontWeight="bold" fill="#FFF8E7">O</text>
            <circle cx="10" cy="-2" r="8" fill="#F4E4C1" stroke="#243447" strokeWidth="1.5" />
            <text x="7" y="1" fontSize="8" fontWeight="bold" fill="#243447">H</text>
          </g>
          <rect x="174" y="74" width="46" height="24" rx="5" fill="#C99A43" />
          <text x="181" y="89" fontSize="10" fontWeight="bold" fill="#243447">18 g</text>
        </g>
        <text x="20" y="24" fontSize="10.5" fontWeight="bold" fill="#8C3B47">
          Cân nghiêng lệch: HO = 17 g/mol ≠ 18 g/mol
        </text>
        <text x="14" y="160" fontSize="9.5" fontWeight="bold" fill="#8C3B47">
          LỖI: Đếm thiếu 1 nguyên tử Hydro (chỉ có HO)
        </text>
      </svg>
    );
  };

  const renderFixedVisual = () => {
    if (!repaired) {
      return (
        <div className="h-full min-h-[168px] rounded-[14px] border-2 border-dashed border-[#C99A43]/60 bg-[#F4E4C1]/30 flex flex-col items-center justify-center p-4 text-center space-y-2">
          <Sparkles className="w-6 h-6 text-[#C99A43]" />
          <div className="font-serif font-bold text-sm text-[#243447]">Bản vá chuẩn đang niêm phong</div>
          <p className="text-xs text-[#5A4636]">
            Hãy quan sát hiện trường lỗi bên trái rồi chọn đúng nguyên nhân bên dưới để kích hoạt mô hình chuẩn!
          </p>
        </div>
      );
    }

    if (caseId === "case-vacuum-fall") {
      const y = 34 + tQuad * 102;
      return (
        <svg viewBox="0 0 260 170" className="w-full h-auto" role="img" aria-label="Mô phỏng chuẩn rơi đồng thời trong chân không">
          <rect x="0" y="0" width="260" height="170" rx="14" fill="#EEF8F2" />
          <path d="M55 24 Q130 8 205 24 L205 145 L55 145 Z" fill="#E6F2F8" stroke="#426B57" strokeWidth="2.5" />
          <rect x="44" y="145" width="172" height="14" rx="4" fill="#74513C" />
          <line x1="72" y1={y} x2="188" y2={y} stroke="#C99A43" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="105" cy={y} r="10" fill="#243447" />
          <g transform={`translate(162, ${y})`}>
            <ellipse cx="0" cy="0" rx="12" ry="5" fill="#F4E4C1" stroke="#426B57" strokeWidth="1.5" transform="rotate(-18)" />
            <line x1="-10" y1="3" x2="11" y2="-3" stroke="#74513C" strokeWidth="1.2" />
          </g>
          <text x="14" y="165" fontSize="9.5" fontWeight="bold" fill="#2E5240">
            CHUẨN: Bi chì & lông chim chạm đáy cùng lúc (a = g)
          </text>
        </svg>
      );
    }

    if (caseId === "case-friction-reverse") {
      const eased = Math.sin(Math.min(1, progress / 0.65) * (Math.PI / 2));
      const xPos = 28 + eased * 165;
      const stopped = progress >= 0.65;
      return (
        <svg viewBox="0 0 260 170" className="w-full h-auto" role="img" aria-label="Mô phỏng chuẩn xe dừng hẳn khi ma sát triệt tiêu vận tốc">
          <rect x="0" y="0" width="260" height="170" rx="14" fill="#EEF8F2" />
          <rect x="14" y="118" width="232" height="18" rx="4" fill="#426B57" opacity="0.25" />
          <line x1="14" y1="118" x2="246" y2="118" stroke="#426B57" strokeWidth="2.5" />
          <g transform={`translate(${xPos}, 84)`}>
            <rect x="0" y="0" width="44" height="24" rx="5" fill="#426B57" />
            <circle cx="10" cy="28" r="6" fill="#243447" />
            <circle cx="34" cy="28" r="6" fill="#243447" />
          </g>
          <text x="16" y="34" fontSize="10.5" fontWeight="bold" fill="#2E5240">
            {stopped ? "v = 0.00 m/s · F_ms = 0 N (Đứng yên ổn định)" : "Xe giảm tốc đều do lực ma sát cản..."}
          </text>
          <text x="14" y="158" fontSize="9.5" fontWeight="bold" fill="#2E5240">
            CHUẨN: Ma sát nghỉ giữ xe đứng yên, không tự lùi
          </text>
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 260 170" className="w-full h-auto" role="img" aria-label="Mô phỏng chuẩn phân tử H2O cân bằng 18 g/mol">
        <rect x="0" y="0" width="260" height="170" rx="14" fill="#EEF8F2" />
        <line x1="130" y1="36" x2="130" y2="132" stroke="#74513C" strokeWidth="4" />
        <rect x="92" y="132" width="76" height="10" rx="4" fill="#74513C" />
        <line x1="56" y1="58" x2="204" y2="58" stroke="#243447" strokeWidth="3.5" />
        <g transform="translate(72, 86)">
          <circle cx="0" cy="-4" r="14" fill="#8C3B47" />
          <text x="-5" y="0" fontSize="10" fontWeight="bold" fill="#FFF8E7">O</text>
          <circle cx="-16" cy="11" r="8" fill="#FFF8E7" stroke="#426B57" strokeWidth="1.5" />
          <text x="-19" y="14" fontSize="8" fontWeight="bold" fill="#243447">H</text>
          <circle cx="16" cy="11" r="8" fill="#FFF8E7" stroke="#426B57" strokeWidth="1.5" />
          <text x="13" y="14" fontSize="8" fontWeight="bold" fill="#243447">H</text>
        </g>
        <rect x="174" y="74" width="46" height="24" rx="5" fill="#C99A43" />
        <text x="181" y="89" fontSize="10" fontWeight="bold" fill="#243447">18 g</text>
        <text x="20" y="24" fontSize="10.5" fontWeight="bold" fill="#2E5240">
          Thăng bằng chuẩn: H₂O (104.5°) = 18 g/mol
        </text>
        <text x="14" y="160" fontSize="9.5" fontWeight="bold" fill="#2E5240">
          CHUẨN: 2 nguyên tử H + 1 nguyên tử O = 18 g/mol
        </text>
      </svg>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-mono font-bold text-[#243447]">
          HIỆN TRƯỜNG THÍ NGHIỆM TRỰC QUAN (ĐỐI CHIẾU LỖI VS BẢN VÁ)
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSlowMo((v) => !v)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono border cursor-pointer ${
              slowMo ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/60"
            }`}
          >
            {slowMo ? "Quay chậm 0.5x: BẬT" : "Tốc độ 1x"}
          </button>
          <AcademyButton variant="secondary" size="md" onClick={() => setRunSeq((n) => n + 1)}>
            <Play className="w-3.5 h-3.5" /> Chạy lại đối chiếu
          </AcademyButton>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="rounded-2xl border-2 border-[#8C3B47]/55 bg-[#FFFDF9] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono font-bold text-[#8C3B47]">
            <span>MÔ HÌNH ĐANG LỖI (BUG)</span>
            <span>{Math.round(progress * 100)}%</span>
          </div>
          {renderBuggyVisual()}
          <div className="rounded-xl bg-[#8C3B47]/10 px-3 py-2 text-xs text-[#243447]">
            {katexPair ? <MathFormula latex={katexPair.buggy} /> : <span className="font-mono">{buggyFormula}</span>}
          </div>
        </div>

        <div
          className={`rounded-2xl border-2 p-3 space-y-2 ${
            repaired ? "border-[#426B57] bg-[#F4FBF6]" : "border-[#C99A43]/50 bg-[#FFFDF9]"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono font-bold text-[#2E5240]">
            <span>MÔ HÌNH SAU KHI VÁ LỖI</span>
            <span>{repaired ? "ĐÃ MỞ KHÓA" : "CHỜ CHẨN ĐOÁN"}</span>
          </div>
          {renderFixedVisual()}
          <div className="rounded-xl bg-[#426B57]/10 px-3 py-2 text-xs text-[#243447]">
            {repaired ? (
              katexPair ? (
                <MathFormula latex={katexPair.fixed} />
              ) : (
                <span className="font-mono">{fixedFormula}</span>
              )
            ) : (
              <span className="font-mono text-[#74513C]">Chưa sửa — hãy chọn giả thuyết đúng bên dưới!</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface ReverseTargetGaugeProps {
  missionId: string;
  output: number;
  targetOutput: number;
  tolerance: number;
  outputUnit: string;
  paramLabelVi: string;
  formulaHint: string;
  success: boolean;
}

const REVERSE_KATEX: Record<string, string> = {
  "rev-100m": String.raw`s = v_0 t + \frac{1}{2}at^2 \;\Rightarrow\; a = \frac{2s}{t^2}\;\;(v_0 = 0,\; t = 10\;\text{s})`,
  "rev-pendulum-2s": String.raw`T = 2\pi\sqrt{\frac{l}{g}} \;\Rightarrow\; l = g\left(\frac{T}{2\pi}\right)^2`,
  "rev-parabola": String.raw`y = a(x - 2)^2 + 1 \;\Rightarrow\; a = \frac{y - 1}{(x - 2)^2}`,
  "rev-velocity": String.raw`v = \frac{F}{m}\cdot t \;\Rightarrow\; F = \frac{m \cdot v}{t}\;\;(m = 4\;\text{kg},\; t = 5\;\text{s})`,
};

export function ReverseTargetGauge({
  missionId,
  output,
  targetOutput,
  tolerance,
  outputUnit,
  paramLabelVi,
  formulaHint,
  success,
}: ReverseTargetGaugeProps) {
  const halfSpan = Math.max(tolerance * 6, Math.abs(targetOutput) * 0.45, Math.abs(output - targetOutput) * 1.25, 5);
  const scaleMin = Math.floor((targetOutput - halfSpan) * 10) / 10;
  const scaleMax = Math.ceil((targetOutput + halfSpan) * 10) / 10;
  const span = Math.max(0.001, scaleMax - scaleMin);

  const toX = (val: number) => {
    const ratio = (val - scaleMin) / span;
    return 36 + Math.max(0, Math.min(1, ratio)) * 528;
  };

  const zoneLeftX = toX(targetOutput - tolerance);
  const zoneRightX = toX(targetOutput + tolerance);
  const targetX = toX(targetOutput);
  const currentX = toX(output);
  const diff = output - targetOutput;
  const absDiff = Math.abs(diff);

  return (
    <div className="rounded-2xl border-2 border-[#C99A43]/60 bg-[#FFFDF9] p-4 space-y-3" data-testid="reverse-target-gauge">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="font-bold text-[#243447]">THƯỚC ĐO ĐỘ LỆCH MỤC TIÊU</span>
        <span className={`px-2.5 py-1 rounded-full font-bold ${success ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#8C3B47]/15 text-[#8C3B47]"}`}>
          {success
            ? "Đã khóa trúng mục tiêu!"
            : `${diff < 0 ? "Đang thiếu" : "Đang vượt"} ${absDiff.toFixed(2)} ${outputUnit} (${paramLabelVi})`}
        </span>
      </div>

      <svg viewBox="0 0 600 96" className="w-full h-auto block" role="img" aria-label="Thước đo sai số thí nghiệm ngược">
        <rect x="36" y="42" width="528" height="14" rx="7" fill="#EAE2D0" stroke="#74513C" strokeWidth="1" />
        {/* Green tolerance zone */}
        <rect
          x={zoneLeftX}
          y="38"
          width={Math.max(8, zoneRightX - zoneLeftX)}
          height="22"
          rx="5"
          fill="#426B57"
          opacity="0.32"
          stroke="#426B57"
          strokeWidth="1.5"
        />
        {/* Exact target line */}
        <line x1={targetX} y1="30" x2={targetX} y2="66" stroke="#2E5240" strokeWidth="2.5" strokeDasharray="3 2" />
        <text x={targetX} y="82" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#2E5240">
          Đích: {targetOutput} {outputUnit}
        </text>

        {/* Scale min/max labels */}
        <text x="36" y="82" textAnchor="start" fontSize="9.5" fill="#74513C">
          {scaleMin} {outputUnit}
        </text>
        <text x="564" y="82" textAnchor="end" fontSize="9.5" fill="#74513C">
          {scaleMax} {outputUnit}
        </text>

        {/* Current needle */}
        <g transform={`translate(${currentX}, 49)`}>
          <polygon points="-7,-18 7,-18 0,-6" fill={success ? "#426B57" : "#C99A43"} stroke="#243447" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="8" fill={success ? "#426B57" : "#243447"} stroke="#F6CD91" strokeWidth="2.5" />
          <text x="0" y="-23" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={success ? "#2E5240" : "#8C3B47"}>
            {output} {outputUnit}
          </text>
        </g>
      </svg>

      {REVERSE_KATEX[missionId] && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F4E4C1]/45 px-3.5 py-2 text-xs text-[#243447]">
          <MathFormula latex={REVERSE_KATEX[missionId]} />
          <span className="font-mono text-[#74513C]">{formulaHint}</span>
        </div>
      )}
    </div>
  );
}

interface HistoricalInstrumentStageProps {
  eraId: string;
  accentHex: string;
  eraVi: string;
  yearLabel: string;
  simulationSlug: string;
  stamped: boolean;
  stamping: boolean;
  onStamp: () => void;
}

function EraInstrumentSvg({ eraId, accentHex }: { eraId: string; accentHex: string }) {
  switch (eraId) {
    case "ancient-greece":
      return (
        <svg viewBox="0 0 240 150" className="w-full h-auto" role="img" aria-label="Dụng cụ đo lực đẩy Archimedes và đòn bẩy">
          <rect x="10" y="10" width="220" height="130" rx="14" fill="#FFFDF7" stroke={accentHex} strokeWidth="2" />
          {/* Displacement beaker */}
          <path d="M52 44 L52 118 L108 118 L108 44" fill="#A9D9EE" fillOpacity="0.45" stroke="#243447" strokeWidth="2.5" />
          <path d="M54 74 Q80 68 106 74 L106 116 L54 116 Z" fill="#A9D9EE" />
          <polygon points="80,68 70,84 90,84" fill="#C99A43" stroke="#74513C" strokeWidth="1.5" />
          {/* Lever */}
          <polygon points="168,118 156,100 180,100" fill={accentHex} />
          <line x1="126" y1="106" x2="212" y2="88" stroke="#74513C" strokeWidth="4" strokeLinecap="round" />
          <rect x="130" y="88" width="16" height="16" rx="2" fill="#C99A43" />
          <circle cx="204" cy="78" r="10" fill="#8C3B47" />
        </svg>
      );
    case "seventeenth-century":
      return (
        <svg viewBox="0 0 240 150" className="w-full h-auto" role="img" aria-label="Kính thiên văn đồng và con lắc Galileo">
          <rect x="10" y="10" width="220" height="130" rx="14" fill="#FFFDF7" stroke={accentHex} strokeWidth="2" />
          {/* Brass telescope */}
          <g transform="rotate(-22 96 76)">
            <rect x="46" y="66" width="92" height="16" rx="4" fill="#C99A43" stroke="#74513C" strokeWidth="2" />
            <rect x="134" y="63" width="22" height="22" rx="3" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
          </g>
          <line x1="94" y1="82" x2="76" y2="124" stroke="#74513C" strokeWidth="3" />
          <line x1="94" y1="82" x2="112" y2="124" stroke="#74513C" strokeWidth="3" />
          {/* Pendulum */}
          <line x1="184" y1="26" x2="168" y2="96" stroke="#243447" strokeWidth="2" />
          <circle cx="168" cy="100" r="12" fill={accentHex} stroke="#C99A43" strokeWidth="2" />
        </svg>
      );
    case "newton-1687":
      return (
        <svg viewBox="0 0 240 150" className="w-full h-auto" role="img" aria-label="Lăng kính quang học và quả táo Newton">
          <rect x="10" y="10" width="220" height="130" rx="14" fill="#FFFDF7" stroke={accentHex} strokeWidth="2" />
          {/* Sunlight prism */}
          <line x1="28" y1="78" x2="92" y2="70" stroke="#F6CD91" strokeWidth="3.5" />
          <polygon points="108,36 74,104 142,104" fill="#A9D9EE" fillOpacity="0.45" stroke="#243447" strokeWidth="2.5" />
          <line x1="125" y1="70" x2="210" y2="54" stroke="#8C3B47" strokeWidth="2.5" />
          <line x1="126" y1="74" x2="210" y2="72" stroke="#C99A43" strokeWidth="2.5" />
          <line x1="128" y1="78" x2="210" y2="90" stroke="#426B57" strokeWidth="2.5" />
          <line x1="130" y1="82" x2="210" y2="108" stroke="#243447" strokeWidth="2.5" />
          {/* Falling apple */}
          <circle cx="52" cy="112" r="11" fill="#8C3B47" />
          <path d="M52 98 Q56 92 60 95" stroke="#426B57" strokeWidth="2.5" fill="none" />
        </svg>
      );
    case "nineteenth-century":
      return (
        <svg viewBox="0 0 240 150" className="w-full h-auto" role="img" aria-label="Cuộn dây đồng và điện kế Faraday Ohm">
          <rect x="10" y="10" width="220" height="130" rx="14" fill="#FFFDF7" stroke={accentHex} strokeWidth="2" />
          {/* Galvanometer dial */}
          <circle cx="78" cy="76" r="32" fill="#FFF8E7" stroke="#243447" strokeWidth="3" />
          <line x1="78" y1="76" x2="96" y2="58" stroke="#8C3B47" strokeWidth="2.5" strokeLinecap="round" />
          <text x="68" y="96" fontSize="10" fontWeight="bold" fill="#243447">I (A)</text>
          {/* Copper coil */}
          <rect x="136" y="54" width="66" height="44" rx="8" fill="#C99A43" fillOpacity="0.25" stroke="#C99A43" strokeWidth="2.5" />
          {[148, 160, 172, 184, 194].map((x) => (
            <line key={x} x1={x} y1="54" x2={x} y2="98" stroke="#74513C" strokeWidth="3" />
          ))}
        </svg>
      );
    case "mendeleev-1869":
      return (
        <svg viewBox="0 0 240 150" className="w-full h-auto" role="img" aria-label="Bộ thẻ nguyên tố tuần hoàn Mendeleev">
          <rect x="10" y="10" width="220" height="130" rx="14" fill="#FFFDF7" stroke={accentHex} strokeWidth="2" />
          {[
            { x: 32, y: 30, sym: "H", num: "1" },
            { x: 76, y: 30, sym: "Li", num: "3" },
            { x: 120, y: 30, sym: "C", num: "6" },
            { x: 164, y: 30, sym: "O", num: "8" },
            { x: 32, y: 80, sym: "Na", num: "11" },
            { x: 76, y: 80, sym: "?", num: "32" },
            { x: 120, y: 80, sym: "Fe", num: "26" },
            { x: 164, y: 80, sym: "Au", num: "79" },
          ].map((c) => (
            <g key={c.num} transform={`translate(${c.x}, ${c.y})`}>
              <rect width="38" height="42" rx="6" fill={c.sym === "?" ? "#F3B8B8" : "#F4E4C1"} stroke={accentHex} strokeWidth="1.5" />
              <text x="6" y="13" fontSize="8" fill="#74513C">{c.num}</text>
              <text x="19" y="30" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#243447">{c.sym}</text>
            </g>
          ))}
        </svg>
      );
    case "twentieth-century":
      return (
        <svg viewBox="0 0 240 150" className="w-full h-auto" role="img" aria-label="Ống chân không hiệu ứng quang điện Einstein">
          <rect x="10" y="10" width="220" height="130" rx="14" fill="#FFFDF7" stroke={accentHex} strokeWidth="2" />
          <ellipse cx="122" cy="76" rx="76" ry="38" fill="#E8E1F2" fillOpacity="0.5" stroke="#5B4582" strokeWidth="2.5" />
          {/* Cathode & anode */}
          <rect x="74" y="54" width="10" height="44" rx="3" fill="#243447" />
          <rect x="158" y="54" width="10" height="44" rx="3" fill="#C99A43" />
          {/* Photons arriving */}
          <path d="M24 34 Q42 26 52 40 T72 56" fill="none" stroke="#C99A43" strokeWidth="2.5" />
          {/* Electrons jumping */}
          {[62, 76, 90].map((ey, i) => (
            <circle key={ey} cx={102 + i * 18} cy={ey} r="4.5" fill="#5B4582" />
          ))}
          <text x="26" y="28" fontSize="9.5" fontWeight="bold" fill="#5B4582">hν → e⁻</text>
        </svg>
      );
    default:
      // space-age
      return (
        <svg viewBox="0 0 240 150" className="w-full h-auto" role="img" aria-label="Mô hình quỹ đạo hành tinh và vệ tinh">
          <rect x="10" y="10" width="220" height="130" rx="14" fill="#1E2C3E" stroke="#C99A43" strokeWidth="2" />
          <ellipse cx="120" cy="76" rx="78" ry="34" fill="none" stroke="#C99A43" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="92" cy="76" r="18" fill="#F6CD91" />
          <circle cx="176" cy="52" r="9" fill="#A9D9EE" />
          {/* Satellite */}
          <rect x="172" y="96" width="12" height="8" fill="#FFF8E7" />
          <rect x="160" y="98" width="10" height="4" fill="#C99A43" />
          <rect x="186" y="98" width="10" height="4" fill="#C99A43" />
        </svg>
      );
  }
}

export function HistoricalInstrumentStage({
  eraId,
  accentHex,
  eraVi,
  yearLabel,
  simulationSlug,
  stamped,
  stamping,
  onStamp,
}: HistoricalInstrumentStageProps) {
  return (
    <div className="space-y-3" data-testid="time-machine-instrument">
      <EraInstrumentSvg eraId={eraId} accentHex={accentHex} />
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono opacity-85">
        <span>Hiện vật: {eraVi} ({yearLabel})</span>
        <span>Mã mô phỏng: <strong>{simulationSlug}</strong></span>
      </div>
      <button
        type="button"
        disabled={stamped || stamping}
        onClick={onStamp}
        className={`w-full min-h-[44px] rounded-2xl px-4 py-2.5 text-sm font-semibold border-2 flex items-center justify-center gap-2 transition-all cursor-pointer ${
          stamped
            ? "bg-[#426B57] text-[#FFF8E7] border-[#426B57]"
            : "bg-[#243447] text-[#F6CD91] border-[#C99A43] hover:brightness-110"
        }`}
      >
        {stamped ? (
          <>
            <CheckCircle2 className="w-4 h-4" /> Đã đóng dấu Kỷ nguyên (+15 XP)
          </>
        ) : stamping ? (
          "Đang ghi dấu nhật ký..."
        ) : (
          <>
            <Stamp className="w-4 h-4" /> Ghi dấu Khám phá Kỷ nguyên này (+15 XP)
          </>
        )}
      </button>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import type { FormulaDefinition } from "@aetheria/shared-types";

interface FormulaPhenomenonStageProps {
  formula: FormulaDefinition;
  values: Record<string, number>;
  solveFor: string;
  resultValue: number | null;
  selectedSymbol: string | null;
}

export function FormulaPhenomenonStage({
  formula,
  values,
  solveFor,
  resultValue,
  selectedSymbol,
}: FormulaPhenomenonStageProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (!document.hidden) {
        setPhase((now - start) / 1000);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [formula.slug]);

  const getVal = (sym: string, fallback: number): number => {
    if (sym === solveFor && resultValue !== null && Number.isFinite(resultValue)) return resultValue;
    const v = values[sym];
    return typeof v === "number" && Number.isFinite(v) ? v : fallback;
  };

  const slug = formula.slug.toLowerCase();
  const isPendulum = slug.includes("pendulum") || slug.includes("con-lac");
  const isWave = slug.includes("wave") || slug.includes("song") || slug.includes("harmonic") || slug.includes("refraction") || slug.includes("snell") || slug.includes("slit");
  const isCircuit = slug.includes("ohm") || slug.includes("power") || slug.includes("electric") || slug.includes("current") || slug.includes("voltage");
  const isChem = formula.subject === "chemistry";
  const isAstro = formula.subject === "astronomy" || slug.includes("gravit") || slug.includes("kepler") || slug.includes("orbit");
  const isMath = formula.subject === "mathematics";

  const renderVisual = () => {
    if (isPendulum) {
      const l = Math.max(0.2, Math.min(3.5, getVal("l", 1)));
      const g = Math.max(1, Math.min(25, getVal("g", 9.81)));
      const omega = Math.sqrt(g / l);
      const angle = 0.42 * Math.cos(omega * phase);
      const rodPx = 56 + ((l - 0.2) / 3.3) * 86;
      const bx = 180 + Math.sin(angle) * rodPx;
      const by = 22 + Math.cos(angle) * rodPx;
      const hlLen = selectedSymbol === "l";
      return (
        <svg viewBox="0 0 360 185" className="w-full h-auto block" role="img" aria-label="Minh họa dao động con lắc phản ứng trực tiếp theo công thức">
          <rect x="0" y="0" width="360" height="185" rx="14" fill="#182536" />
          <line x1="90" y1="22" x2="270" y2="22" stroke="#C99A43" strokeWidth="4" strokeLinecap="round" />
          <line x1="180" y1="22" x2="180" y2="165" stroke="#FFF8E7" strokeOpacity="0.2" strokeDasharray="4 4" />
          <line x1="180" y1="22" x2={bx} y2={by} stroke={hlLen ? "#F6CD91" : "#FFF8E7"} strokeWidth={hlLen ? 3.5 : 2.5} />
          <circle cx={bx} cy={by} r="13" fill="#C99A43" stroke="#FFF8E7" strokeWidth="2" />
          <text x="16" y="172" fill="#A9D9EE" fontSize="10" fontFamily="monospace">
            l = {l.toFixed(2)} m · g = {g.toFixed(2)} m/s² · ω = {omega.toFixed(2)} rad/s
          </text>
        </svg>
      );
    }

    if (isCircuit) {
      const u = Math.abs(getVal("U", getVal("V", 12)));
      const r = Math.max(0.5, Math.abs(getVal("R", 6)));
      const curr = solveFor === "I" && resultValue !== null ? Math.abs(resultValue) : u / r;
      const brightness = Math.min(1, curr / 4);
      const electronSpeed = Math.min(8, 0.8 + curr * 1.4);
      return (
        <svg viewBox="0 0 360 185" className="w-full h-auto block" role="img" aria-label="Minh họa mạch điện & dòng electron theo định luật Ohm">
          <rect x="0" y="0" width="360" height="185" rx="14" fill="#182536" />
          <rect x="64" y="38" width="232" height="106" rx="16" fill="none" stroke="#C99A43" strokeWidth="3.5" />
          {/* Flowing electrons */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const frac = ((phase * 0.25 * electronSpeed + i / 6) % 1 + 1) % 1;
            const ex = 64 + frac * 232;
            const ey = i % 2 === 0 ? 38 : 144;
            return <circle key={i} cx={ex} cy={ey} r="4" fill="#A9D9EE" />;
          })}
          {/* Bulb glow */}
          <circle cx="180" cy="38" r={24 + brightness * 14} fill="#F6CD91" opacity={0.15 + brightness * 0.55} />
          <circle cx="180" cy="38" r="14" fill={brightness > 0.1 ? "#F6CD91" : "#4A5568"} stroke="#FFF8E7" strokeWidth="2" />
          {/* Resistor & Voltage badges */}
          <rect x="136" y="132" width="88" height="24" rx="6" fill="#243447" stroke="#A9D9EE" strokeWidth="2" />
          <text x="180" y="148" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontFamily="monospace">
            U={u.toFixed(1)}V · R={r.toFixed(1)}Ω
          </text>
          <text x="180" y="175" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace">
            Dòng điện tức thời I = {curr.toFixed(2)} A (Đèn sáng {Math.round(brightness * 100)}%)
          </text>
        </svg>
      );
    }

    if (isWave) {
      const freq = Math.max(0.5, Math.min(8, getVal("f", getVal("k", 2))));
      const amp = Math.max(10, Math.min(46, Math.abs(getVal("A", getVal("h", 28)))));
      const wavePts = Array.from({ length: 64 })
        .map((_, i) => {
          const px = 22 + i * 5;
          const py = 90 - Math.sin(i * 0.28 * (0.6 + freq * 0.25) - phase * 4.5) * Math.min(48, amp);
          return `${px},${py.toFixed(1)}`;
        })
        .join(" ");
      return (
        <svg viewBox="0 0 360 185" className="w-full h-auto block" role="img" aria-label="Minh họa sóng cơ và dao động lan truyền">
          <rect x="0" y="0" width="360" height="185" rx="14" fill="#182536" />
          <line x1="20" y1="90" x2="340" y2="90" stroke="#FFF8E7" strokeOpacity="0.25" strokeDasharray="4 4" />
          <polyline points={wavePts} fill="none" stroke="#A9D9EE" strokeWidth="3.5" strokeLinecap="round" />
          <text x="180" y="170" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace">
            Dao động &amp; sóng đang truyền · Tần số điều chỉnh f ≈ {freq.toFixed(2)} Hz
          </text>
        </svg>
      );
    }

    if (isChem) {
      const ph = Math.max(0, Math.min(14, getVal("pH", 7)));
      const col = ph < 4 ? "#D94E4E" : ph < 6.5 ? "#E8993E" : ph <= 7.5 ? "#4CAF50" : ph < 11 ? "#3B82F6" : "#7E57C2";
      const tempFactor = Math.min(4, Math.max(0.6, getVal("T", 300) / 280));
      return (
        <svg viewBox="0 0 360 185" className="w-full h-auto block" role="img" aria-label="Minh họa bình phản ứng hóa học và chuyển động hạt">
          <rect x="0" y="0" width="360" height="185" rx="14" fill="#182536" />
          {/* Flask */}
          <path d="M 145 34 L 215 34 L 215 62 L 246 142 Q 180 158 114 142 L 145 62 Z" fill={col} fillOpacity="0.45" stroke="#FFF8E7" strokeWidth="2.5" />
          {/* Thermal molecules bouncing */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const mx = 180 + Math.sin(phase * 2.2 * tempFactor + i * 1.4) * 34;
            const my = 108 + Math.cos(phase * 2.8 * tempFactor + i * 2.1) * 22;
            return <circle key={i} cx={mx} cy={my} r="4.5" fill="#F6CD91" stroke="#FFF8E7" strokeWidth="1" />;
          })}
          <text x="180" y="172" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace">
            Trạng thái dung dịch / khí · Hạt chuyển động nhiệt tỉ lệ theo thông số
          </text>
        </svg>
      );
    }

    if (isAstro) {
      const r = Math.max(36, Math.min(72, 48 + (getVal("r", 1) % 3) * 8));
      const speed = Math.min(3.5, Math.max(0.5, 1.4));
      const px = 180 + Math.cos(phase * speed) * r * 1.45;
      const py = 88 + Math.sin(phase * speed) * r * 0.72;
      return (
        <svg viewBox="0 0 360 185" className="w-full h-auto block" role="img" aria-label="Minh họa quỹ đạo thiên thể theo công thức hấp dẫn">
          <rect x="0" y="0" width="360" height="185" rx="14" fill="#162231" />
          <ellipse cx="180" cy="88" rx={r * 1.45} ry={r * 0.72} fill="none" stroke="#C99A43" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="180" cy="88" r="18" fill="#F6CD91" />
          <line x1="180" y1="88" x2={px} y2={py} stroke="#A9D9EE" strokeOpacity="0.6" strokeWidth="1.5" />
          <circle cx={px} cy={py} r="8" fill="#A9D9EE" stroke="#FFF8E7" strokeWidth="1.5" />
          <text x="180" y="172" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace">
            Lực hấp dẫn hướng tâm F_hd · Giá trị tính: {resultValue ?? "—"}
          </text>
        </svg>
      );
    }

    if (isMath) {
      const aVal = Math.max(1, Math.min(12, Math.abs(getVal("a", 3))));
      const bVal = Math.max(1, Math.min(12, Math.abs(getVal("b", 4))));
      const scale = 8.5;
      const wA = aVal * scale;
      const hB = bVal * scale;
      return (
        <svg viewBox="0 0 360 185" className="w-full h-auto block" role="img" aria-label="Minh họa hình học trực quan từ các biến số">
          <rect x="0" y="0" width="360" height="185" rx="14" fill="#FFF8E7" />
          <rect x="115" y={136 - hB} width={wA} height={hB} fill="#A9D9EE" fillOpacity="0.45" stroke="#243447" strokeWidth="2.5" rx="4" />
          <polygon points={`115,136 ${115 + wA},136 115,${136 - hB}`} fill="#C99A43" fillOpacity="0.55" stroke="#8C3B47" strokeWidth="2.5" />
          <text x="180" y="170" textAnchor="middle" fill="#243447" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
            Biến hình trực quan: a = {aVal.toFixed(1)}, b = {bVal.toFixed(1)} ⇒ Kết quả = {resultValue ?? "—"}
          </text>
        </svg>
      );
    }

    // Default Mechanics / Kinematics / Forces (Cart with force & acceleration vector!)
    const fVal = getVal("F", getVal("F_net", 20));
    const mVal = Math.max(0.5, getVal("m", 5));
    const accVal = solveFor === "a" && resultValue !== null ? resultValue : fVal / mVal;
    const speedMag = Math.min(3.5, Math.max(0.35, Math.abs(accVal) * 0.25));
    const dir = fVal >= 0 ? 1 : -1;
    const xPos = dir >= 0
      ? 34 + ((phase * 48 * speedMag) % 245)
      : 279 - ((phase * 48 * speedMag) % 245);
    const arrowLen = Math.min(64, Math.max(22, Math.abs(fVal) * 0.7));
    const hlM = selectedSymbol === "m";
    const hlF = selectedSymbol === "F" || selectedSymbol === "F_net";

    return (
      <svg viewBox="0 0 360 185" className="w-full h-auto block" role="img" aria-label="Minh họa động lực học xe đẩy và hợp lực phản ứng theo biến số">
        <rect x="0" y="0" width="360" height="185" rx="14" fill="#FFF8E7" />
        <rect x="16" y="128" width="328" height="14" rx="4" fill="#C99A43" fillOpacity="0.35" />
        <line x1="16" y1="128" x2="344" y2="128" stroke="#74513C" strokeWidth="2.5" />
        <g transform={`translate(${xPos}, 92)`}>
          <rect x="0" y="0" width={42 + Math.min(24, mVal * 1.4)} height="26" rx="6" fill={hlM ? "#C99A43" : "#426B57"} stroke="#243447" strokeWidth="2" />
          <circle cx="12" cy="30" r="6" fill="#243447" />
          <circle cx={30 + Math.min(24, mVal * 1.4)} cy="30" r="6" fill="#243447" />
          {/* Force Vector Arrow */}
          <line
            x1={dir >= 0 ? 44 + Math.min(24, mVal * 1.4) : 0}
            y1="13"
            x2={dir >= 0 ? 44 + Math.min(24, mVal * 1.4) + arrowLen : -arrowLen}
            y2="13"
            stroke={hlF ? "#F6CD91" : "#8C3B47"}
            strokeWidth="3.5"
          />
        </g>
        <text x="180" y="34" textAnchor="middle" fill="#243447" fontSize="11" fontFamily="monospace" fontWeight="bold">
          m = {mVal.toFixed(1)} · F = {fVal.toFixed(1)} · {solveFor} = {resultValue ?? "—"}
        </text>
        <text x="180" y="170" textAnchor="middle" fill="#74513C" fontSize="10" fontFamily="monospace">
          Mô hình phản hồi trực tiếp khi kéo thanh trượt hoặc nhấn biến số trong công thức
        </text>
      </svg>
    );
  };

  return (
    <div className="rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3.5 space-y-2" data-testid="formula-phenomenon-stage">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="font-bold text-[#8C3B47]">HIỆN TƯỢNG ĐỘNG ĐANG PHẢN ỨNG THEO CÔNG THỨC</span>
        {selectedSymbol && (
          <span className="px-2 py-0.5 rounded-full bg-[#243447] text-[#F6CD91] font-bold">
            Đang chọn biến: {selectedSymbol}
          </span>
        )}
      </div>
      {renderVisual()}
    </div>
  );
}

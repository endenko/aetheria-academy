"use client";
import React, { useMemo, useState } from "react";
import { AcademyButton, AcademyCard, ParameterSlider } from "@aetheria/ui";
import { Swords, Trophy } from "lucide-react";

const TARGET_DISTANCE = 20.4; // m on Earth g = 9.8

function buildArcPoints(v: number, deg: number): string {
  const rad = (deg * Math.PI) / 180;
  const vx = v * Math.cos(rad);
  const vy = v * Math.sin(rad);
  const tFlight = (2 * vy) / 9.8;
  const pts: string[] = [];
  for (let i = 0; i <= 32; i++) {
    const t = (tFlight * i) / 32;
    const x = vx * t;
    const y = Math.max(0, vy * t - 0.5 * 9.8 * t * t);
    const sx = 32 + x * 16;
    const sy = 175 - y * 9.5;
    if (sx <= 625) pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
  }
  return pts.join(" ");
}

export default function FormulaBattlePage() {
  const [p1Speed, setP1Speed] = useState(14.1);
  const [p1Angle, setP1Angle] = useState(45);
  const [p1Explain, setP1Explain] = useState("Góc 45° cho sin(2α) = 1 đạt tầm xa cực đại R = v₀²/g.");

  const [p2Speed, setP2Speed] = useState(15);
  const [p2Angle, setP2Angle] = useState(35);
  const [p2Explain, setP2Explain] = useState("Em tăng vận tốc lên 15 m/s với góc 35° để giảm thời gian bay.");

  const [scored, setScored] = useState(false);

  const calcRange = (v: number, deg: number) => (v * v * Math.sin((2 * deg * Math.PI) / 180)) / 9.8;
  const r1 = calcRange(p1Speed, p1Angle);
  const r2 = calcRange(p2Speed, p2Angle);
  const err1 = Math.abs(r1 - TARGET_DISTANCE);
  const err2 = Math.abs(r2 - TARGET_DISTANCE);

  const arc1 = useMemo(() => buildArcPoints(p1Speed, p1Angle), [p1Speed, p1Angle]);
  const arc2 = useMemo(() => buildArcPoints(p2Speed, p2Angle), [p2Speed, p2Angle]);

  const scorePlayer = (err: number, exp: string) => {
    const accScore = Math.max(0, Math.round(70 - err * 12));
    const lower = exp.toLowerCase();
    const keywords = ["45", "sin", "v", "g", "góc", "tầm xa", "parabol"];
    const kwHits = keywords.filter((k) => lower.includes(k)).length;
    const expScore = exp.trim().length >= 20 && kwHits >= 2 ? 30 : exp.trim().length >= 15 ? 18 : 8;
    return accScore + expScore;
  };

  const s1 = scorePlayer(err1, p1Explain);
  const s2 = scorePlayer(err2, p2Explain);
  const targetX = 32 + TARGET_DISTANCE * 16;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="text-xs font-mono font-bold text-[#8C3B47] bg-[#F3B8B8]/40 px-3 py-1 rounded-full">
          CHẾ ĐỘ ĐẶC BIỆT 03 — FORMULA BATTLE
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#243447] mt-2">Đấu Trường Công Thức (2 Học Sinh)</h1>
        <p className="text-[#5A4636] mt-1">
          Thử thách chung: Điều chỉnh vận tốc đầu v₀ và góc ném α (g = 9.8 m/s², không sức cản) để bóng rơi chính xác vào chiếc giỏ cách <strong>{TARGET_DISTANCE} m</strong>!
        </p>
      </div>

      {/* Live Dual-Trajectory SVG Arena */}
      <div className="rounded-2xl border-2 border-[#C99A43]/70 bg-gradient-to-b from-[#EEF7FB] to-[#FFF8E7] overflow-hidden">
        <svg viewBox="0 0 640 205" className="w-full h-auto block" role="img" aria-label="Sân đấu quỹ đạo ném xiên hai đấu sĩ">
          <rect x="0" y="175" width="640" height="30" fill="#426B57" />
          <g transform={`translate(${targetX}, 175)`}>
            <ellipse cx="0" cy="-6" rx="16" ry="5" fill="none" stroke="#C99A43" strokeWidth="4" />
            <text x="-30" y="-18" fontSize="11" fontWeight="bold" fill="#8C3B47">Mục tiêu {TARGET_DISTANCE}m</text>
          </g>
          {scored && (
            <>
              <polyline points={arc1} fill="none" stroke="#426B57" strokeWidth="3.2" />
              <polyline points={arc2} fill="none" stroke="#8C3B47" strokeWidth="3.2" strokeDasharray="6 4" />
              <circle cx={Math.min(620, 32 + r1 * 16)} cy="175" r="6" fill="#426B57" />
              <circle cx={Math.min(620, 32 + r2 * 16)} cy="175" r="6" fill="#8C3B47" />
            </>
          )}
          <text x="16" y="22" fontSize="11.5" fontWeight="bold" fill="#426B57">● Đấu sĩ 1 (Xanh lá)</text>
          <text x="155" y="22" fontSize="11.5" fontWeight="bold" fill="#8C3B47">--- Đấu sĩ 2 (Đỏ rượu)</text>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AcademyCard className="p-5 space-y-3 border-2 border-[#426B57]/60">
          <h2 className="font-serif text-xl font-bold text-[#426B57]">Đấu sĩ 1</h2>
          <ParameterSlider label="Vận tốc ném v₀" value={p1Speed} min={8} max={22} step={0.1} unit="m/s" onChange={(v) => { setP1Speed(v); setScored(false); }} />
          <ParameterSlider label="Góc ném α" value={p1Angle} min={15} max={75} step={1} unit="°" onChange={(v) => { setP1Angle(v); setScored(false); }} />
          <textarea rows={2} value={p1Explain} onChange={(e) => setP1Explain(e.target.value)} placeholder="Giải thích chiến lược công thức của em..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFF8E7] p-2.5 text-xs" />
        </AcademyCard>

        <AcademyCard className="p-5 space-y-3 border-2 border-[#8C3B47]/60">
          <h2 className="font-serif text-xl font-bold text-[#8C3B47]">Đấu sĩ 2</h2>
          <ParameterSlider label="Vận tốc ném v₀" value={p2Speed} min={8} max={22} step={0.1} unit="m/s" onChange={(v) => { setP2Speed(v); setScored(false); }} />
          <ParameterSlider label="Góc ném α" value={p2Angle} min={15} max={75} step={1} unit="°" onChange={(v) => { setP2Angle(v); setScored(false); }} />
          <textarea rows={2} value={p2Explain} onChange={(e) => setP2Explain(e.target.value)} placeholder="Giải thích chiến lược công thức của em..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFF8E7] p-2.5 text-xs" />
        </AcademyCard>
      </div>

      <AcademyButton variant="gold" size="lg" className="w-full" onClick={() => setScored(true)}>
        <Swords className="w-5 h-5" /> Bắn đồng thời & Chấm điểm Đấu trường!
      </AcademyButton>

      {scored && (
        <AcademyCard className="p-6 bg-[#243447] text-[#FFF8E7] space-y-3">
          <div className="flex items-center gap-2 font-serif text-2xl font-bold text-[#F6CD91]">
            <Trophy className="w-6 h-6" />
            {s1 > s2 ? "Đấu sĩ 1 chiến thắng!" : s2 > s1 ? "Đấu sĩ 2 chiến thắng!" : "Hai đấu sĩ hòa điểm xuất sắc!"}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-sm">
            <div className="rounded-xl bg-[#FFF8E7]/10 p-3.5">
              Đấu sĩ 1: Tầm xa <strong>{r1.toFixed(2)} m</strong> (sai số {err1.toFixed(2)} m) · Điểm: <strong>{s1}/100</strong>
            </div>
            <div className="rounded-xl bg-[#FFF8E7]/10 p-3.5">
              Đấu sĩ 2: Tầm xa <strong>{r2.toFixed(2)} m</strong> (sai số {err2.toFixed(2)} m) · Điểm: <strong>{s2}/100</strong>
            </div>
          </div>
        </AcademyCard>
      )}
    </div>
  );
}

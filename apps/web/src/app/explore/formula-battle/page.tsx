"use client";
import React, { useEffect, useMemo, useState } from "react";
import { AcademyButton, AcademyCard, MathFormula, ParameterSlider } from "@aetheria/ui";
import { Swords, Trophy } from "lucide-react";

interface BattleRound {
  id: "earth" | "moon" | "mars";
  labelVi: string;
  planetVi: string;
  gravity: number;
  targetDistance: number;
  skyFrom: string;
  skyTo: string;
  groundColor: string;
  textColor: string;
  defaultP1Speed: number;
  defaultP1Angle: number;
  defaultP2Speed: number;
  defaultP2Angle: number;
}

const BATTLE_ROUNDS: BattleRound[] = [
  {
    id: "earth",
    labelVi: "Vòng 1: Trái Đất",
    planetVi: "Trái Đất",
    gravity: 9.8,
    targetDistance: 20.4,
    skyFrom: "#EEF7FB",
    skyTo: "#FFF8E7",
    groundColor: "#426B57",
    textColor: "#243447",
    defaultP1Speed: 14.1,
    defaultP1Angle: 45,
    defaultP2Speed: 15,
    defaultP2Angle: 35,
  },
  {
    id: "moon",
    labelVi: "Vòng 2: Mặt Trăng",
    planetVi: "Mặt Trăng",
    gravity: 1.62,
    targetDistance: 30.0,
    skyFrom: "#1A2538",
    skyTo: "#2E405B",
    groundColor: "#7B8794",
    textColor: "#FFF8E7",
    defaultP1Speed: 7.0,
    defaultP1Angle: 45,
    defaultP2Speed: 8.4,
    defaultP2Angle: 28,
  },
  {
    id: "mars",
    labelVi: "Vòng 3: Sao Hỏa",
    planetVi: "Sao Hỏa",
    gravity: 3.71,
    targetDistance: 25.0,
    skyFrom: "#F5D0C5",
    skyTo: "#FFF3E6",
    groundColor: "#9E4735",
    textColor: "#243447",
    defaultP1Speed: 9.6,
    defaultP1Angle: 45,
    defaultP2Speed: 11.2,
    defaultP2Angle: 32,
  },
];

function calcMaxHeight(v: number, deg: number, g: number): number {
  const vy = v * Math.sin((deg * Math.PI) / 180);
  return (vy * vy) / (2 * g);
}

function pointAtFraction(
  v: number,
  deg: number,
  g: number,
  frac: number,
  scaleX: number,
  scaleY: number
): { sx: number; sy: number; x: number; y: number } {
  const rad = (deg * Math.PI) / 180;
  const vx = v * Math.cos(rad);
  const vy = v * Math.sin(rad);
  const tFlight = (2 * vy) / g;
  const t = tFlight * Math.max(0, Math.min(1, frac));
  const x = vx * t;
  const y = Math.max(0, vy * t - 0.5 * g * t * t);
  const sx = Math.min(625, 32 + x * scaleX);
  const sy = Math.max(16, 182 - y * scaleY);
  return { sx, sy, x, y };
}

function buildArcPoints(v: number, deg: number, g: number, scaleX: number, scaleY: number): string {
  const pts: string[] = [];
  for (let i = 0; i <= 36; i++) {
    const p = pointAtFraction(v, deg, g, i / 36, scaleX, scaleY);
    pts.push(`${p.sx.toFixed(1)},${p.sy.toFixed(1)}`);
  }
  return pts.join(" ");
}

export default function FormulaBattlePage() {
  const [roundId, setRoundId] = useState<BattleRound["id"]>("earth");
  const round = BATTLE_ROUNDS.find((r) => r.id === roundId) ?? BATTLE_ROUNDS[0];

  const [p1Speed, setP1Speed] = useState(round.defaultP1Speed);
  const [p1Angle, setP1Angle] = useState(round.defaultP1Angle);
  const [p1Explain, setP1Explain] = useState("Góc 45° cho sin(2α) = 1 đạt tầm xa cực đại R = v₀²/g.");

  const [p2Speed, setP2Speed] = useState(round.defaultP2Speed);
  const [p2Angle, setP2Angle] = useState(round.defaultP2Angle);
  const [p2Explain, setP2Explain] = useState("Em điều chỉnh vận tốc v₀ và góc ném α theo trọng lực g của hành tinh.");

  const [scored, setScored] = useState(false);
  const [fireSeq, setFireSeq] = useState(0);
  const [flightFrac, setFlightFrac] = useState(1);

  useEffect(() => {
    if (!scored) {
      setFlightFrac(0);
      return;
    }
    let rafId = 0;
    let startTime = 0;
    const durationMs = 1100;
    setFlightFrac(0);

    const tick = (ts: number) => {
      if (!startTime) startTime = ts;
      const next = Math.min(1, (ts - startTime) / durationMs);
      setFlightFrac(next);
      if (next < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scored, fireSeq, roundId]);

  const switchRound = (nextRound: BattleRound) => {
    setRoundId(nextRound.id);
    setP1Speed(nextRound.defaultP1Speed);
    setP1Angle(nextRound.defaultP1Angle);
    setP2Speed(nextRound.defaultP2Speed);
    setP2Angle(nextRound.defaultP2Angle);
    setScored(false);
    setFlightFrac(0);
  };

  const calcRange = (v: number, deg: number) =>
    (v * v * Math.sin((2 * deg * Math.PI) / 180)) / round.gravity;

  const r1 = calcRange(p1Speed, p1Angle);
  const r2 = calcRange(p2Speed, p2Angle);
  const err1 = Math.abs(r1 - round.targetDistance);
  const err2 = Math.abs(r2 - round.targetDistance);

  const maxWorldX = Math.max(32, round.targetDistance * 1.42, r1 * 1.06, r2 * 1.06);
  const scaleX = 560 / maxWorldX;
  const maxRefH = Math.max(
    8,
    calcMaxHeight(p1Speed, p1Angle, round.gravity),
    calcMaxHeight(p2Speed, p2Angle, round.gravity),
    round.targetDistance * 0.42
  );
  const scaleY = 148 / maxRefH;

  const arc1 = useMemo(
    () => buildArcPoints(p1Speed, p1Angle, round.gravity, scaleX, scaleY),
    [p1Speed, p1Angle, round.gravity, scaleX, scaleY]
  );
  const arc2 = useMemo(
    () => buildArcPoints(p2Speed, p2Angle, round.gravity, scaleX, scaleY),
    [p2Speed, p2Angle, round.gravity, scaleX, scaleY]
  );

  const pos1 = pointAtFraction(p1Speed, p1Angle, round.gravity, flightFrac, scaleX, scaleY);
  const pos2 = pointAtFraction(p2Speed, p2Angle, round.gravity, flightFrac, scaleX, scaleY);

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
  const targetX = 32 + round.targetDistance * scaleX;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="text-xs font-mono font-bold text-[#8C3B47] bg-[#F3B8B8]/40 px-3 py-1 rounded-full">
          CHẾ ĐỘ ĐẶC BIỆT 03 — FORMULA BATTLE
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#243447] mt-2">Đấu Trường Công Thức (2 Học Sinh)</h1>
        <p className="text-[#5A4636] mt-1">
          Thử thách tại <strong>{round.planetVi}</strong> (g = {round.gravity} m/s², không sức cản): Điều chỉnh vận tốc đầu v₀ và góc ném α để bóng rơi chính xác vào chiếc giỏ cách{" "}
          <strong>{round.targetDistance} m</strong>!
        </p>
      </div>

      {/* Gravity Round Selector & Formula */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {BATTLE_ROUNDS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => switchRound(item)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
                roundId === item.id
                  ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]"
                  : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/50"
              }`}
            >
              {item.labelVi} ({item.targetDistance}m · g={item.gravity})
            </button>
          ))}
        </div>
        <div className="rounded-xl bg-[#F4E4C1]/60 border border-[#C99A43]/50 px-3 py-1.5 text-xs text-[#243447]">
          <MathFormula latex={String.raw`R = \frac{v_0^2 \sin(2\alpha)}{g},\quad g = ${round.gravity}\;\text{m/s}^2`} />
        </div>
      </div>

      {/* Live Dual-Trajectory Animated SVG Arena */}
      <div
        className="rounded-2xl border-2 border-[#C99A43]/70 overflow-hidden"
        style={{ background: `linear-gradient(to bottom, ${round.skyFrom}, ${round.skyTo})` }}
      >
        <svg viewBox="0 0 640 215" className="w-full h-auto block" role="img" aria-label="Sân đấu quỹ đạo ném xiên hai đấu sĩ">
          {round.id === "moon" && (
            <>
              <circle cx="520" cy="36" r="1.5" fill="#FFF8E7" />
              <circle cx="445" cy="24" r="1.2" fill="#F6CD91" />
              <circle cx="310" cy="40" r="1.6" fill="#FFF8E7" />
              <circle cx="195" cy="26" r="1.3" fill="#FFF8E7" />
            </>
          )}
          <rect x="0" y="182" width="640" height="33" fill={round.groundColor} />
          <circle cx="32" cy="182" r="5" fill="#C99A43" />
          <g transform={`translate(${targetX}, 182)`}>
            <ellipse cx="0" cy="-6" rx="16" ry="5" fill="none" stroke="#C99A43" strokeWidth="4" />
            <text x="-34" y="-18" fontSize="11" fontWeight="bold" fill={round.id === "moon" ? "#F6CD91" : "#8C3B47"}>
              Mục tiêu {round.targetDistance}m
            </text>
          </g>
          {scored && (
            <>
              <polyline points={arc1} fill="none" stroke={round.id === "moon" ? "#A9D9EE" : "#426B57"} strokeWidth="3.2" />
              <polyline points={arc2} fill="none" stroke={round.id === "moon" ? "#F6CD91" : "#8C3B47"} strokeWidth="3.2" strokeDasharray="6 4" />
              <circle
                data-testid="p1-projectile"
                cx={pos1.sx}
                cy={pos1.sy}
                r="7"
                fill={round.id === "moon" ? "#A9D9EE" : "#426B57"}
                stroke="#FFF8E7"
                strokeWidth="2"
              />
              <circle
                data-testid="p2-projectile"
                cx={pos2.sx}
                cy={pos2.sy}
                r="7"
                fill={round.id === "moon" ? "#F6CD91" : "#8C3B47"}
                stroke="#FFF8E7"
                strokeWidth="2"
              />
            </>
          )}
          <text x="16" y="22" fontSize="11.5" fontWeight="bold" fill={round.id === "moon" ? "#A9D9EE" : "#426B57"}>
            ● Đấu sĩ 1 ({round.planetVi})
          </text>
          <text x="175" y="22" fontSize="11.5" fontWeight="bold" fill={round.id === "moon" ? "#F6CD91" : "#8C3B47"}>
            --- Đấu sĩ 2
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AcademyCard className="p-5 space-y-3 border-2 border-[#426B57]/60">
          <h2 className="font-serif text-xl font-bold text-[#426B57]">Đấu sĩ 1</h2>
          <ParameterSlider label="Vận tốc ném v₀" value={p1Speed} min={4} max={24} step={0.1} unit="m/s" onChange={(v) => { setP1Speed(v); setScored(false); }} />
          <ParameterSlider label="Góc ném α" value={p1Angle} min={15} max={75} step={1} unit="°" onChange={(v) => { setP1Angle(v); setScored(false); }} />
          <textarea rows={2} value={p1Explain} onChange={(e) => setP1Explain(e.target.value)} placeholder="Giải thích chiến lược công thức của em..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFF8E7] p-2.5 text-xs" />
        </AcademyCard>

        <AcademyCard className="p-5 space-y-3 border-2 border-[#8C3B47]/60">
          <h2 className="font-serif text-xl font-bold text-[#8C3B47]">Đấu sĩ 2</h2>
          <ParameterSlider label="Vận tốc ném v₀" value={p2Speed} min={4} max={24} step={0.1} unit="m/s" onChange={(v) => { setP2Speed(v); setScored(false); }} />
          <ParameterSlider label="Góc ném α" value={p2Angle} min={15} max={75} step={1} unit="°" onChange={(v) => { setP2Angle(v); setScored(false); }} />
          <textarea rows={2} value={p2Explain} onChange={(e) => setP2Explain(e.target.value)} placeholder="Giải thích chiến lược công thức của em..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFF8E7] p-2.5 text-xs" />
        </AcademyCard>
      </div>

      <AcademyButton
        variant="gold"
        size="lg"
        className="w-full"
        onClick={() => {
          setScored(true);
          setFireSeq((n) => n + 1);
        }}
      >
        <Swords className="w-5 h-5" /> Bắn đồng thời &amp; Chấm điểm Đấu trường!
      </AcademyButton>

      {scored && (
        <div className="rounded-2xl border-2 border-[#C99A43] bg-[#243447] p-6 text-[#FFF8E7] shadow-md space-y-3">
          <div className="flex items-center gap-2 font-serif text-2xl font-bold text-[#F6CD91]">
            <Trophy className="w-6 h-6" />
            {s1 > s2 ? "Đấu sĩ 1 chiến thắng!" : s2 > s1 ? "Đấu sĩ 2 chiến thắng!" : "Hai đấu sĩ hòa điểm xuất sắc!"}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-sm">
            <div className="rounded-xl bg-[#FFF8E7]/10 border border-[#C99A43]/30 p-3.5 text-[#FFF8E7]">
              Đấu sĩ 1 ({round.planetVi}): Tầm xa <strong className="text-[#F6CD91]">{r1.toFixed(2)} m</strong> (sai số {err1.toFixed(2)} m) · Điểm: <strong className="text-[#F6CD91]">{s1}/100</strong>
            </div>
            <div className="rounded-xl bg-[#FFF8E7]/10 border border-[#C99A43]/30 p-3.5 text-[#FFF8E7]">
              Đấu sĩ 2 ({round.planetVi}): Tầm xa <strong className="text-[#F6CD91]">{r2.toFixed(2)} m</strong> (sai số {err2.toFixed(2)} m) · Điểm: <strong className="text-[#F6CD91]">{s2}/100</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

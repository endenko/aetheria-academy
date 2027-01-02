"use client";
import React, { useEffect, useRef, useState } from "react";
import { PendulumEngine } from "@aetheria/physics-engine";
import { FixedTimestepRunner } from "@aetheria/simulation-core";
import { CharacterAvatar, MathFormula, ParameterSlider } from "@aetheria/ui";
import { Play, Pause, RotateCcw } from "lucide-react";

export function HeroPendulumLab() {
  const [length, setLength] = useState(1.0);
  const [gravity, setGravity] = useState(9.8);
  const [initialAngleDeg, setInitialAngleDeg] = useState(22);
  const [running, setRunning] = useState(true);
  const [angleDeg, setAngleDeg] = useState(22);
  const [omega, setOmega] = useState(0);
  const [period, setPeriod] = useState(2.007);
  const [exactPeriod, setExactPeriod] = useState(2.025);
  const [kePct, setKePct] = useState(0);
  const [orbitAngle, setOrbitAngle] = useState(0);

  const engineRef = useRef<PendulumEngine | null>(null);
  const runnerRef = useRef(new FixedTimestepRunner(1 / 120, 6));

  useEffect(() => {
    const engine = new PendulumEngine({ length, gravity, initialAngleDeg, mass: 1, damping: 0 });
    engineRef.current = engine;
    const res = engine.getResults();
    setAngleDeg(res.angleDeg);
    setOmega(res.angularVelocity);
    setPeriod(res.smallAnglePeriod);
    setExactPeriod(res.exactLargeAnglePeriod);
    return () => engine.dispose();
  }, [length, gravity, initialAngleDeg]);

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      if (!document.hidden && running && engineRef.current) {
        const dt = (now - last) / 1000;
        runnerRef.current.advance(dt, 1, (stepDt) => engineRef.current?.step(stepDt));
        const res = engineRef.current.getResults();
        setAngleDeg(res.angleDeg);
        setOmega(res.angularVelocity);
        setPeriod(res.smallAnglePeriod);
        setExactPeriod(res.exactLargeAnglePeriod);
        const total = Math.max(1e-6, res.totalEnergy);
        setKePct(Math.round((res.kineticEnergy / total) * 100));
        setOrbitAngle((a) => (a + dt * 45) % 360);
      }
      last = now;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [running]);

  const pivotX = 210;
  const pivotY = 44;
  const pixelLen = 58 + length * 46;
  const rad = (angleDeg * Math.PI) / 180;
  const maxRad = (initialAngleDeg * Math.PI) / 180;
  const bobX = pivotX + pixelLen * Math.sin(rad);
  const bobY = pivotY + pixelLen * Math.cos(rad);
  const arcLeftX = pivotX - pixelLen * Math.sin(maxRad);
  const arcLeftY = pivotY + pixelLen * Math.cos(maxRad);
  const arcRightX = pivotX + pixelLen * Math.sin(maxRad);
  const arcRightY = pivotY + pixelLen * Math.cos(maxRad);
  // Instantaneous tangential velocity vector on bob
  const tanScale = Math.max(-34, Math.min(34, omega * length * 11));
  const vxEnd = bobX + tanScale * Math.cos(rad);
  const vyEnd = bobY - tanScale * Math.sin(rad);

  return (
    <div className="rounded-3xl bg-[#FFFDF7] border-2 border-[#C99A43]/80 shadow-[0_20px_48px_-16px_rgba(36,52,71,0.22)] p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <span className="text-xs font-mono font-semibold text-[#8C3B47] bg-[#F3B8B8]/35 px-2.5 py-1 rounded-full">
            Thí nghiệm trực tiếp tại bàn học viện
          </span>
          <h2 className="font-serif text-lg sm:text-xl font-bold text-[#243447] mt-1">
            Con lắc đồng thau & Đài thiên văn thu nhỏ
          </h2>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-label={running ? "Tạm dừng con lắc" : "Chạy con lắc"}
            className="w-10 h-10 rounded-xl bg-[#243447] text-[#FFF8E7] flex items-center justify-center hover:bg-[#344963] cursor-pointer"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => {
              engineRef.current?.reset();
              setAngleDeg(initialAngleDeg);
            }}
            aria-label="Đặt lại con lắc"
            className="w-10 h-10 rounded-xl bg-[#F4E4C1] text-[#243447] border border-[#C99A43] flex items-center justify-center hover:bg-[#EAD4A4] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Illustrated Historical Academy Desk SVG */}
      <div className="relative rounded-2xl overflow-hidden border border-[#C99A43]/50 bg-gradient-to-b from-[#1A293B] via-[#283E56] to-[#F4E4C1]">
        <svg viewBox="0 0 420 265" className="w-full h-auto block" role="img" aria-label="Bàn thí nghiệm con lắc cổ điển">
          <defs>
            <marker id="heroVelArrow" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 10 4, 0 8" fill="#A9D9EE" />
            </marker>
          </defs>

          {/* Observatory twinkling starry sky & floating equations */}
          <circle cx="52" cy="36" r="1.8" fill="#FFF8E7" className="animate-twinkle" />
          <circle cx="118" cy="24" r="1.5" fill="#F6CD91" opacity="0.9" />
          <circle cx="332" cy="30" r="2" fill="#FFF8E7" className="animate-twinkle" />
          <circle cx="386" cy="56" r="1.4" fill="#C9B6E4" opacity="0.9" />
          <circle cx="295" cy="22" r="1.2" fill="#A9D9EE" opacity="0.8" />
          <text x="18" y="24" fill="#C9B6E4" opacity="0.5" fontSize="10" fontFamily="serif" fontStyle="italic">F = m·a</text>
          <text x="348" y="130" fill="#A9D9EE" opacity="0.5" fontSize="10" fontFamily="serif" fontStyle="italic">E = ½mv²</text>

          {/* Subtle brass observatory clockwork gear & amber lamp aura */}
          <g transform="translate(210, 68)" opacity="0.22" className="animate-spin-slow">
            <circle cx="0" cy="0" r="24" fill="none" stroke="#F6CD91" strokeWidth="4" strokeDasharray="5 4" />
            <circle cx="0" cy="0" r="14" fill="none" stroke="#C99A43" strokeWidth="2" />
          </g>
          <ellipse cx="348" cy="192" rx="48" ry="18" fill="#F6CD91" opacity="0.16" />

          {/* Floating miniature solar system orrery (left) */}
          <g transform="translate(72, 138)">
            <ellipse cx="0" cy="0" rx="44" ry="14" fill="none" stroke="#C99A43" strokeOpacity="0.6" strokeDasharray="3 3" />
            <ellipse cx="0" cy="0" rx="26" ry="9" fill="none" stroke="#A9D9EE" strokeOpacity="0.55" />
            <circle cx="0" cy="0" r="10" fill="#F6CD91" stroke="#C99A43" strokeWidth="2" />
            <circle
              cx={44 * Math.cos((orbitAngle * Math.PI) / 180)}
              cy={14 * Math.sin((orbitAngle * Math.PI) / 180)}
              r="5"
              fill="#A9D9EE"
              stroke="#FFF8E7"
              strokeWidth="1"
            />
            <circle
              cx={26 * Math.cos(((orbitAngle * 2.2) * Math.PI) / 180)}
              cy={9 * Math.sin(((orbitAngle * 2.2) * Math.PI) / 180)}
              r="3.8"
              fill="#F3B8B8"
            />
            <rect x="-12" y="18" width="24" height="8" rx="3" fill="#C99A43" />
            <line x1="0" y1="10" x2="0" y2="18" stroke="#C99A43" strokeWidth="3" />
          </g>

          {/* Antique books stack (right) */}
          <g transform="translate(314, 178)">
            <rect x="0" y="20" width="76" height="16" rx="3" fill="#8C3B47" stroke="#C99A43" strokeWidth="1.5" />
            <rect x="8" y="6" width="64" height="14" rx="3" fill="#426B57" stroke="#C99A43" strokeWidth="1.5" />
            <line x1="12" y1="28" x2="64" y2="28" stroke="#F4E4C1" strokeWidth="1.2" opacity="0.6" />
          </g>

          {/* Wooden desk */}
          <rect x="0" y="214" width="420" height="51" fill="#74513C" />
          <rect x="0" y="214" width="420" height="7" fill="#9A6E50" />

          {/* Brass pendulum frame + engraved brass protractor */}
          <rect x="148" y="34" width="124" height="10" rx="4" fill="#C99A43" stroke="#74513C" strokeWidth="1.5" />
          <line x1="158" y1="44" x2="158" y2="214" stroke="#C99A43" strokeWidth="5" />
          <line x1="262" y1="44" x2="262" y2="214" stroke="#C99A43" strokeWidth="5" />
          <path d="M 178 44 A 32 32 0 0 0 242 44" fill="#C99A43" fillOpacity="0.14" stroke="#C99A43" strokeWidth="1.2" />

          {/* Pendulum full swing trajectory arc */}
          <path
            d={`M ${arcLeftX.toFixed(1)} ${arcLeftY.toFixed(1)} A ${pixelLen} ${pixelLen} 0 0 0 ${arcRightX.toFixed(1)} ${arcRightY.toFixed(1)}`}
            fill="none"
            stroke="#F6CD91"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* Equilibrium dashed line */}
          <line x1={pivotX} y1={pivotY} x2={pivotX} y2={pivotY + pixelLen + 14} stroke="#FFF8E7" strokeOpacity="0.35" strokeDasharray="4 4" />

          {/* Pendulum string, velocity arrow & brass bob */}
          <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#FFF8E7" strokeWidth="2.4" />
          <circle cx={pivotX} cy={pivotY} r="5" fill="#FFF8E7" stroke="#C99A43" strokeWidth="2" />
          {Math.abs(tanScale) > 3 && (
            <line
              x1={bobX}
              y1={bobY}
              x2={vxEnd}
              y2={vyEnd}
              stroke="#A9D9EE"
              strokeWidth="2.5"
              markerEnd="url(#heroVelArrow)"
            />
          )}
          <circle cx={bobX} cy={bobY} r="14" fill="#C99A43" stroke="#FFF8E7" strokeWidth="2.2" />
          <circle cx={bobX - 4} cy={bobY - 4} r="3.5" fill="#FFF8E7" opacity="0.65" />

          {/* Floating telemetry HUD */}
          <text x="282" y="64" fill="#FFF8E7" opacity="0.88" fontSize="11.5" fontFamily="serif" fontStyle="italic">
            T = 2π√(l/g)
          </text>
          <text x="282" y="83" fill="#F6CD91" fontSize="12.5" fontFamily="monospace" fontWeight="bold">
            T = {period.toFixed(3)} s
          </text>
          <text x="282" y="100" fill="#A9D9EE" fontSize="11" fontFamily="monospace">
            θ = {angleDeg.toFixed(1)}°
          </text>
        </svg>

        {/* Lumi Owl corner assistant */}
        <div className="absolute bottom-2 right-3 hidden sm:block">
          <CharacterAvatar character="lumi" state={running ? "Discovering" : "Thinking"} size={66} />
        </div>
      </div>

      {/* Live Formula & Readout */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
        <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-2.5">
          <div className="text-xs text-[#74513C]">Công thức chuẩn</div>
          <MathFormula latex="T = 2\pi\sqrt{\frac{l}{g}}" className="text-sm" />
        </div>
        <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-2.5">
          <div className="text-xs text-[#74513C]">Chu kỳ {initialAngleDeg > 25 ? "(RK4 / Góc nhỏ)" : "đo được"}</div>
          <div className="font-mono text-lg font-bold text-[#243447]">{period.toFixed(3)} s</div>
          {initialAngleDeg > 25 && (
            <div className="text-[10px] font-mono text-[#8C3B47]">RK4 thực: {exactPeriod.toFixed(3)} s</div>
          )}
        </div>
        <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-2.5">
          <div className="text-xs text-[#74513C]">Động năng / Thế năng</div>
          <div className="mt-1 h-2.5 rounded-full bg-[#F4E4C1] overflow-hidden flex">
            <div className="bg-[#426B57] transition-all duration-75" style={{ width: `${kePct}%` }} />
            <div className="bg-[#C99A43] flex-1" />
          </div>
          <div className="text-[11px] font-mono text-[#5A4636] mt-0.5">Wđ {kePct}% · Wt {100 - kePct}%</div>
        </div>
      </div>

      {/* Interactive sliders right in the Hero */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <ParameterSlider
          label="Chiều dài dây"
          symbol="l"
          value={length}
          min={0.3}
          max={2.4}
          step={0.1}
          unit="m"
          onChange={setLength}
        />
        <ParameterSlider
          label="Trọng trường"
          symbol="g"
          value={gravity}
          min={1.6}
          max={24.8}
          step={0.1}
          unit="m/s²"
          onChange={setGravity}
        />
      </div>
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A4636]">
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "Trái Đất (9.8)", g: 9.8 },
            { label: "Mặt Trăng (1.62)", g: 1.62 },
            { label: "Sao Hỏa (3.71)", g: 3.71 },
          ].map((pl) => (
            <button
              key={pl.label}
              type="button"
              onClick={() => setGravity(pl.g)}
              className={`px-2.5 py-1 rounded-lg border font-medium cursor-pointer ${
                Math.abs(gravity - pl.g) < 0.05
                  ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]"
                  : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/40 hover:bg-[#F4E4C1]"
              }`}
            >
              {pl.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setInitialAngleDeg((a) => (a === 22 ? 55 : 22))}
          className="underline font-medium text-[#8C3B47] cursor-pointer"
        >
          Thử góc lệch {initialAngleDeg === 22 ? "lớn 55°" : "nhỏ 22°"}
        </button>
      </div>
    </div>
  );
}

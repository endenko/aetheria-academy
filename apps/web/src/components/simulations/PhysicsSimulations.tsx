"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  FALL_OBJECTS,
  FreeFallEngine,
  NewtonFirstLawEngine,
  NewtonSecondLawEngine,
  NewtonThirdLawEngine,
  OhmLawEngine,
  PendulumEngine,
  PLANET_GRAVITIES,
  ProjectileMotionEngine,
  evaluateParametricPhysics,
  type FallObjectKey,
  type ParametricPhysicsSpec,
} from "@aetheria/physics-engine";
import { FixedTimestepRunner } from "@aetheria/simulation-core";
import { AcademyButton, ExperimentToolbar, MathFormula, ParameterSlider } from "@aetheria/ui";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export interface SimCallbacks {
  onTelemetry?: (params: Record<string, number | string | boolean>, results: Record<string, number | string | boolean>) => void;
  onSaveRequest?: (payload: {
    parameters: Record<string, number | string | boolean>;
    results: Record<string, number | string | boolean>;
    csv: string;
  }) => void;
}

/* ============================================================================
 * PHY01 — Newton's First Law (4 Experiments A, B, C, D)
 * ==========================================================================*/
export function Newton1Sim({ onTelemetry, onSaveRequest }: SimCallbacks) {
  const [scenario, setScenario] = useState<"stationary" | "constant-motion" | "friction-stop" | "sudden-stop">("constant-motion");
  const [mass, setMass] = useState(5);
  const [initialVelocity, setInitialVelocity] = useState(5);
  const [frictionCoeff, setFrictionCoeff] = useState(0);
  const [appliedForce, setAppliedForce] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(false);
  const [showVectors, setShowVectors] = useState(true);
  const [tickCount, setTickCount] = useState(0);

  const engineRef = useRef<NewtonFirstLawEngine>(new NewtonFirstLawEngine());
  const runnerRef = useRef(new FixedTimestepRunner(1 / 120, 8));
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  const applyScenario = (sc: typeof scenario) => {
    setScenario(sc);
    setRunning(false);
    const next =
      sc === "stationary"
        ? { mass: 5, initialVelocity: 0, frictionCoeff: 0, appliedForce: 0, scenario: sc }
        : sc === "constant-motion"
        ? { mass: 5, initialVelocity: 5, frictionCoeff: 0, appliedForce: 0, scenario: sc }
        : sc === "friction-stop"
        ? { mass: 5, initialVelocity: 8, frictionCoeff: 0.25, appliedForce: 0, scenario: sc }
        : { mass: 5, initialVelocity: 7, frictionCoeff: 0, appliedForce: 0, scenario: sc };
    setMass(next.mass);
    setInitialVelocity(next.initialVelocity);
    setFrictionCoeff(next.frictionCoeff);
    setAppliedForce(next.appliedForce);
    engineRef.current.initialize({ ...next, suddenBrakeTime: 1.5 });
    setTickCount((c) => c + 1);
  };

  useEffect(() => {
    engineRef.current.updateParameters({ mass, initialVelocity, frictionCoeff, appliedForce, scenario, suddenBrakeTime: 1.5 });
    if (engineRef.current.getState().time === 0) {
      engineRef.current.reset();
    }
    setTickCount((c) => c + 1);
  }, [mass, initialVelocity, frictionCoeff, appliedForce, scenario]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!document.hidden && running) {
        runnerRef.current.advance((now - last) / 1000, speed, (dt) => engineRef.current.step(dt));
        setTickCount((c) => c + 1);
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, speed]);

  useEffect(() => {
    telemetryRef.current?.(
      { mass, initialVelocity, frictionCoeff, appliedForce, scenario },
      engineRef.current.getResults()
    );
  }, [tickCount, mass, initialVelocity, frictionCoeff, appliedForce, scenario]);

  const st = engineRef.current.getState();
  const res = engineRef.current.getResults();
  const series = engineRef.current.getRecorder().getTimeSeries().slice(-80);
  const cartScreenX = 60 + (((st.position % 36) + 36) % 36) * 14;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "stationary", label: "A. Vật đứng yên" },
          { id: "constant-motion", label: "B. Chuyển động đều (μ = 0)" },
          { id: "friction-stop", label: "C. Bật ma sát & Dừng êm" },
          { id: "sudden-stop", label: "D. Phanh đột ngột (Quán tính)" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => applyScenario(item.id as typeof scenario)}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
              scenario === item.id
                ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]"
                : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/50 hover:bg-[#F4E4C1]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ExperimentToolbar
        running={running}
        speed={speed}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={() => {
          setRunning(false);
          engineRef.current.reset();
          setTickCount((c) => c + 1);
        }}
        onStep={() => {
          engineRef.current.step(0.05);
          setTickCount((c) => c + 1);
        }}
        onSpeedChange={setSpeed}
        onSave={
          onSaveRequest
            ? () =>
                onSaveRequest({
                  parameters: { mass, initialVelocity, frictionCoeff, appliedForce, scenario },
                  results: res,
                  csv: engineRef.current.getRecorder().exportCSV(),
                })
            : undefined
        }
        extraToggles={
          <button
            type="button"
            onClick={() => setShowVectors((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              showVectors ? "bg-[#A9D9EE] text-[#243447]" : "bg-[#FFF8E7]/10 text-[#FFF8E7]"
            }`}
          >
            Vector lực
          </button>
        }
      />

      {/* Historical Workshop Track SVG */}
      <div className="rounded-2xl border border-[#C99A43]/60 bg-gradient-to-b from-[#F4E4C1]/60 to-[#FFF8E7] overflow-hidden">
        <svg viewBox="0 0 640 215" className="w-full h-auto max-h-[270px] mx-auto block" role="img" aria-label="Mô phỏng Định luật I Newton">
          <defs>
            <marker id="n1ArrowGreen" markerWidth="12" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 12 5, 0 10" fill="#426B57" />
            </marker>
            <marker id="n1ArrowRed" markerWidth="12" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 12 5, 0 10" fill="#8C3B47" />
            </marker>
            <marker id="n1ArrowBlue" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 9 4.5, 0 9" fill="#2B6CB0" />
            </marker>
            <marker id="n1ArrowGold" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 9 4.5, 0 9" fill="#D97706" />
            </marker>
          </defs>
          <rect x="0" y="162" width="640" height="53" fill={frictionCoeff > 0 ? "#8C674E" : "#B8D8E8"} />
          <line x1="0" y1="162" x2="640" y2="162" stroke="#243447" strokeWidth="2.5" />
          {Array.from({ length: 13 }).map((_, i) => (
            <g key={i} transform={`translate(${40 + i * 48}, 162)`}>
              <line x1="0" y1="0" x2="0" y2="10" stroke="#FFF8E7" strokeWidth="1.5" />
              <text x="-8" y="26" fontSize="11" fill="#FFF8E7" fontFamily="monospace">
                {i * 3}m
              </text>
            </g>
          ))}
          <text x="14" y="204" fontSize="12" fill="#FFF8E7" fontWeight="600">
            Bề mặt: {frictionCoeff === 0 ? "Băng siêu nhẵn không ma sát (μ = 0)" : `Sàn gỗ có ma sát (μ = ${frictionCoeff})`}
          </text>

          <g transform={`translate(${cartScreenX}, 106)`}>
            <rect x="0" y="18" width="96" height="30" rx="6" fill="#74513C" stroke="#243447" strokeWidth="2" />
            <rect x="8" y="24" width="80" height="14" rx="3" fill="#C99A43" opacity="0.35" />
            <circle cx="22" cy="52" r="10" fill="#243447" stroke="#C99A43" strokeWidth="2.5" />
            <circle cx="74" cy="52" r="10" fill="#243447" stroke="#C99A43" strokeWidth="2.5" />
            <g transform={`translate(${26 + st.topBoxOffset * 18}, -12)`}>
              <rect x="0" y="0" width="42" height="30" rx="4" fill="#F6CD91" stroke="#74513C" strokeWidth="2" />
              <text x="8" y="20" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#243447">
                {mass}kg
              </text>
            </g>
            {showVectors && (
              <g>
                <line x1="48" y1="24" x2="48" y2="-16" stroke="#2B6CB0" strokeWidth="2.5" markerEnd="url(#n1ArrowBlue)" />
                <text x="53" y="-8" fontSize="9.5" fill="#2B6CB0" fontWeight="bold">N</text>
                <line x1="48" y1="40" x2="48" y2="74" stroke="#D97706" strokeWidth="2.5" markerEnd="url(#n1ArrowGold)" />
                <text x="53" y="72" fontSize="9.5" fill="#D97706" fontWeight="bold">P=mg</text>
              </g>
            )}
            {showVectors && Math.abs(appliedForce) > 0.2 && (
              <g>
                <line
                  x1={appliedForce > 0 ? 96 : 0}
                  y1="32"
                  x2={appliedForce > 0 ? 96 + appliedForce * 1.1 : appliedForce * 1.1}
                  y2="32"
                  stroke="#426B57"
                  strokeWidth="4"
                  markerEnd="url(#n1ArrowGreen)"
                />
                <text x="102" y="24" fontSize="11" fill="#426B57" fontWeight="bold">
                  F = {appliedForce} N
                </text>
              </g>
            )}
            {showVectors && Math.abs(st.frictionForce) > 0.2 && (
              <g>
                <line
                  x1="48"
                  y1="56"
                  x2={48 + Math.sign(st.frictionForce) * Math.min(80, Math.abs(st.frictionForce) * 2)}
                  y2="56"
                  stroke="#8C3B47"
                  strokeWidth="3.5"
                  markerEnd="url(#n1ArrowRed)"
                />
                <text x="4" y="10" fontSize="11" fill="#8C3B47" fontWeight="bold">
                  F_ms = {st.frictionForce.toFixed(1)} N
                </text>
              </g>
            )}
          </g>

          {st.braked && (
            <g transform="translate(390, 22)">
              <rect x="0" y="0" width="232" height="44" rx="10" fill="#8C3B47" />
              <text x="12" y="19" fill="#FFF8E7" fontSize="12" fontWeight="bold">
                XE PHANH ĐỘT NGỘT!
              </text>
              <text x="12" y="36" fill="#F4E4C1" fontSize="11">
                Hộp gỗ tiếp tục lao tới do quán tính!
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-3">
          <div className="text-xs text-[#74513C]">Hợp lực ΣF</div>
          <div className="text-lg font-bold text-[#243447]">{res.netForce} N</div>
        </div>
        <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-3">
          <div className="text-xs text-[#74513C]">Vận tốc v</div>
          <div className="text-lg font-bold text-[#426B57]">{res.velocity} m/s</div>
        </div>
        <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-3">
          <div className="text-xs text-[#74513C]">Gia tốc a</div>
          <div className="text-lg font-bold text-[#8C3B47]">{res.acceleration} m/s²</div>
        </div>
        <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-3">
          <div className="text-xs text-[#74513C]">Quãng đường x</div>
          <div className="text-lg font-bold text-[#243447]">{res.position} m</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ParameterSlider label="Khối lượng" symbol="m" value={mass} min={0.5} max={50} step={0.5} unit="kg" onChange={setMass} />
          <ParameterSlider label="Vận tốc đầu" symbol="v₀" value={initialVelocity} min={-20} max={20} step={0.5} unit="m/s" onChange={setInitialVelocity} />
          <ParameterSlider label="Hệ số ma sát" symbol="μ" value={frictionCoeff} min={0} max={1} step={0.05} unit="" onChange={setFrictionCoeff} />
          <ParameterSlider label="Lực tác dụng" symbol="F" value={appliedForce} min={-100} max={100} step={2} unit="N" onChange={setAppliedForce} />
        </div>
        <div className="lg:col-span-6 rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/45 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-serif font-bold text-sm text-[#243447]">Đồ thị Vận tốc theo Thời gian v(t)</span>
            <MathFormula latex="\sum \vec{F} = 0 \Rightarrow \vec{v} = \text{const}" className="text-xs" />
          </div>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series.length ? series : [{ t: 0, v: initialVelocity }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8D8B5" />
                <XAxis dataKey="t" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="v" name="v (m/s)" stroke="#426B57" strokeWidth={2.5} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs sm:text-sm text-[#3B2D1F] mt-2 bg-[#F4E4C1]/50 rounded-xl p-2.5 leading-relaxed">
            <strong>Giải thích Định luật I Newton:</strong> Phản lực <span className="text-[#2B6CB0] font-semibold">N</span> cân bằng với Trọng lực <span className="text-[#D97706] font-semibold">P</span> theo phương đứng.{" "}
            {frictionCoeff === 0 && Math.abs(appliedForce) === 0
              ? "Khi hợp lực phương ngang = 0, xe bảo toàn trạng thái đứng yên hoặc chuyển động thẳng đều mãi mãi!"
              : scenario === "sudden-stop"
              ? "Khi xe phanh đột ngột, hộp gỗ bên trên tiếp tục giữ vận tốc cũ do quán tính nên bị xô trượt về phía trước!"
              : "Lực ma sát cản ngược chiều chuyển động làm gia tốc âm nên xe giảm tốc dần tới khi dừng hẳn."}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PHY02 — Newton's Second Law (Dual-Cart Comparison & Removable Boxes)
 * ==========================================================================*/
export function Newton2Sim({ onTelemetry, onSaveRequest }: SimCallbacks) {
  const [boxesA, setBoxesA] = useState(1);
  const [boxesB, setBoxesB] = useState(2);
  const [appliedForceA, setAppliedForceA] = useState(20);
  const [appliedForceB, setAppliedForceB] = useState(20);
  const [frictionCoeff, setFrictionCoeff] = useState(0);
  const [compareMode, setCompareMode] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);
  const [trials, setTrials] = useState<Array<{ id: number; mA: number; fA: number; aA: number; mB: number; fB: number; aB: number }>>([]);

  const massA = boxesA * 5;
  const massB = boxesB * 5;
  const engineRef = useRef(new NewtonSecondLawEngine({ massA: 5, appliedForceA: 20, massB: 10, appliedForceB: 20, frictionCoeff: 0, compareMode: true }));
  const runnerRef = useRef(new FixedTimestepRunner(1 / 120, 8));
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  useEffect(() => {
    engineRef.current.updateParameters({ massA, appliedForceA, massB, appliedForceB, frictionCoeff, compareMode });
    setTick((t) => t + 1);
  }, [massA, appliedForceA, massB, appliedForceB, frictionCoeff, compareMode]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!document.hidden && running) {
        runnerRef.current.advance((now - last) / 1000, speed, (dt) => engineRef.current.step(dt));
        setTick((t) => t + 1);
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, speed]);

  useEffect(() => {
    telemetryRef.current?.(
      { massA, appliedForceA, massB, appliedForceB, frictionCoeff },
      engineRef.current.getResults()
    );
  }, [tick, massA, appliedForceA, massB, appliedForceB, frictionCoeff]);

  const st = engineRef.current.getState();
  const res = engineRef.current.getResults();
  const series = engineRef.current.getRecorder().getTimeSeries().slice(-80);

  const xA = 44 + Math.min(480, Math.max(0, st.cartA.position * 14));
  const xB = 44 + Math.min(480, Math.max(0, st.cartB.position * 14));

  return (
    <div className="space-y-4">
      <ExperimentToolbar
        running={running}
        speed={speed}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={() => {
          setRunning(false);
          engineRef.current.reset();
          setTick((t) => t + 1);
        }}
        onStep={() => {
          engineRef.current.step(0.1);
          setTick((t) => t + 1);
        }}
        onSpeedChange={setSpeed}
        onSave={
          onSaveRequest
            ? () =>
                onSaveRequest({
                  parameters: { massA, appliedForceA, massB, appliedForceB, frictionCoeff },
                  results: res,
                  csv: engineRef.current.getRecorder().exportCSV(),
                })
            : undefined
        }
        extraToggles={
          <button
            type="button"
            onClick={() => setCompareMode((c) => !c)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              compareMode ? "bg-[#C99A43] text-[#243447]" : "bg-[#FFF8E7]/10 text-[#FFF8E7]"
            }`}
          >
            {compareMode ? "Đang so sánh 2 xe" : "Chế độ 1 xe"}
          </button>
        }
      />

      <div className="rounded-2xl border border-[#C99A43]/60 bg-[#FFF8E7] overflow-hidden">
        <svg viewBox="0 0 640 245" className="w-full h-auto max-h-[290px] mx-auto block" role="img" aria-label="Mô phỏng Định luật II Newton">
          <defs>
            <marker id="n2ArrowGreen" markerWidth="12" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 12 5, 0 10" fill="#426B57" />
            </marker>
            <marker id="n2ArrowRed" markerWidth="12" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 12 5, 0 10" fill="#8C3B47" />
            </marker>
            <marker id="n2ArrowFric" markerWidth="10" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 10 4, 0 8" fill="#C99A43" />
            </marker>
          </defs>
          <rect x="0" y="96" width="640" height="16" fill="#74513C" />
          {[0, 5, 10, 15, 20, 25, 30, 35].map((m) => (
            <g key={`rulerA-${m}`} transform={`translate(${44 + m * 14}, 96)`}>
              <line x1="0" y1="0" x2="0" y2="6" stroke="#F4E4C1" strokeWidth="1.2" />
              <text x="0" y="13" textAnchor="middle" fill="#F4E4C1" fontSize="8" fontFamily="monospace">{m}m</text>
            </g>
          ))}
          <text x="14" y="24" fontSize="13" fontWeight="bold" fill="#426B57">
            Xe A: m = {massA} kg · F = {appliedForceA} N ⇒ a = {res.acceleration} m/s²
          </text>
          <g transform={`translate(${xA}, 52)`}>
            <rect x="0" y="14" width="90" height="24" rx="5" fill="#426B57" stroke="#243447" strokeWidth="2" />
            {Array.from({ length: boxesA }).map((_, idx) => (
              <rect key={idx} x={8 + idx * 19} y="-4" width="17" height="18" rx="3" fill="#F6CD91" stroke="#74513C" strokeWidth="1.5" />
            ))}
            <circle cx="20" cy="40" r="7" fill="#243447" />
            <circle cx="70" cy="40" r="7" fill="#243447" />
            {Math.abs(appliedForceA) > 0 && (
              <g>
                <line x1={appliedForceA > 0 ? 90 : 0} y1="26" x2={(appliedForceA > 0 ? 90 : 0) + appliedForceA * 1.4} y2="26" stroke="#426B57" strokeWidth="4" markerEnd="url(#n2ArrowGreen)" />
                <text x={(appliedForceA > 0 ? 94 : -34) + appliedForceA * 0.7} y="16" fontSize="10" fontWeight="bold" fill="#426B57">F={appliedForceA}N</text>
              </g>
            )}
            {frictionCoeff > 0 && Math.abs(st.cartA.velocity) > 0.05 && (
              <line x1="45" y1="42" x2={st.cartA.velocity > 0 ? 45 - Math.min(40, frictionCoeff * massA * 2) : 45 + Math.min(40, frictionCoeff * massA * 2)} y2="42" stroke="#C99A43" strokeWidth="2.5" markerEnd="url(#n2ArrowFric)" />
            )}
          </g>

          {compareMode && (
            <>
              <rect x="0" y="212" width="640" height="16" fill="#74513C" />
              {[0, 5, 10, 15, 20, 25, 30, 35].map((m) => (
                <g key={`rulerB-${m}`} transform={`translate(${44 + m * 14}, 212)`}>
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#F4E4C1" strokeWidth="1.2" />
                  <text x="0" y="13" textAnchor="middle" fill="#F4E4C1" fontSize="8" fontFamily="monospace">{m}m</text>
                </g>
              ))}
              <text x="14" y="138" fontSize="13" fontWeight="bold" fill="#8C3B47">
                Xe B: m = {massB} kg · F = {appliedForceB} N ⇒ a = {res.accelerationB} m/s²
              </text>
              <g transform={`translate(${xB}, 168)`}>
                <rect x="0" y="14" width="90" height="24" rx="5" fill="#8C3B47" stroke="#243447" strokeWidth="2" />
                {Array.from({ length: boxesB }).map((_, idx) => (
                  <rect key={idx} x={8 + idx * 19} y="-4" width="17" height="18" rx="3" fill="#F6CD91" stroke="#74513C" strokeWidth="1.5" />
                ))}
                <circle cx="20" cy="40" r="7" fill="#243447" />
                <circle cx="70" cy="40" r="7" fill="#243447" />
                {Math.abs(appliedForceB) > 0 && (
                  <g>
                    <line x1={appliedForceB > 0 ? 90 : 0} y1="26" x2={(appliedForceB > 0 ? 90 : 0) + appliedForceB * 1.4} y2="26" stroke="#8C3B47" strokeWidth="4" markerEnd="url(#n2ArrowRed)" />
                    <text x={(appliedForceB > 0 ? 94 : -34) + appliedForceB * 0.7} y="16" fontSize="10" fontWeight="bold" fill="#8C3B47">F={appliedForceB}N</text>
                  </g>
                )}
                {frictionCoeff > 0 && Math.abs(st.cartB.velocity) > 0.05 && (
                  <line x1="45" y1="42" x2={st.cartB.velocity > 0 ? 45 - Math.min(40, frictionCoeff * massB * 2) : 45 + Math.min(40, frictionCoeff * massB * 2)} y2="42" stroke="#C99A43" strokeWidth="2.5" markerEnd="url(#n2ArrowFric)" />
                )}
              </g>
            </>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-xl bg-[#FFFDF7] border border-[#426B57]/40 p-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-serif font-bold text-[#426B57]">Xe A ({massA} kg = {boxesA} hộp gỗ)</span>
              <div className="flex gap-1.5">
                <AcademyButton variant="secondary" onClick={() => setBoxesA((b) => Math.max(1, b - 1))}>− Bớt hộp</AcademyButton>
                <AcademyButton variant="primary" onClick={() => setBoxesA((b) => Math.min(4, b + 1))}>+ Thêm hộp</AcademyButton>
              </div>
            </div>
            <ParameterSlider label="Lực đẩy xe A" symbol="F_A" value={appliedForceA} min={-60} max={80} step={1} unit="N" onChange={setAppliedForceA} />
          </div>

          {compareMode && (
            <div className="rounded-xl bg-[#FFFDF7] border border-[#8C3B47]/40 p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-serif font-bold text-[#8C3B47]">Xe B ({massB} kg = {boxesB} hộp gỗ)</span>
                <div className="flex gap-1.5">
                  <AcademyButton variant="secondary" onClick={() => setBoxesB((b) => Math.max(1, b - 1))}>− Bớt hộp</AcademyButton>
                  <AcademyButton variant="burgundy" onClick={() => setBoxesB((b) => Math.min(4, b + 1))}>+ Thêm hộp</AcademyButton>
                </div>
              </div>
              <ParameterSlider label="Lực đẩy xe B" symbol="F_B" value={appliedForceB} min={-60} max={80} step={1} unit="N" onChange={setAppliedForceB} />
            </div>
          )}
          <ParameterSlider label="Hệ số ma sát sàn" symbol="μ" value={frictionCoeff} min={0} max={0.6} step={0.05} unit="" onChange={setFrictionCoeff} />
        </div>

        <div className="lg:col-span-6 rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/45 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="font-serif font-bold text-[#243447]">So sánh vận tốc v(t) của Xe A & Xe B</span>
            <MathFormula latex="a = \frac{F_{\text{net}}}{m}" className="text-sm" />
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series.length ? series : [{ t: 0, vA: 0, vB: 0 }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8D8B5" />
                <XAxis dataKey="t" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="vA" name="v Xe A (m/s)" stroke="#426B57" strokeWidth={2.5} dot={false} isAnimationActive={false} />
                {compareMode && (
                  <Line type="monotone" dataKey="vB" name="v Xe B (m/s)" stroke="#8C3B47" strokeWidth={2.5} dot={false} isAnimationActive={false} />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="text-sm text-[#4A433B] mt-3 bg-[#F4E4C1]/45 rounded-xl p-3 space-y-2">
            <p>
              <strong>Tại sao lại xảy ra?</strong> Xe A ({massA} kg) đạt gia tốc <strong>{res.acceleration} m/s²</strong>, còn Xe B ({massB} kg) đạt <strong>{res.accelerationB} m/s²</strong>. Với cùng hợp lực, xe nặng hơn có mức quán tính lớn hơn nên tăng tốc chậm hơn (tỉ lệ nghịch với khối lượng).
            </p>
            {compareMode && (
              <div className="space-y-1 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-12 text-[#426B57] font-bold">a_A</span>
                  <div className="flex-1 h-2.5 rounded-full bg-[#FFFDF7] border border-[#C99A43]/40 overflow-hidden">
                    <div className="h-full bg-[#426B57]" style={{ width: `${Math.min(100, Math.abs(res.acceleration) * 8)}%` }} />
                  </div>
                  <span className="w-16 text-right">{res.acceleration} m/s²</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-12 text-[#8C3B47] font-bold">a_B</span>
                  <div className="flex-1 h-2.5 rounded-full bg-[#FFFDF7] border border-[#C99A43]/40 overflow-hidden">
                    <div className="h-full bg-[#8C3B47]" style={{ width: `${Math.min(100, Math.abs(res.accelerationB) * 8)}%` }} />
                  </div>
                  <span className="w-16 text-right">{res.accelerationB} m/s²</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Multi-Trial Comparison Table */}
      <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/45 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-serif font-bold text-sm text-[#243447]">Bảng Ghi Nhận & So Sánh Các Lần Thí Nghiệm</span>
          <div className="flex gap-2">
            <AcademyButton
              variant="gold"
              onClick={() =>
                setTrials((prev) => [
                  { id: prev.length + 1, mA: massA, fA: appliedForceA, aA: res.acceleration, mB: massB, fB: appliedForceB, aB: res.accelerationB },
                  ...prev.slice(0, 5),
                ])
              }
            >
              + Chụp mốc thí nghiệm hiện tại
            </AcademyButton>
            {trials.length > 0 && (
              <AcademyButton variant="ghost" onClick={() => setTrials([])}>Xóa bảng</AcademyButton>
            )}
          </div>
        </div>
        {trials.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono text-left">
              <thead>
                <tr className="border-b border-[#C99A43]/40 text-[#74513C]">
                  <th className="py-1.5 pr-3">Lần</th>
                  <th className="py-1.5 pr-3">m_A (kg)</th>
                  <th className="py-1.5 pr-3">F_A (N)</th>
                  <th className="py-1.5 pr-3 text-[#426B57]">a_A (m/s²)</th>
                  <th className="py-1.5 pr-3">m_B (kg)</th>
                  <th className="py-1.5 pr-3">F_B (N)</th>
                  <th className="py-1.5 text-[#8C3B47]">a_B (m/s²)</th>
                </tr>
              </thead>
              <tbody>
                {trials.map((tr) => (
                  <tr key={tr.id} className="border-b border-[#C99A43]/20">
                    <td className="py-1.5 pr-3 font-bold">#{tr.id}</td>
                    <td className="py-1.5 pr-3">{tr.mA}</td>
                    <td className="py-1.5 pr-3">{tr.fA}</td>
                    <td className="py-1.5 pr-3 font-bold text-[#426B57]">{tr.aA}</td>
                    <td className="py-1.5 pr-3">{tr.mB}</td>
                    <td className="py-1.5 pr-3">{tr.fB}</td>
                    <td className="py-1.5 font-bold text-[#8C3B47]">{tr.aB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-[#5A4636]">
            Nhấn &ldquo;+ Chụp mốc thí nghiệm hiện tại&rdquo; sau mỗi lần thay đổi lực hoặc thêm hộp gỗ để đối chiếu tỉ lệ giữa F, m và a!
          </p>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * PHY03 — Newton's Third Law (5 Scenes)
 * ==========================================================================*/
export function Newton3Sim({ onTelemetry, onSaveRequest }: SimCallbacks) {
  const [scene, setScene] = useState<"skaters" | "spring-carts" | "boat-step" | "balloon" | "rocket">("skaters");
  const [massA, setMassA] = useState(40);
  const [massB, setMassB] = useState(80);
  const [pushForce, setPushForce] = useState(80);
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);

  const engineRef = useRef(new NewtonThirdLawEngine({ scene: "skaters", massA: 40, massB: 80, pushForce: 80, pushDuration: 0.6 }));
  const runnerRef = useRef(new FixedTimestepRunner(1 / 120, 8));
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  useEffect(() => {
    engineRef.current.updateParameters({ scene, massA, massB, pushForce });
    if (engineRef.current.getState().time === 0) engineRef.current.reset();
    setTick((t) => t + 1);
  }, [scene, massA, massB, pushForce]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!document.hidden && running) {
        runnerRef.current.advance((now - last) / 1000, speed, (dt) => engineRef.current.step(dt));
        setTick((t) => t + 1);
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, speed]);

  useEffect(() => {
    telemetryRef.current?.({ scene, massA, massB, pushForce }, engineRef.current.getResults());
  }, [tick, scene, massA, massB, pushForce]);

  const st = engineRef.current.getState();
  const res = engineRef.current.getResults();

  const posAX = Math.max(40, 260 + st.posA * 48);
  const posBX = Math.min(540, 320 + st.posB * 48);

  const sceneLabels: Record<typeof scene, [string, string, string]> = {
    skaters: ["Hai học sinh trên ván trượt", "Bạn A", "Bạn B"],
    "spring-carts": ["Hai xe đẩy nén lò xo", "Xe A", "Xe B"],
    "boat-step": ["Bước từ thuyền nhỏ lên bờ", "Thuyền", "Người bước"],
    balloon: ["Bóng bay xì khí phản lực", "Vỏ bóng bay", "Luồng khí"],
    rocket: ["Mô hình đẩy tên lửa vũ trụ", "Thân tên lửa", "Khí phụt"],
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(sceneLabels) as Array<typeof scene>).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setScene(k);
              setRunning(false);
              engineRef.current.reset();
            }}
            className={`px-3 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
              scene === k ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
            }`}
          >
            {sceneLabels[k][0]}
          </button>
        ))}
      </div>

      <ExperimentToolbar
        running={running}
        speed={speed}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={() => {
          setRunning(false);
          engineRef.current.reset();
          setTick((t) => t + 1);
        }}
        onStep={() => {
          engineRef.current.step(0.05);
          setTick((t) => t + 1);
        }}
        onSpeedChange={setSpeed}
        onSave={onSaveRequest ? () => onSaveRequest({ parameters: { scene, massA, massB, pushForce }, results: res, csv: engineRef.current.getRecorder().exportCSV() }) : undefined}
      />

      <div className="rounded-2xl border border-[#C99A43]/60 bg-[#FFF8E7] overflow-hidden">
        <svg viewBox="0 0 640 205" className="w-full h-auto max-h-[260px] mx-auto block" role="img" aria-label="Mô phỏng Định luật III Newton">
          <defs>
            <marker id="n3ArrowRed" markerWidth="12" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 12 5, 0 10" fill="#8C3B47" />
            </marker>
          </defs>
          <rect x="0" y="154" width="640" height="51" fill={scene === "boat-step" ? "#A9D9EE" : scene === "rocket" ? "#1E2D3D" : "#D6C4A3"} />
          {scene === "boat-step" && (
            <path d="M 0 164 Q 40 156 80 164 T 160 164 T 240 164 T 320 164 T 400 164 T 480 164 T 560 164 T 640 164" fill="none" stroke="#FFF8E7" strokeWidth="2" opacity="0.6" />
          )}
          {scene === "spring-carts" && st.time < 0.7 && (
            <path
              d={`M ${posAX + 64} 122 L ${posAX + 74} 112 L ${posAX + 84} 132 L ${(posAX + 64 + posBX) / 2} 112 L ${posBX - 10} 132 L ${posBX} 122`}
              fill="none"
              stroke="#C99A43"
              strokeWidth="3"
            />
          )}
          <g transform={`translate(${posAX}, 90)`}>
            {scene === "balloon" ? (
              <ellipse cx="32" cy="30" rx="34" ry="22" fill="#426B57" stroke="#243447" strokeWidth="2" />
            ) : scene === "boat-step" ? (
              <path d="M -4 38 L 68 38 L 56 58 L 8 58 Z" fill="#74513C" stroke="#243447" strokeWidth="2" />
            ) : scene === "rocket" ? (
              <path d="M 0 32 L 22 10 L 64 16 L 64 48 L 22 54 Z" fill="#426B57" stroke="#C99A43" strokeWidth="2" />
            ) : (
              <rect x="0" y="10" width="64" height="44" rx="10" fill="#426B57" stroke="#243447" strokeWidth="2" />
            )}
            {(scene === "skaters" || scene === "spring-carts") && (
              <>
                <circle cx="16" cy="58" r="6" fill="#243447" />
                <circle cx="48" cy="58" r="6" fill="#243447" />
              </>
            )}
            <text x="32" y="34" textAnchor="middle" fontSize="10.5" fill="#FFF8E7" fontWeight="bold">{sceneLabels[scene][1]}</text>
            <text x="32" y="48" textAnchor="middle" fontSize="9.5" fill="#F4E4C1" fontFamily="monospace">{massA}kg</text>
            {(Math.abs(st.forceOnA) > 0.1 || st.time === 0) && (
              <>
                <line x1="0" y1="30" x2={-Math.min(72, pushForce * 0.55)} y2="30" stroke="#8C3B47" strokeWidth="4" markerEnd="url(#n3ArrowRed)" />
                <text x="-68" y="18" fontSize="10.5" fill="#8C3B47" fontWeight="bold">F_BA = −{pushForce}N</text>
              </>
            )}
          </g>

          <g transform={`translate(${posBX}, 90)`}>
            {scene === "rocket" || scene === "balloon" ? (
              <ellipse cx="32" cy="32" rx="28" ry="18" fill="#F6CD91" fillOpacity="0.8" stroke="#8C3B47" strokeWidth="2" strokeDasharray="4 2" />
            ) : (
              <rect x="0" y="10" width="64" height="44" rx="10" fill="#243447" stroke="#C99A43" strokeWidth="2" />
            )}
            {(scene === "skaters" || scene === "spring-carts") && (
              <>
                <circle cx="16" cy="58" r="6" fill="#243447" />
                <circle cx="48" cy="58" r="6" fill="#243447" />
              </>
            )}
            <text x="32" y="34" textAnchor="middle" fontSize="10.5" fill={scene === "rocket" || scene === "balloon" ? "#243447" : "#FFF8E7"} fontWeight="bold">{sceneLabels[scene][2]}</text>
            <text x="32" y="48" textAnchor="middle" fontSize="9.5" fill={scene === "rocket" || scene === "balloon" ? "#74513C" : "#F6CD91"} fontFamily="monospace">{massB}kg</text>
            {(Math.abs(st.forceOnB) > 0.1 || st.time === 0) && (
              <>
                <line x1="64" y1="30" x2={64 + Math.min(72, pushForce * 0.55)} y2="30" stroke="#8C3B47" strokeWidth="4" markerEnd="url(#n3ArrowRed)" />
                <text x="66" y="18" fontSize="10.5" fill="#8C3B47" fontWeight="bold">F_AB = +{pushForce}N</text>
              </>
            )}
          </g>
          <text x="320" y="186" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={scene === "rocket" ? "#F6CD91" : "#243447"}>
            {st.time > 0 && Math.abs(st.forceOnA) < 0.1
              ? "Đã kết thúc thời gian tương tác (F = 0): hai vật chuyển động đều ngược chiều, bảo toàn động lượng Σp = 0!"
              : "Cặp lực F_AB và F_BA luôn cùng độ lớn, ngược chiều và đặt vào HAI vật khác nhau!"}
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <ParameterSlider label="Khối lượng vật A" symbol="m_A" value={massA} min={10} max={120} step={5} unit="kg" onChange={setMassA} />
        <ParameterSlider label="Khối lượng vật B" symbol="m_B" value={massB} min={10} max={120} step={5} unit="kg" onChange={setMassB} />
        <ParameterSlider label="Độ lớn lực tương tác" symbol="F" value={pushForce} min={10} max={160} step={5} unit="N" onChange={setPushForce} />
      </div>

      <div className="rounded-xl bg-[#F4E4C1]/55 border border-[#C99A43]/50 p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-sm">
          <div>Gia tốc vật A: <strong className="text-[#426B57]">{res.accelerationA} m/s²</strong></div>
          <div>Gia tốc vật B: <strong className="text-[#243447]">{res.accelerationB} m/s²</strong></div>
          <div>Tổng động lượng hệ: <strong className="text-[#8C3B47]">{res.totalMomentum} kg·m/s</strong></div>
        </div>
        <div className="space-y-1 text-xs font-mono pt-1 border-t border-[#C99A43]/35">
          <div className="flex items-center gap-2">
            <span className="w-16 text-[#426B57] font-bold">|a_A| ({massA}kg)</span>
            <div className="flex-1 h-2.5 rounded-full bg-[#FFFDF7] border border-[#C99A43]/40 overflow-hidden">
              <div className="h-full bg-[#426B57]" style={{ width: `${Math.min(100, Math.abs(res.accelerationA) * 18)}%` }} />
            </div>
            <span className="w-16 text-right">{Math.abs(res.accelerationA)} m/s²</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-16 text-[#243447] font-bold">|a_B| ({massB}kg)</span>
            <div className="flex-1 h-2.5 rounded-full bg-[#FFFDF7] border border-[#C99A43]/40 overflow-hidden">
              <div className="h-full bg-[#243447]" style={{ width: `${Math.min(100, Math.abs(res.accelerationB) * 18)}%` }} />
            </div>
            <span className="w-16 text-right">{Math.abs(res.accelerationB)} m/s²</span>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-[#3B2D1F] leading-relaxed">
          <strong>Vì sao cặp lực Trực đối F_AB và F_BA KHÔNG tự triệt tiêu?</strong> Vì hai lực này tác dụng vào <strong>HAI vật khác nhau</strong> (một lực đẩy vật A, một lực đẩy vật B). Vật nào nhẹ hơn sẽ có độ lớn gia tốc lớn hơn theo tỉ lệ nghịch khối lượng (<span className="font-mono">|a_A| / |a_B| = m_B / m_A</span>)!
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
 * PHY04 — Free Fall (Vacuum vs Air Resistance, Earth/Moon/Mars, 5 Objects)
 * ==========================================================================*/
export function FreeFallSim({ onTelemetry, onSaveRequest }: SimCallbacks) {
  const [height, setHeight] = useState(25);
  const [gravity, setGravity] = useState(9.8);
  const [airResistance, setAirResistance] = useState(false);
  const [objectA, setObjectA] = useState<FallObjectKey>("metal-ball");
  const [objectB, setObjectB] = useState<FallObjectKey>("feather");
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);

  const engineRef = useRef(new FreeFallEngine({ height: 25, gravity: 9.8, airResistance: false, objectA: "metal-ball", objectB: "feather" }));
  const runnerRef = useRef(new FixedTimestepRunner(1 / 120, 8));
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  useEffect(() => {
    engineRef.current.initialize({ height, gravity, initialVelocity: 0, airResistance, objectA, objectB, planet: "earth" });
    setRunning(false);
    setTick((t) => t + 1);
  }, [height, gravity, airResistance, objectA, objectB]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!document.hidden && running) {
        runnerRef.current.advance((now - last) / 1000, speed, (dt) => engineRef.current.step(dt));
        setTick((t) => t + 1);
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, speed]);

  useEffect(() => {
    telemetryRef.current?.({ height, gravity, airResistance, objectA, objectB }, engineRef.current.getResults());
  }, [tick, height, gravity, airResistance, objectA, objectB]);

  const st = engineRef.current.getState();
  const res = engineRef.current.getResults();

  const yA = 26 + (st.bodyA.distance / Math.max(1, height)) * 185;
  const yB = 26 + (st.bodyB.distance / Math.max(1, height)) * 185;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(PLANET_GRAVITIES).map(([id, pl]) => (
          <button
            key={id}
            type="button"
            onClick={() => setGravity(pl.g)}
            className={`px-3 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
              Math.abs(gravity - pl.g) < 0.05 ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
            }`}
          >
            {pl.nameVi} (g = {pl.g})
          </button>
        ))}
        <button
          type="button"
          onClick={() => setAirResistance((a) => !a)}
          className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
            !airResistance ? "bg-[#426B57] text-[#FFF8E7] border-[#2F4E3E]" : "bg-[#8C3B47] text-[#FFF8E7] border-[#61252E]"
          }`}
        >
          {airResistance ? "Có sức cản không khí" : "Ống chân không (Không khí = 0)"}
        </button>
      </div>

      <ExperimentToolbar
        running={running}
        speed={speed}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={() => {
          setRunning(false);
          engineRef.current.reset();
          setTick((t) => t + 1);
        }}
        onStep={() => {
          engineRef.current.step(0.1);
          setTick((t) => t + 1);
        }}
        onSpeedChange={setSpeed}
        onSave={onSaveRequest ? () => onSaveRequest({ parameters: { height, gravity, airResistance, objectA, objectB }, results: res, csv: engineRef.current.getRecorder().exportCSV() }) : undefined}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 rounded-2xl border border-[#C99A43]/60 bg-gradient-to-b from-[#243447] to-[#3B526B] p-3">
          <svg viewBox="0 0 360 265" className="w-full h-auto block" role="img" aria-label="Ống rơi tự do có vector trọng lực và lực cản">
            <defs>
              <marker id="ffGravArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#F6CD91" />
              </marker>
              <marker id="ffDragArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#F3B8B8" />
              </marker>
            </defs>
            {/* Vacuum valve & digital chronometer header */}
            <rect x="65" y="4" width="136" height="18" rx="6" fill={airResistance ? "#8C3B47" : "#426B57"} stroke="#C99A43" strokeWidth="1" />
            <text x="133" y="16" textAnchor="middle" fill="#FFF8E7" fontSize="9" fontWeight="bold" fontFamily="monospace">
              {airResistance ? "KHÍ QUYỂN: CÓ CẢN" : "VAN HÚT CHÂN KHÔNG"}
            </text>
            <rect x="212" y="4" width="83" height="18" rx="6" fill="#182534" stroke="#C99A43" strokeWidth="1" />
            <text x="253" y="16" textAnchor="middle" fill="#F6CD91" fontSize="9.5" fontFamily="monospace">
              t = {res.time}s
            </text>

            {/* Glass Vacuum Cylinder */}
            <rect x="65" y="24" width="230" height="214" rx="14" fill="#FFF8E7" fillOpacity={airResistance ? "0.18" : "0.08"} stroke="#C99A43" strokeWidth="2.5" />
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => (
              <g key={frac} transform={`translate(18, ${36 + frac * 185})`}>
                <line x1="36" y1="0" x2="46" y2="0" stroke="#F4E4C1" strokeWidth="1.5" />
                <text x="0" y="4" fill="#F4E4C1" fontSize="10" fontFamily="monospace">
                  {(frac * height).toFixed(0)}m
                </text>
              </g>
            ))}

            {/* Body A + Gravity & Drag Vectors */}
            <line x1="135" y1={yA + 10} x2="135" y2={Math.min(230, yA + 32)} stroke="#F6CD91" strokeWidth="2.5" markerEnd="url(#ffGravArrow)" />
            <text x="143" y={Math.min(228, yA + 30)} fill="#F6CD91" fontSize="8.5" fontFamily="monospace">P</text>
            {airResistance && res.velocity > 0.2 && (
              <>
                <line x1="135" y1={yA - 10} x2="135" y2={Math.max(30, yA - 28)} stroke="#F3B8B8" strokeWidth="2.2" markerEnd="url(#ffDragArrow)" />
                <text x="143" y={Math.max(34, yA - 18)} fill="#F3B8B8" fontSize="8.5" fontFamily="monospace">F_cản</text>
              </>
            )}
            <circle cx="135" cy={yA + 10} r="13" fill={FALL_OBJECTS[objectA].color} stroke="#FFF8E7" strokeWidth="2" />
            <text x="98" y="254" fill="#FFF8E7" fontSize="11" fontWeight="bold">{FALL_OBJECTS[objectA].nameVi}</text>

            {/* Body B + Gravity & Drag Vectors */}
            <line x1="225" y1={yB + 10} x2="225" y2={Math.min(230, yB + 32)} stroke="#F6CD91" strokeWidth="2.5" markerEnd="url(#ffGravArrow)" />
            <text x="233" y={Math.min(228, yB + 30)} fill="#F6CD91" fontSize="8.5" fontFamily="monospace">P</text>
            {airResistance && res.velocityB > 0.2 && (
              <>
                <line x1="225" y1={yB - 10} x2="225" y2={Math.max(30, yB - 28)} stroke="#F3B8B8" strokeWidth="2.2" markerEnd="url(#ffDragArrow)" />
                <text x="233" y={Math.max(34, yB - 18)} fill="#F3B8B8" fontSize="8.5" fontFamily="monospace">F_cản</text>
              </>
            )}
            <circle cx="225" cy={yB + 10} r="11" fill={FALL_OBJECTS[objectB].color} stroke="#C99A43" strokeWidth="2" />
            <text x="192" y="254" fill="#F6CD91" fontSize="11" fontWeight="bold">{FALL_OBJECTS[objectB].nameVi}</text>
            <line x1="65" y1="234" x2="295" y2="234" stroke="#C99A43" strokeWidth="4" />
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <label className="text-xs font-semibold text-[#243447]">
              Vật A
              <select value={objectA} onChange={(e) => setObjectA(e.target.value as FallObjectKey)} className="mt-1 w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm">
                {Object.entries(FALL_OBJECTS).map(([k, v]) => (
                  <option key={k} value={k}>{v.nameVi}</option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-[#243447]">
              Vật B
              <select value={objectB} onChange={(e) => setObjectB(e.target.value as FallObjectKey)} className="mt-1 w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm">
                {Object.entries(FALL_OBJECTS).map(([k, v]) => (
                  <option key={k} value={k}>{v.nameVi}</option>
                ))}
              </select>
            </label>
          </div>
          <ParameterSlider label="Độ cao thả" symbol="h" value={height} min={5} max={100} step={1} unit="m" onChange={setHeight} />
          <ParameterSlider label="Gia tốc trọng trường" symbol="g" value={gravity} min={1.6} max={25} step={0.1} unit="m/s²" onChange={setGravity} />
          <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/45 p-3 font-mono text-sm space-y-1">
            <div>Thời gian t = <strong>{res.time} s</strong> (lý thuyết chân không: {res.theoreticalTimeVacuum} s)</div>
            <div>{FALL_OBJECTS[objectA].nameVi}: s = <strong>{res.distance} m</strong> · v = <strong>{res.velocity} m/s</strong></div>
            <div>{FALL_OBJECTS[objectB].nameVi}: s = <strong>{res.distanceB} m</strong> · v = <strong>{res.velocityB} m/s</strong></div>
          </div>
          <div className="rounded-xl bg-[#F4E4C1]/55 border border-[#C99A43]/60 p-3 text-xs text-[#3B2D1F] leading-relaxed">
            <strong>Tại sao lại xảy ra?</strong>{" "}
            {!airResistance
              ? "Trong chân không không có lực cản (F_cản = 0): mọi vật chịu gia tốc a = P/m = (m·g)/m = g giống hệt nhau! Vật nặng hơn bị Trái Đất hút mạnh hơn nhưng cũng có quán tính lớn hơn tương ứng, nên chúng rơi chạm đáy cùng lúc."
              : "Khi có không khí, lực cản tác dụng hướng lên: vật nhẹ có tiết diện lớn (như Lông vũ / Tờ giấy) nhanh chóng bị F_cản làm giảm mạnh gia tốc rơi so với Quả cầu sắt."}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PHY05 — Simple Pendulum (Full RK4 + Energy Bars)
 * ==========================================================================*/
export function PendulumSim({ onTelemetry, onSaveRequest }: SimCallbacks) {
  const [length, setLength] = useState(1.0);
  const [mass, setMass] = useState(1.0);
  const [initialAngleDeg, setInitialAngleDeg] = useState(20);
  const [gravity, setGravity] = useState(9.8);
  const [damping, setDamping] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(true);
  const [tick, setTick] = useState(0);

  const engineRef = useRef(new PendulumEngine({ length: 1, mass: 1, initialAngleDeg: 20, gravity: 9.8, damping: 0 }));
  const runnerRef = useRef(new FixedTimestepRunner(1 / 120, 8));
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  useEffect(() => {
    engineRef.current.initialize({ length, mass, initialAngleDeg, gravity, damping });
    setTick((t) => t + 1);
  }, [length, mass, initialAngleDeg, gravity, damping]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!document.hidden && running) {
        runnerRef.current.advance((now - last) / 1000, speed, (dt) => engineRef.current.step(dt));
        setTick((t) => t + 1);
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, speed]);

  useEffect(() => {
    telemetryRef.current?.({ length, mass, initialAngleDeg, gravity, damping }, engineRef.current.getResults());
  }, [tick, length, mass, initialAngleDeg, gravity, damping]);

  const res = engineRef.current.getResults();
  const rad = (res.angleDeg * Math.PI) / 180;
  const pxLen = 50 + Math.min(3, length) * 48;
  const bx = 200 + pxLen * Math.sin(rad);
  const by = 28 + pxLen * Math.cos(rad);
  const maxE = Math.max(0.01, res.totalEnergy);

  return (
    <div className="space-y-4">
      <ExperimentToolbar
        running={running}
        speed={speed}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={() => {
          engineRef.current.reset();
          setTick((t) => t + 1);
        }}
        onStep={() => {
          engineRef.current.step(0.05);
          setTick((t) => t + 1);
        }}
        onSpeedChange={setSpeed}
        onSave={onSaveRequest ? () => onSaveRequest({ parameters: { length, mass, initialAngleDeg, gravity, damping }, results: res, csv: engineRef.current.getRecorder().exportCSV() }) : undefined}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 rounded-2xl border border-[#C99A43]/60 bg-[#243447] p-3">
          <svg viewBox="0 0 400 250" className="w-full h-auto block" role="img" aria-label="Con lắc đơn RK4 có thước đo góc và vector lực kéo về">
            <defs>
              <marker id="pendTensionArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#A9D9EE" />
              </marker>
              <marker id="pendRestoreArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#F3B8B8" />
              </marker>
            </defs>
            {/* Brass Protractor Arc showing Initial Amplitude */}
            <path
              d={`M ${200 - 46 * Math.sin((initialAngleDeg * Math.PI) / 180)} ${28 + 46 * Math.cos((initialAngleDeg * Math.PI) / 180)} A 46 46 0 0 0 ${200 + 46 * Math.sin((initialAngleDeg * Math.PI) / 180)} ${28 + 46 * Math.cos((initialAngleDeg * Math.PI) / 180)}`}
              fill="none"
              stroke="#C99A43"
              strokeWidth="2"
              strokeOpacity="0.65"
            />
            <text x="148" y="64" fill="#F4E4C1" fontSize="9.5" fontFamily="monospace">±{initialAngleDeg}°</text>

            {/* Equilibrium Axis & Support Beam */}
            <rect x="100" y="18" width="200" height="10" rx="4" fill="#C99A43" />
            <line x1="200" y1="28" x2="200" y2="228" stroke="#FFF8E7" strokeOpacity="0.25" strokeDasharray="4 4" />
            <line x1="200" y1="28" x2={bx} y2={by} stroke="#FFF8E7" strokeWidth="2.5" />

            {/* Rope Tension T vector & Tangential Restoring Force Ft vector */}
            <line
              x1={bx}
              y1={by}
              x2={bx - 34 * Math.sin(rad)}
              y2={by - 34 * Math.cos(rad)}
              stroke="#A9D9EE"
              strokeWidth="2.2"
              markerEnd="url(#pendTensionArrow)"
            />
            {Math.abs(rad) > 0.03 && (
              <>
                <line
                  x1={bx}
                  y1={by}
                  x2={bx - Math.sin(rad) * 44 * Math.cos(rad)}
                  y2={by + Math.abs(Math.sin(rad)) * Math.sin(rad) * 44}
                  stroke="#F3B8B8"
                  strokeWidth="2.5"
                  markerEnd="url(#pendRestoreArrow)"
                />
                <text x={bx + (rad > 0 ? -36 : 16)} y={by + 20} fill="#F3B8B8" fontSize="9" fontFamily="monospace">
                  F_kt
                </text>
              </>
            )}

            <circle cx={bx} cy={by} r={10 + mass * 1.5} fill="#C99A43" stroke="#FFF8E7" strokeWidth="2" />
            <text x="16" y="240" fill="#F6CD91" fontSize="11.5" fontFamily="monospace">
              θ = {res.angleDeg}° · T(nhỏ) = {res.smallAnglePeriod}s · T(RK4) = {res.exactLargeAnglePeriod}s
            </text>
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-2.5">
          <ParameterSlider label="Chiều dài dây" symbol="l" value={length} min={0.2} max={4} step={0.1} unit="m" onChange={setLength} />
          <ParameterSlider label="Góc lệch ban đầu" symbol="θ₀" value={initialAngleDeg} min={5} max={80} step={1} unit="°" onChange={setInitialAngleDeg} />
          <ParameterSlider label="Khối lượng" symbol="m" value={mass} min={0.5} max={5} step={0.5} unit="kg" onChange={setMass} />
          <ParameterSlider label="Trọng trường" symbol="g" value={gravity} min={1.6} max={24.8} step={0.1} unit="m/s²" onChange={setGravity} />
          <ParameterSlider label="Lực cản tắt dần" symbol="b" value={damping} min={0} max={0.5} step={0.02} unit="1/s" onChange={setDamping} />
          <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/45 p-3 space-y-2 text-xs font-mono">
            <div className="flex justify-between"><span>Động năng Wđ</span><span>{res.kineticEnergy} J</span></div>
            <div className="h-2.5 rounded-full bg-[#F4E4C1] overflow-hidden"><div className="h-full bg-[#426B57]" style={{ width: `${(res.kineticEnergy / maxE) * 100}%` }} /></div>
            <div className="flex justify-between"><span>Thế năng Wt</span><span>{res.potentialEnergy} J</span></div>
            <div className="h-2.5 rounded-full bg-[#F4E4C1] overflow-hidden"><div className="h-full bg-[#C99A43]" style={{ width: `${(res.potentialEnergy / maxE) * 100}%` }} /></div>
            {res.isLargeAngle && (
              <p className="text-[#8C3B47] font-sans">
                Lưu ý góc lớn ({initialAngleDeg}° &gt; 15°): công thức góc nhỏ sai lệch vì sin(θ) ≠ θ; bộ giải RK4 cho chu kỳ chính xác {res.exactLargeAnglePeriod} s.
              </p>
            )}
            <p className="font-sans text-[#4A433B] pt-1 border-t border-[#C99A43]/30">
              <strong>Vì sao đổi khối lượng m mà chu kỳ T không đổi?</strong> Do lực kéo về <span className="font-mono">F_kt = −m·g·sinθ = m·a</span> khiến khối lượng m hai vế tự triệt tiêu — chu kỳ chỉ phụ thuộc chiều dài dây <strong>l</strong> và trọng trường <strong>g</strong>!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PHY06 — Projectile Motion (Basketball Hoop Challenge)
 * ==========================================================================*/
export function ProjectileSim({ onTelemetry, onSaveRequest }: SimCallbacks) {
  const [initialSpeed, setInitialSpeed] = useState(14.14);
  const [launchAngleDeg, setLaunchAngleDeg] = useState(45);
  const [initialHeight, setInitialHeight] = useState(0);
  const [gravity] = useState(9.8);
  const [dragCoeff, setDragCoeff] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);

  const engineRef = useRef(
    new ProjectileMotionEngine({ initialSpeed: 14.14, launchAngleDeg: 45, initialHeight: 0, gravity: 9.8, dragCoeff: 0, hoopX: 20.4, hoopY: 0.2 })
  );
  const runnerRef = useRef(new FixedTimestepRunner(1 / 120, 8));
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  useEffect(() => {
    engineRef.current.initialize({ initialSpeed, launchAngleDeg, initialHeight, gravity, dragCoeff, hoopX: 20.4, hoopY: 0.2 });
    setRunning(false);
    setTick((t) => t + 1);
  }, [initialSpeed, launchAngleDeg, initialHeight, gravity, dragCoeff]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!document.hidden && running) {
        runnerRef.current.advance((now - last) / 1000, speed, (dt) => engineRef.current.step(dt));
        setTick((t) => t + 1);
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, speed]);

  useEffect(() => {
    telemetryRef.current?.({ initialSpeed, launchAngleDeg, initialHeight, gravity, dragCoeff }, engineRef.current.getResults());
  }, [tick, initialSpeed, launchAngleDeg, initialHeight, gravity, dragCoeff]);

  const st = engineRef.current.getState();
  const res = engineRef.current.getResults();

  const toSvgX = (x: number) => 36 + x * 18;
  const toSvgY = (y: number) => 210 - y * 13;
  const poly = st.trail.map((pt) => `${toSvgX(pt.x)},${toSvgY(pt.y)}`).join(" ");

  return (
    <div className="space-y-4">
      <ExperimentToolbar
        running={running}
        speed={speed}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={() => {
          setRunning(false);
          engineRef.current.reset();
          setTick((t) => t + 1);
        }}
        onStep={() => {
          engineRef.current.step(0.05);
          setTick((t) => t + 1);
        }}
        onSpeedChange={setSpeed}
        onSave={onSaveRequest ? () => onSaveRequest({ parameters: { initialSpeed, launchAngleDeg, initialHeight, gravity, dragCoeff }, results: res, csv: engineRef.current.getRecorder().exportCSV() }) : undefined}
      />

      <div className="rounded-2xl border border-[#C99A43]/60 bg-gradient-to-b from-[#EEF7FB] to-[#FFF8E7] overflow-hidden">
        <svg viewBox="0 0 640 250" className="w-full h-auto max-h-[290px] mx-auto block" role="img" aria-label="Quỹ đạo ném xiên bóng rổ với phân tích vận tốc vx và vy">
          <defs>
            <marker id="projArrowTot" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <polygon points="0 0, 8 4, 0 8" fill="#243447" />
            </marker>
            <marker id="projArrowVx" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <polygon points="0 0, 7 3.5, 0 7" fill="#2B6CB0" />
            </marker>
            <marker id="projArrowVy" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <polygon points="0 0, 7 3.5, 0 7" fill="#8C3B47" />
            </marker>
          </defs>
          {/* Apex altitude dashed reference */}
          <line x1="20" y1={toSvgY(res.maxHeight)} x2="620" y2={toSvgY(res.maxHeight)} stroke="#C99A43" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.65" />
          <text x="26" y={Math.max(14, toSvgY(res.maxHeight) - 5)} fontSize="10" fontFamily="monospace" fill="#74513C">
            H_max = {res.maxHeight} m
          </text>

          {/* Launch angle protractor at origin */}
          <path
            d={`M ${toSvgX(0) + 36} ${toSvgY(initialHeight)} A 36 36 0 0 0 ${toSvgX(0) + 36 * Math.cos((launchAngleDeg * Math.PI) / 180)} ${toSvgY(initialHeight) - 36 * Math.sin((launchAngleDeg * Math.PI) / 180)}`}
            fill="none"
            stroke="#8C3B47"
            strokeWidth="2"
          />
          <text x={toSvgX(0) + 40} y={toSvgY(initialHeight) - 10} fontSize="10" fontFamily="monospace" fill="#8C3B47" fontWeight="bold">
            α={launchAngleDeg}°
          </text>

          {/* Ground + Yard distance ruler ticks */}
          <rect x="0" y="210" width="640" height="40" fill="#426B57" />
          {[0, 5, 10, 15, 20, 25].map((m) => (
            <g key={`p-${m}`} transform={`translate(${toSvgX(m)}, 210)`}>
              <line x1="0" y1="0" x2="0" y2="6" stroke="#FFF8E7" strokeWidth="1.5" />
              <text x="0" y="20" textAnchor="middle" fill="#F4E4C1" fontSize="9.5" fontFamily="monospace">{m}m</text>
            </g>
          ))}

          {/* Basketball hoop */}
          <g transform={`translate(${toSvgX(20.4)}, ${toSvgY(0.2)})`}>
            <rect x="12" y="-34" width="6" height="38" fill="#74513C" />
            <ellipse cx="0" cy="-4" rx="14" ry="4" fill="none" stroke="#8C3B47" strokeWidth="3.5" />
            <text x="-22" y="-14" fontSize="11" fill="#8C3B47" fontWeight="bold">Rổ (20.4m)</text>
          </g>
          {poly && <polyline points={poly} fill="none" stroke="#C99A43" strokeWidth="3" strokeDasharray="5 3" />}

          {/* Orthogonal Velocity Decomposition Triangle (vx blue, vy burgundy, v navy) */}
          <line x1={toSvgX(st.x)} y1={toSvgY(st.y)} x2={toSvgX(st.x) + st.vx * 3} y2={toSvgY(st.y)} stroke="#2B6CB0" strokeWidth="2.2" markerEnd="url(#projArrowVx)" />
          <line x1={toSvgX(st.x)} y1={toSvgY(st.y)} x2={toSvgX(st.x)} y2={toSvgY(st.y) - st.vy * 3} stroke="#8C3B47" strokeWidth="2.2" markerEnd="url(#projArrowVy)" />
          <line x1={toSvgX(st.x)} y1={toSvgY(st.y)} x2={toSvgX(st.x) + st.vx * 3} y2={toSvgY(st.y) - st.vy * 3} stroke="#243447" strokeWidth="2.5" markerEnd="url(#projArrowTot)" />
          <circle cx={toSvgX(st.x)} cy={toSvgY(st.y)} r="9" fill="#D97236" stroke="#243447" strokeWidth="2" />

          {res.scored && (
            <g transform="translate(220, 22)">
              <rect x="0" y="0" width="210" height="36" rx="10" fill="#426B57" />
              <text x="16" y="23" fill="#FFF8E7" fontSize="13" fontWeight="bold">
                XUẤT SẮC! Bóng rơi trúng rổ!
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <ParameterSlider label="Vận tốc ném" symbol="v₀" value={initialSpeed} min={5} max={25} step={0.2} unit="m/s" onChange={setInitialSpeed} />
        <ParameterSlider label="Góc ném" symbol="α" value={launchAngleDeg} min={10} max={80} step={1} unit="°" onChange={setLaunchAngleDeg} />
        <ParameterSlider label="Độ cao đầu" symbol="h₀" value={initialHeight} min={0} max={8} step={0.5} unit="m" onChange={setInitialHeight} />
        <ParameterSlider label="Sức cản khí" symbol="k" value={dragCoeff} min={0} max={0.05} step={0.005} unit="" onChange={setDragCoeff} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-sm">
        <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-3">Tầm xa R: <strong>{res.range} m</strong></div>
        <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-3">Độ cao cực đại: <strong>{res.maxHeight} m</strong></div>
        <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-3">Thời gian bay: <strong>{res.flightDuration} s</strong></div>
        <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-3">v_x / v_y: <strong>{res.vx} / {res.vy}</strong></div>
      </div>

      <div className="rounded-xl bg-[#F4E4C1]/55 border border-[#C99A43]/60 p-3 text-xs sm:text-sm text-[#3B2D1F] leading-relaxed">
        <strong>Giải thích Tam giác Vận tốc (Chuyển động Độc lập):</strong> Theo phương ngang (<span className="text-[#2B6CB0] font-semibold">mũi tên xanh v_x = {res.vx} m/s</span>) chuyển động thẳng đều vì không có trọng lực nằm ngang. Theo phương thẳng đứng (<span className="text-[#8C3B47] font-semibold">mũi tên đỏ v_y = {res.vy} m/s</span>) chịu trọng lực g hướng xuống nên chậm dần đến đỉnh rồi đổi dấu rơi nhanh dần!
      </div>
    </div>
  );
}

/* ============================================================================
 * PHY35 — Ohm's Law Interactive Circuit
 * ==========================================================================*/
export function OhmLawSim({ onTelemetry, onSaveRequest }: SimCallbacks) {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(6);
  const [resistance2, setResistance2] = useState(6);
  const [circuitMode, setCircuitMode] = useState<"single" | "series" | "parallel">("single");
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(true);
  const [tick, setTick] = useState(0);

  const engineRef = useRef(new OhmLawEngine({ voltage: 12, resistance: 6, resistance2: 6, circuitMode: "single" }));
  const runnerRef = useRef(new FixedTimestepRunner(1 / 60, 4));
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  useEffect(() => {
    engineRef.current.updateParameters({ voltage, resistance, resistance2, circuitMode });
    setTick((t) => t + 1);
  }, [voltage, resistance, resistance2, circuitMode]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!document.hidden && running) {
        runnerRef.current.advance((now - last) / 1000, speed, (dt) => engineRef.current.step(dt));
        setTick((t) => t + 1);
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, speed]);

  useEffect(() => {
    telemetryRef.current?.({ voltage, resistance, resistance2, circuitMode }, engineRef.current.getResults());
  }, [tick, voltage, resistance, resistance2, circuitMode]);

  const st = engineRef.current.getState();
  const res = engineRef.current.getResults();
  const glow = Math.min(1, res.bulbBrightnessPct / 100);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "single", label: "Mạch đơn (1 điện trở)" },
          { id: "series", label: "Mạch nối tiếp (R₁ + R₂)" },
          { id: "parallel", label: "Mạch song song (R₁ // R₂)" },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setCircuitMode(m.id as typeof circuitMode)}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
              circuitMode === m.id ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <ExperimentToolbar
        running={running}
        speed={speed}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={() => {
          engineRef.current.reset();
          setTick((t) => t + 1);
        }}
        onStep={() => {
          engineRef.current.step(0.1);
          setTick((t) => t + 1);
        }}
        onSpeedChange={setSpeed}
        onSave={
          onSaveRequest
            ? () => onSaveRequest({ parameters: { voltage, resistance, resistance2, circuitMode }, results: res, csv: engineRef.current.getRecorder().exportCSV() })
            : undefined
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#243447] p-4">
          <svg viewBox="0 0 460 230" className="w-full h-auto block" role="img" aria-label="Sơ đồ mạch điện định luật Ohm">
            {/* Main loop */}
            <rect x="65" y="38" width="330" height={circuitMode === "parallel" ? 156 : 138} rx="18" fill="none" stroke="#C99A43" strokeWidth="5" />
            {circuitMode === "parallel" && (
              <line x1="135" y1="142" x2="325" y2="142" stroke="#C99A43" strokeWidth="4" />
            )}
            {circuitMode === "parallel" && (
              <>
                <line x1="135" y1="142" x2="135" y2="194" stroke="#C99A43" strokeWidth="4" />
                <line x1="325" y1="142" x2="325" y2="194" stroke="#C99A43" strokeWidth="4" />
              </>
            )}

            {/* Animated charge flow along top wire */}
            {Array.from({ length: 8 }).map((_, idx) => {
              const frac = ((idx / 8) + st.electronPhase) % 1;
              const cx = 80 + frac * 300;
              return <circle key={idx} cx={cx} cy="38" r="4.5" fill="#A9D9EE" />;
            })}
            {/* Parallel branch animated electrons */}
            {circuitMode === "parallel" &&
              Array.from({ length: 4 }).map((_, idx) => {
                const frac = ((idx / 4) + st.electronPhase) % 1;
                return (
                  <g key={`p-${idx}`}>
                    <circle cx={315 - frac * 170} cy="142" r="3.5" fill="#B8D8B2" />
                    <circle cx={315 - frac * 170} cy="194" r="3.5" fill="#F3B8B8" />
                  </g>
                );
              })}

            {/* Voltage source */}
            <g transform="translate(34, 82)">
              <rect x="0" y="0" width="62" height="48" rx="8" fill="#74513C" stroke="#FFF8E7" strokeWidth="2" />
              <text x="31" y="29" textAnchor="middle" fill="#F6CD91" fontSize="14" fontFamily="monospace" fontWeight="bold">
                {voltage}V
              </text>
            </g>

            {/* Light bulb with glowing tungsten filament */}
            <g transform="translate(230, 38)">
              <circle cx="0" cy="0" r={22 + glow * 16} fill="#F6CD91" opacity={0.18 + glow * 0.5} />
              <circle cx="0" cy="0" r="18" fill={glow > 0.05 ? "#FFE599" : "#3A4B5C"} stroke="#FFF8E7" strokeWidth="2" />
              <path d="M -6,4 Q -3,-6 0,2 Q 3,-6 6,4" fill="none" stroke={glow > 0.05 ? "#D97706" : "#9CA3AF"} strokeWidth="2" />
              <text x="0" y="34" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontFamily="monospace">
                {res.power} W
              </text>
            </g>

            {/* Analog Brass Ammeter with live rotating needle */}
            <g transform="translate(362, 76)">
              <circle cx="33" cy="28" r="28" fill="#FFF8E7" stroke="#C99A43" strokeWidth="3" />
              <path d="M 13 34 A 21 21 0 0 1 53 34" fill="none" stroke="#243447" strokeWidth="1.5" strokeDasharray="3 3" />
              <line
                x1="33"
                y1="34"
                x2={33 - 17 * Math.cos(Math.min(Math.PI, (res.current / 8) * Math.PI))}
                y2={34 - 17 * Math.sin(Math.min(Math.PI, (res.current / 8) * Math.PI))}
                stroke="#8C3B47"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="33" cy="34" r="2.5" fill="#243447" />
              <text x="33" y="48" textAnchor="middle" fill="#243447" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                {res.current}A
              </text>
            </g>

            {/* Resistor topology matching Single / Series / Parallel + Color Bands */}
            {circuitMode === "single" && (
              <g transform="translate(172, 158)">
                <rect x="0" y="0" width="116" height="34" rx="8" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
                <rect x="10" y="1" width="5" height="32" fill="#C99A43" />
                <rect x="20" y="1" width="5" height="32" fill="#426B57" />
                <rect x="98" y="1" width="5" height="32" fill="#F6CD91" />
                <text x="61" y="22" textAnchor="middle" fill="#FFF8E7" fontSize="12" fontFamily="monospace" fontWeight="bold">
                  R₁ = {resistance} Ω
                </text>
              </g>
            )}

            {circuitMode === "series" && (
              <>
                <g transform="translate(112, 158)">
                  <rect x="0" y="0" width="102" height="34" rx="8" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
                  <text x="51" y="15" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontFamily="monospace" fontWeight="bold">
                    R₁ = {resistance}Ω
                  </text>
                  <text x="51" y="28" textAnchor="middle" fill="#F6CD91" fontSize="9.5" fontFamily="monospace">
                    U₁ = {(res.current * resistance).toFixed(1)}V
                  </text>
                </g>
                <g transform="translate(246, 158)">
                  <rect x="0" y="0" width="102" height="34" rx="8" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
                  <text x="51" y="15" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontFamily="monospace" fontWeight="bold">
                    R₂ = {resistance2}Ω
                  </text>
                  <text x="51" y="28" textAnchor="middle" fill="#F6CD91" fontSize="9.5" fontFamily="monospace">
                    U₂ = {(res.current * resistance2).toFixed(1)}V
                  </text>
                </g>
              </>
            )}

            {circuitMode === "parallel" && (
              <>
                <g transform="translate(172, 125)">
                  <rect x="0" y="0" width="116" height="30" rx="7" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
                  <text x="58" y="19" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                    R₁={resistance}Ω · I₁={(voltage / resistance).toFixed(2)}A
                  </text>
                </g>
                <g transform="translate(172, 178)">
                  <rect x="0" y="0" width="116" height="30" rx="7" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
                  <text x="58" y="19" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                    R₂={resistance2}Ω · I₂={(voltage / resistance2).toFixed(2)}A
                  </text>
                </g>
              </>
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Hiệu điện thế nguồn" symbol="U" value={voltage} min={0} max={36} step={0.5} unit="V" onChange={setVoltage} />
          <ParameterSlider label="Điện trở R₁" symbol="R₁" value={resistance} min={1} max={50} step={0.5} unit="Ω" onChange={setResistance} />
          {circuitMode !== "single" && (
            <ParameterSlider label="Điện trở R₂" symbol="R₂" value={resistance2} min={1} max={50} step={0.5} unit="Ω" onChange={setResistance2} />
          )}
          <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/45 p-4 space-y-2">
            <MathFormula
              latex={
                circuitMode === "series"
                  ? "R_{\\text{eq}} = R_1 + R_2, \\quad U = U_1 + U_2"
                  : circuitMode === "parallel"
                  ? "\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2}, \\quad I = I_1 + I_2"
                  : "I = \\frac{U}{R}, \\quad P = U \\cdot I"
              }
              displayMode
            />
            <div className="grid grid-cols-2 gap-2 font-mono text-sm">
              <div>R tương đương: <strong>{res.equivalentResistance} Ω</strong></div>
              <div>Dòng mạch chính I: <strong className="text-[#426B57]">{res.current} A</strong></div>
              {circuitMode === "series" ? (
                <>
                  <div>Áp U₁: <strong>{(res.current * resistance).toFixed(2)} V</strong></div>
                  <div>Áp U₂: <strong>{(res.current * resistance2).toFixed(2)} V</strong></div>
                </>
              ) : circuitMode === "parallel" ? (
                <>
                  <div>Nhánh I₁: <strong>{(voltage / resistance).toFixed(2)} A</strong></div>
                  <div>Nhánh I₂: <strong>{(voltage / resistance2).toFixed(2)} A</strong></div>
                </>
              ) : (
                <>
                  <div>Công suất P: <strong className="text-[#8C3B47]">{res.power} W</strong></div>
                  <div>Độ sáng đèn: <strong>{res.bulbBrightnessPct}%</strong></div>
                </>
              )}
            </div>
            <p className="text-xs text-[#3B2D1F] pt-2 border-t border-[#C99A43]/35 leading-relaxed">
              <strong>Mô hình Hạt Tải Điện (Tại sao?):</strong> Hiệu điện thế <strong>U = {voltage} V</strong> tạo điện trường đẩy các electron (chấm xanh) dịch chuyển qua mạng tinh thể điện trở. Mạch nối tiếp cộng dồn cản trở (<span className="font-mono">R_eq = R₁ + R₂</span>), còn mạch song song mở thêm nhánh phụ giúp tổng trở giảm xuống!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * Domain-Specific Animated SVG Diagrams for All 17 Visual Archetypes (PHY07-PHY45)
 * ==========================================================================*/
function ParametricPhysicsDiagram({
  slug,
  visualKind,
  progress,
  params,
  t,
  primaryLabel,
  primaryValue,
  primaryUnit,
}: {
  slug: string;
  visualKind: ParametricPhysicsSpec["visualKind"];
  progress: number;
  params: Record<string, number>;
  t: number;
  primaryLabel: string;
  primaryValue: number;
  primaryUnit: string;
}) {
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0.5));

  if (visualKind === "spring") {
    const endY = 48 + p * 82;
    const coils = 8;
    const stepY = (endY - 22) / coils;
    const pathD = Array.from({ length: coils })
      .map((_, i) => `L ${i % 2 === 0 ? 158 : 202} ${(22 + (i + 0.5) * stepY).toFixed(1)} L 180 ${(22 + (i + 1) * stepY).toFixed(1)}`)
      .join(" ");
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Mô hình lò xo đàn hồi Hooke">
        <defs>
          <marker id="sprUp" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
            <path d="M0,0 L10,4 L0,8 Z" fill="#A9D9EE" />
          </marker>
          <marker id="sprDn" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
            <path d="M0,0 L10,4 L0,8 Z" fill="#F3B8B8" />
          </marker>
        </defs>
        {/* Graduated vertical ruler on left */}
        <line x1="88" y1="24" x2="88" y2="174" stroke="#F4E4C1" strokeOpacity="0.45" strokeWidth="2" />
        {[48, 74, 100, 126, 152].map((ry) => (
          <line key={ry} x1="80" y1={ry} x2="94" y2={ry} stroke="#F4E4C1" strokeOpacity="0.55" strokeWidth="1.5" />
        ))}
        <line x1="94" y1="48" x2="222" y2="48" stroke="#C99A43" strokeOpacity="0.4" strokeDasharray="4 3" />
        <text x="74" y="51" textAnchor="end" fontSize="9.5" fill="#C99A43" fontFamily="monospace">l₀</text>
        <line x1="94" y1={endY} x2="148" y2={endY} stroke="#B8D8B2" strokeOpacity="0.65" strokeDasharray="3 3" />
        <text x="74" y={endY + 3} textAnchor="end" fontSize="9.5" fill="#B8D8B2" fontFamily="monospace">Δl={(params.dx ?? 0.15).toFixed(2)}m</text>
        <rect x="100" y="10" width="160" height="12" rx="4" fill="#C99A43" />
        <path d={`M 180 22 ${pathD}`} fill="none" stroke="#FFF8E7" strokeWidth="3" strokeLinejoin="round" />
        <rect x="150" y={endY} width="60" height="34" rx="8" fill="#F6CD91" stroke="#C99A43" strokeWidth="2.5" />
        <text x="180" y={endY + 21} textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="bold" fill="#243447">
          k={params.k ?? 100}
        </text>
        <line x1="230" y1={endY + 17} x2="230" y2={Math.max(24, endY - 12 - 34 * p)} stroke="#A9D9EE" strokeWidth="3.2" markerEnd="url(#sprUp)" />
        <text x="242" y={Math.max(30, endY - 8)} fontSize="10.5" fill="#A9D9EE" fontFamily="monospace" fontWeight="bold">F_đh</text>
        <line x1="230" y1={endY + 17} x2="230" y2={Math.min(182, endY + 26 + 22 * p)} stroke="#F3B8B8" strokeWidth="3.2" markerEnd="url(#sprDn)" />
        <text x="242" y={Math.min(182, endY + 42)} fontSize="10.5" fill="#F3B8B8" fontFamily="monospace" fontWeight="bold">P</text>
      </svg>
    );
  }

  if (visualKind === "inclined-plane") {
    const deg = params.alpha ?? params.theta ?? 30;
    const mu = params.mu ?? 0.1;
    const theta = (deg * Math.PI) / 180;
    const baseLen = 216;
    const rampH = Math.min(122, Math.max(26, Math.tan(theta) * baseLen * 0.62));
    const slideFrac = primaryValue > 0 ? (t * 0.22) % 0.8 : 0.35;
    const bx = 68 + baseLen - 34 - slideFrac * (baseLen - 54);
    const by = 164 - rampH + slideFrac * rampH;
    const slopeRad = Math.atan2(rampH, baseLen);
    const slopeDeg = (slopeRad * 180) / Math.PI;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Mặt phẳng nghiêng phân tích lực P, Px, N, Fms">
        <defs>
          <marker id="incP" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L9,3.5 L0,7 Z" fill="#F3B8B8" /></marker>
          <marker id="incN" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L9,3.5 L0,7 Z" fill="#A9D9EE" /></marker>
          <marker id="incPx" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L9,3.5 L0,7 Z" fill="#B8D8B2" /></marker>
          <marker id="incF" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L9,3.5 L0,7 Z" fill="#F6CD91" /></marker>
        </defs>
        <polygon points={`68,164 ${68 + baseLen},164 ${68 + baseLen},${164 - rampH}`} fill="#74513C" stroke="#C99A43" strokeWidth="2.5" />
        {/* Gravity straight down P */}
        <line x1={bx} y1={by - 12} x2={bx} y2={Math.min(182, by + 32)} stroke="#F3B8B8" strokeWidth="2.8" markerEnd="url(#incP)" />
        <text x={bx + 7} y={Math.min(180, by + 28)} fill="#F3B8B8" fontSize="9.5" fontFamily="monospace" fontWeight="bold">P</text>
        {/* Rotated block + Normal N + Px down-slope + Friction Fms up-slope */}
        <g transform={`translate(${bx}, ${by - 12}) rotate(${-slopeDeg})`}>
          <rect x="-18" y="-13" width="36" height="24" rx="4" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
          <line x1="0" y1="0" x2="0" y2="-40" stroke="#A9D9EE" strokeWidth="2.6" markerEnd="url(#incN)" />
          <text x="6" y="-34" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace" fontWeight="bold">N</text>
          <line x1="0" y1="0" x2="-40" y2="0" stroke="#B8D8B2" strokeWidth="2.6" markerEnd="url(#incPx)" />
          <text x="-44" y="-6" textAnchor="end" fill="#B8D8B2" fontSize="9" fontFamily="monospace" fontWeight="bold">P_x</text>
          {mu > 0 && (
            <>
              <line x1="0" y1="8" x2={Math.min(38, 12 + mu * 36)} y2="8" stroke="#F6CD91" strokeWidth="2.4" markerEnd="url(#incF)" />
              <text x="26" y="20" fill="#F6CD91" fontSize="8.5" fontFamily="monospace">F_ms</text>
            </>
          )}
        </g>
        <text x="292" y="156" fill="#F6CD91" fontSize="11.5" fontFamily="monospace" fontWeight="bold">α={deg}°</text>
      </svg>
    );
  }

  if (visualKind === "lever") {
    const f1 = params.F1 ?? 40;
    const d1 = params.d1 ?? 1.5;
    const f2 = params.F2 ?? 30;
    const d2 = params.d2 ?? 2.0;
    const balanced = Math.abs(f1 * d1 - f2 * d2) < 0.5;
    const tiltDeg = (p - 0.5) * 26;
    const x1 = -Math.max(26, Math.min(126, d1 * 42));
    const x2 = Math.max(26, Math.min(126, d2 * 42));
    const h1 = 18 + (f1 / 100) * 24;
    const h2 = 18 + (f2 / 100) * 24;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Đòn bẩy cân bằng momen lực F1·d1 = F2·d2">
        <polygon points="180,114 158,166 202,166" fill={balanced ? "#426B57" : "#C99A43"} stroke="#FFF8E7" strokeWidth="2" />
        <g transform={`translate(180, 114) rotate(${tiltDeg})`}>
          <rect x="-140" y="-6" width="280" height="12" rx="5" fill="#74513C" stroke="#F6CD91" strokeWidth="2" />
          {/* Distance graduation ticks */}
          {[-126, -84, -42, 42, 84, 126].map((gx) => (
            <line key={gx} x1={gx} y1="-6" x2={gx} y2="6" stroke="#FFF8E7" strokeOpacity="0.4" strokeWidth="1.5" />
          ))}
          {/* Weight 1 positioned at exact arm d1 */}
          <rect x={x1 - 18} y={-6 - h1} width="36" height={h1} rx="4" fill="#426B57" stroke="#FFF8E7" strokeWidth="1.6" />
          <text x={x1} y={-10 - h1 / 2 + 6} textAnchor="middle" fill="#FFF8E7" fontSize="9.5" fontFamily="monospace" fontWeight="bold">{f1}N</text>
          <text x={x1} y="20" textAnchor="middle" fill="#B8D8B2" fontSize="9.5" fontFamily="monospace">d₁={d1}m</text>
          {/* Weight 2 positioned at exact arm d2 */}
          <rect x={x2 - 18} y={-6 - h2} width="36" height={h2} rx="4" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="1.6" />
          <text x={x2} y={-10 - h2 / 2 + 6} textAnchor="middle" fill="#FFF8E7" fontSize="9.5" fontFamily="monospace" fontWeight="bold">{f2}N</text>
          <text x={x2} y="20" textAnchor="middle" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">d₂={d2}m</text>
        </g>
        <text x="180" y="24" textAnchor="middle" fill={balanced ? "#B8D8B2" : "#F6CD91"} fontSize="11" fontFamily="monospace" fontWeight="bold">
          M₁ = {(f1 * d1).toFixed(1)} N·m {balanced ? "=" : f1 * d1 > f2 * d2 ? ">" : "<"} M₂ = {(f2 * d2).toFixed(1)} N·m
        </text>
      </svg>
    );
  }

  if (visualKind === "pulley") {
    const strands = Math.max(1, Math.min(6, Math.round(params.strands ?? params.n ?? 2)));
    const massKg = params.mass ?? 20;
    const weight = massKg * 9.8;
    const pullF = weight / strands;
    const liftFrac = (t * 0.22) % 1;
    const loadY = 128 - liftFrac * 36;
    const pulleyBottomY = loadY - 22;
    const handPullY = 58 + liftFrac * Math.min(68, strands * 12);
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Hệ thống ròng rọc cố định và ròng rọc động">
        <defs>
          <marker id="pulPull" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
            <path d="M0,0 L10,4 L0,8 Z" fill="#B8D8B2" />
          </marker>
          <marker id="pulWeight" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
            <path d="M0,0 L10,4 L0,8 Z" fill="#F3B8B8" />
          </marker>
        </defs>
        {/* Top Support Beam */}
        <rect x="44" y="14" width="204" height="10" rx="4" fill="#C99A43" />
        {/* Fixed Upper Sheave */}
        <circle cx="128" cy="46" r="17" fill="#74513C" stroke="#F6CD91" strokeWidth="3" />
        <circle cx="128" cy="46" r="4" fill="#F6CD91" />
        {/* Movable Lower Sheave (when strands >= 2) */}
        {strands >= 2 && (
          <>
            <line x1="128" y1={pulleyBottomY + 14} x2="128" y2={loadY} stroke="#FFF8E7" strokeWidth="2.5" />
            <circle cx="128" cy={pulleyBottomY} r="14" fill="#426B57" stroke="#F6CD91" strokeWidth="2.5" />
            <circle cx="128" cy={pulleyBottomY} r="3.5" fill="#FFF8E7" />
          </>
        )}
        {/* Multi-strand supporting ropes */}
        {Array.from({ length: strands }).map((_, i) => {
          const rx = strands === 1 ? 128 : 112 + (i * 32) / (strands - 1);
          return <line key={i} x1={rx} y1="46" x2={rx} y2={strands >= 2 ? pulleyBottomY : loadY} stroke="#FFF8E7" strokeWidth="2" />;
        })}
        {/* Free pulling strand & Force F arrow */}
        <line x1="145" y1="46" x2="194" y2={handPullY} stroke="#B8D8B2" strokeWidth="2.5" />
        <line x1="194" y1={handPullY} x2="206" y2={Math.min(168, handPullY + 26)} stroke="#B8D8B2" strokeWidth="3.5" markerEnd="url(#pulPull)" />
        <text x="210" y={Math.min(162, handPullY + 16)} fill="#B8D8B2" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
          F={pullF.toFixed(0)}N
        </text>
        {/* Heavy Load */}
        <rect x="95" y={loadY} width="66" height="34" rx="6" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
        <text x="128" y={loadY + 21} textAnchor="middle" fill="#243447" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
          {massKg}kg ({strands} dây)
        </text>
        <line x1="128" y1={loadY + 34} x2="128" y2={Math.min(186, loadY + 56)} stroke="#F3B8B8" strokeWidth="2.8" markerEnd="url(#pulWeight)" />
        {/* Mechanical Advantage Panel */}
        <rect x="252" y="28" width="100" height="58" rx="8" fill="#182330" stroke="#C99A43" strokeOpacity="0.6" />
        <text x="302" y="46" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Lợi {strands}× lực
        </text>
        <text x="302" y="62" textAnchor="middle" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace">
          Thiệt {strands}× dây
        </text>
        <text x="302" y="77" textAnchor="middle" fill="#B8D8B2" fontSize="9" fontFamily="monospace">
          Bảo toàn công A!
        </text>
      </svg>
    );
  }

  if (visualKind === "buoyancy-tank") {
    const blockY = 50 + p * 72;
    const floats = (params.rhoObj ?? 700) < (params.rhoFluid ?? 1000);
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Bể thí nghiệm lực đẩy Archimedes">
        <defs>
          <marker id="buoyUp" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L10,4 L0,8 Z" fill="#B8D8B2" /></marker>
          <marker id="buoyDn" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L10,4 L0,8 Z" fill="#F3B8B8" /></marker>
        </defs>
        <rect x="75" y="28" width="210" height="145" rx="10" fill="none" stroke="#FFF8E7" strokeWidth="3" />
        <rect x="78" y="72" width="204" height="98" rx="6" fill="#5CA4C9" fillOpacity="0.6" />
        <line x1="78" y1="72" x2="282" y2="72" stroke="#A9D9EE" strokeWidth="2" />
        <rect x="150" y={blockY} width="60" height="44" rx="6" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
        <text x="180" y={blockY + 26} textAnchor="middle" fill="#243447" fontSize="10" fontFamily="monospace" fontWeight="bold">
          {Math.round(p * 100)}% chìm
        </text>
        <line x1="180" y1={blockY} x2="180" y2={Math.max(14, blockY - 34)} stroke="#B8D8B2" strokeWidth="3.2" markerEnd="url(#buoyUp)" />
        <text x="192" y={Math.max(24, blockY - 12)} fill="#B8D8B2" fontSize="11" fontFamily="monospace" fontWeight="bold">F_A</text>
        <line x1="180" y1={blockY + 44} x2="180" y2={Math.min(184, blockY + 74)} stroke="#F3B8B8" strokeWidth="3.2" markerEnd="url(#buoyDn)" />
        <text x="192" y={Math.min(182, blockY + 68)} fill="#F3B8B8" fontSize="11" fontFamily="monospace" fontWeight="bold">P</text>
        <text x="180" y="20" textAnchor="middle" fill={floats ? "#B8D8B2" : "#F3B8B8"} fontSize="10.5" fontFamily="monospace" fontWeight="bold">
          {floats ? "Vật NỔI cân bằng (F_A = P)" : "Vật CHÌM xuống đáy (P > F_A max)"}
        </text>
      </svg>
    );
  }

  if (visualKind === "wave") {
    if (slug === "wave-interference") {
      const lam = Math.max(1, params.lambda ?? 4);
      const dd = params.dd ?? 8;
      const ratio = dd / lam;
      const frac = Math.abs(ratio - Math.round(ratio));
      const isMax = frac < 0.12;
      const isMin = Math.abs(frac - 0.5) < 0.12;
      const ringGap = Math.max(12, Math.min(28, lam * 4.2));
      const s1x = 112;
      const s2x = 248;
      const sy = 152;
      // Position observation point M horizontally based on path difference dd
      const mx = Math.max(60, Math.min(300, 180 + Math.min(1, dd / 20) * 95));
      const my = 46;
      const phaseShift = (t * 24) % ringGap;
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Giao thoa sóng hai nguồn kết hợp">
          <defs>
            <clipPath id="interfClip">
              <rect x="12" y="10" width="336" height="170" rx="10" />
            </clipPath>
          </defs>
          <g clipPath="url(#interfClip)">
            {/* Constructive antinode rays & destructive nodal dashed curves */}
            {[-2, -1, 0, 1, 2].map((k) => (
              <path
                key={`max-${k}`}
                d={`M ${180 + k * 24} 152 Q ${180 + k * 36} 88 ${180 + k * 56} 14`}
                fill="none"
                stroke="#F6CD91"
                strokeOpacity="0.32"
                strokeWidth="2"
              />
            ))}
            {[-1.5, -0.5, 0.5, 1.5].map((k) => (
              <path
                key={`min-${k}`}
                d={`M ${180 + k * 24} 152 Q ${180 + k * 36} 88 ${180 + k * 56} 14`}
                fill="none"
                stroke="#F3B8B8"
                strokeOpacity="0.28"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
            ))}
            {/* Expanding concentric circular wavefronts from S1 & S2 */}
            {Array.from({ length: 8 }).map((_, i) => {
              const r = i * ringGap + phaseShift;
              return (
                <g key={i}>
                  <circle cx={s1x} cy={sy} r={r} fill="none" stroke="#A9D9EE" strokeWidth="1.4" strokeOpacity={Math.max(0.12, 0.72 - r / 240)} />
                  <circle cx={s2x} cy={sy} r={r} fill="none" stroke="#C9B6E4" strokeWidth="1.4" strokeOpacity={Math.max(0.12, 0.72 - r / 240)} />
                </g>
              );
            })}
            {/* Path segments d1 & d2 to observation point M */}
            <line x1={s1x} y1={sy} x2={mx} y2={my} stroke="#F6CD91" strokeWidth="1.8" strokeDasharray="4 3" />
            <line x1={s2x} y1={sy} x2={mx} y2={my} stroke="#F6CD91" strokeWidth="1.8" strokeDasharray="4 3" />
            {/* Sources S1, S2 */}
            <circle cx={s1x} cy={sy} r="8" fill="#A9D9EE" stroke="#FFF8E7" strokeWidth="2" />
            <text x={s1x} y={sy + 21} textAnchor="middle" fill="#A9D9EE" fontSize="10.5" fontFamily="monospace" fontWeight="bold">S₁</text>
            <circle cx={s2x} cy={sy} r="8" fill="#C9B6E4" stroke="#FFF8E7" strokeWidth="2" />
            <text x={s2x} y={sy + 21} textAnchor="middle" fill="#C9B6E4" fontSize="10.5" fontFamily="monospace" fontWeight="bold">S₂</text>
            {/* Point M highlight */}
            <circle
              cx={mx}
              cy={my}
              r={isMax ? 10 + Math.sin(t * 6) * 2 : 7}
              fill={isMax ? "#F6CD91" : isMin ? "#192636" : "#B8D8B2"}
              stroke={isMin ? "#F3B8B8" : "#FFF8E7"}
              strokeWidth="2.5"
            />
            <text x={mx} y={my - 14} textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
              M ({isMax ? "Cực đại" : isMin ? "Cực tiểu" : `Δd=${ratio.toFixed(1)}λ`})
            </text>
          </g>
        </svg>
      );
    }

    if (slug === "simple-harmonic-motion") {
      const f = params.f ?? 1;
      const ampCm = params.A ?? 10;
      const rPx = Math.max(20, Math.min(54, ampCm * 2.6));
      const omega = 2 * Math.PI * f;
      const theta = omega * t;
      const cx = 74;
      const cy = 95;
      const px = cx + rPx * Math.cos(theta);
      const py = cy - rPx * Math.sin(theta);
      const wavePts = Array.from({ length: 64 })
        .map((_, i) => {
          const wx = 152 + i * 3.0;
          const wt = t - i * 0.025;
          const wy = cy - rPx * Math.cos(omega * wt);
          return `${wx.toFixed(1)},${wy.toFixed(1)}`;
        })
        .join(" ");
      const curY = cy - rPx * Math.cos(theta);
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Dao động điều hòa và vòng tròn lượng giác Fresnel">
          {/* Fresnel Reference Circle on left */}
          <circle cx={cx} cy={cy} r={rPx} fill="none" stroke="#C99A43" strokeWidth="2" strokeDasharray="3 3" />
          <line x1={cx - rPx - 10} y1={cy} x2={cx + rPx + 10} y2={cy} stroke="#FFF8E7" strokeOpacity="0.25" />
          <line x1={cx} y1={cy - rPx - 10} x2={cx} y2={cy + rPx + 10} stroke="#FFF8E7" strokeOpacity="0.25" />
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#F6CD91" strokeWidth="2.8" />
          <circle cx={px} cy={py} r="5.5" fill="#F6CD91" stroke="#FFF8E7" strokeWidth="1.5" />
          <text x={cx} y="24" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace">Vòng tròn Fresnel</text>
          {/* Oscillating vertical axis x(t) */}
          <line x1="152" y1="24" x2="152" y2="168" stroke="#FFF8E7" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="148" y1={cy} x2="346" y2={cy} stroke="#FFF8E7" strokeOpacity="0.3" strokeDasharray="4 4" />
          {/* Projection from circle's x-component onto oscillating block */}
          <line x1={px} y1={py} x2={px} y2={cy} stroke="#A9D9EE" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx={px} cy={cy} r="4.5" fill="#A9D9EE" />
          {/* Sinusoidal x(t) trace */}
          <polyline points={wavePts} fill="none" stroke="#A9D9EE" strokeWidth="3" />
          <rect x="142" y={curY - 8} width="20" height="16" rx="4" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
          <text x="248" y="24" textAnchor="middle" fill="#A9D9EE" fontSize="10" fontFamily="monospace">
            Đồ thị x(t) = {ampCm}·cos(ωt)
          </text>
          <text x="342" y={cy - 6} textAnchor="end" fill="#FFF8E7" fontSize="9.5" fontFamily="monospace">t</text>
        </svg>
      );
    }

    if (slug === "sound-waves") {
      const f = params.f ?? 440;
      const kScale = 0.045 + Math.min(0.09, Math.log10(Math.max(50, f) / 40) * 0.04);
      const coneShift = Math.sin(t * 9) * 4;
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Sóng âm dọc gồm các vùng nén và giãn không khí">
          {/* Speaker cone */}
          <rect x="18" y="72" width="18" height="46" rx="3" fill="#74513C" stroke="#C99A43" strokeWidth="2" />
          <polygon points={`36,72 ${58 + coneShift},48 ${58 + coneShift},142 36,118`} fill="#C99A43" stroke="#FFF8E7" strokeWidth="2" />
          {/* Longitudinal air particles showing compressions and rarefactions */}
          {Array.from({ length: 18 }).map((_, col) => {
            const baseX = 76 + col * 15;
            const dx = Math.sin(col * kScale * 18 - t * 6.5) * 6.5;
            return [54, 74, 95, 116, 136].map((rowY, ri) => (
              <circle
                key={`${col}-${ri}`}
                cx={baseX + dx + (ri % 2) * 2.5}
                cy={rowY}
                r="3.2"
                fill="#A9D9EE"
                fillOpacity={0.55 + Math.max(0, Math.cos(col * kScale * 18 - t * 6.5)) * 0.45}
              />
            ));
          })}
          <text x="200" y="28" textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace" fontWeight="bold">
            Sóng dọc: các lớp không khí NÉN ↔ GIÃN ({f} Hz)
          </text>
          <text x="200" y="172" textAnchor="middle" fill="#A9D9EE" fontSize="10" fontFamily="monospace">
            Bước sóng λ = v/f = {((params.vSound ?? 340) / Math.max(1, f)).toFixed(2)} m
          </text>
        </svg>
      );
    }

    const rawF = params.f ?? 2;
    const freq = rawF > 20 ? 1.5 + Math.log10(rawF / 20) * 2.5 : Math.max(1, Math.min(6, rawF * 0.85));
    const amp = Math.min(54, Math.max(16, (params.A ?? 6) * 3.4));
    const pts = Array.from({ length: 72 })
      .map((_, i) => {
        const x = 24 + i * 4.4;
        const y = 95 - amp * Math.sin((i / 72) * Math.PI * 2 * freq - t * 3.5);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Sóng cơ ngang truyền theo phương Ox">
        <line x1="20" y1="95" x2="340" y2="95" stroke="#FFF8E7" strokeOpacity="0.3" strokeDasharray="4 4" />
        <polyline points={pts} fill="none" stroke="#A9D9EE" strokeWidth="3.5" />
        <circle cx="24" cy={95 - amp * Math.sin(-t * 3.5)} r="6" fill="#F6CD91" />
      </svg>
    );
  }

  if (visualKind === "optics") {
    if (slug === "light-reflection") {
      const iDeg = params.angleI ?? params.iDeg ?? 35;
      const rad = (iDeg * Math.PI) / 180;
      const dx = Math.sin(rad) * 110;
      const dy = Math.cos(rad) * 110;
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Phản xạ ánh sáng trên gương phẳng">
          <rect x="40" y="148" width="280" height="12" fill="#A9D9EE" stroke="#FFF8E7" strokeWidth="2" />
          <line x1="180" y1="24" x2="180" y2="148" stroke="#FFF8E7" strokeOpacity="0.45" strokeDasharray="4 4" />
          <line x1={180 - dx} y1={148 - dy} x2="180" y2="148" stroke="#F6CD91" strokeWidth="3.5" />
          <line x1="180" y1="148" x2={180 + dx} y2={148 - dy} stroke="#F3B8B8" strokeWidth="3.5" />
          <text x="122" y="34" fill="#F6CD91" fontSize="11" fontFamily="monospace">i = {iDeg}°</text>
          <text x="192" y="34" fill="#F3B8B8" fontSize="11" fontFamily="monospace">i&apos; = {iDeg}°</text>
        </svg>
      );
    }
    if (slug === "light-refraction") {
      const iDeg = params.angleI ?? params.iDeg ?? 40;
      const iRad = (iDeg * Math.PI) / 180;
      const rawSinR = ((params.n1 ?? 1) * Math.sin(iRad)) / Math.max(0.5, params.n2 ?? 1.5);
      const isTir = Math.abs(rawSinR) > 1;
      const rRad = isTir ? iRad : Math.asin(Math.max(-1, Math.min(1, rawSinR)));
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Khúc xạ ánh sáng theo định luật Snell">
          <rect x="20" y="95" width="320" height="82" fill="#5CA4C9" fillOpacity="0.35" />
          <line x1="20" y1="95" x2="340" y2="95" stroke="#A9D9EE" strokeWidth="2" />
          <line x1="180" y1="16" x2="180" y2="176" stroke="#FFF8E7" strokeOpacity="0.4" strokeDasharray="4 4" />
          <line x1={180 - Math.sin(iRad) * 78} y1={95 - Math.cos(iRad) * 78} x2="180" y2="95" stroke="#F6CD91" strokeWidth="3.2" />
          {isTir ? (
            <>
              <line x1="180" y1="95" x2={180 + Math.sin(iRad) * 78} y2={95 - Math.cos(iRad) * 78} stroke="#F3B8B8" strokeWidth="3.4" />
              <text x="180" y="142" textAnchor="middle" fill="#F3B8B8" fontSize="11.5" fontWeight="bold">
                ✦ PHẢN XẠ TOÀN PHẦN (i &gt; i_gh)
              </text>
            </>
          ) : (
            <line x1="180" y1="95" x2={180 + Math.sin(rRad) * 78} y2={95 + Math.cos(rRad) * 78} stroke="#F3B8B8" strokeWidth="3.2" />
          )}
          <text x="28" y="30" fill="#F4E4C1" fontSize="10.5" fontFamily="monospace">Môi trường 1 (n₁={params.n1 ?? 1}, i={iDeg}°)</text>
          <text x="28" y="168" fill="#A9D9EE" fontSize="10.5" fontFamily="monospace">
            Môi trường 2 (n₂={params.n2 ?? 1.5}{isTir ? "" : `, r=${((rRad * 180) / Math.PI).toFixed(1)}°`})
          </text>
        </svg>
      );
    }
    if (slug === "prism-dispersion") {
      const spectrum = ["#FF5E5E", "#FFA447", "#F6E05E", "#68D391", "#63B3ED", "#7F9CF5", "#B794F4"];
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Tán sắc ánh sáng qua lăng kính">
          <polygon points="180,26 115,156 245,156" fill="#A9D9EE" fillOpacity="0.28" stroke="#A9D9EE" strokeWidth="2.5" />
          <line x1="24" y1="110" x2="146" y2="92" stroke="#FFF8E7" strokeWidth="4.5" />
          {spectrum.map((col, idx) => (
            <g key={col}>
              <line x1="146" y1="92" x2={208 + idx * 1.4} y2={84 + idx * 4} stroke={col} strokeWidth="2" />
              <line x1={208 + idx * 1.4} y1={84 + idx * 4} x2="340" y2={76 + idx * 13} stroke={col} strokeWidth="2.8" />
            </g>
          ))}
        </svg>
      );
    }
    if (slug === "diverging-lens") {
      const fMag = params.fMag ?? 15;
      const d = params.d ?? 30;
      const scale = 2.0;
      const fPx = Math.min(82, fMag * scale);
      const objX = Math.max(28, 180 - d * scale);
      const objH = 38;
      const dp = (d * -fMag) / (d + fMag); // negative (virtual image on same side)
      const imgX = Math.max(36, 180 + dp * scale);
      const imgH = objH * (-dp / d);
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Thấu kính phân kỳ tạo ảnh ảo nhỏ hơn vật">
          <line x1="18" y1="108" x2="342" y2="108" stroke="#FFF8E7" strokeOpacity="0.35" strokeDasharray="5 4" />
          <path d="M 168 28 Q 182 108 168 180 L 192 180 Q 178 108 192 28 Z" fill="#A9D9EE" fillOpacity="0.35" stroke="#A9D9EE" strokeWidth="2.5" />
          {/* Object AB */}
          <line x1={objX} y1="108" x2={objX} y2={108 - objH} stroke="#F6CD91" strokeWidth="3.5" />
          <polygon points={`${objX},${108 - objH - 6} ${objX - 5},${108 - objH + 3} ${objX + 5},${108 - objH + 3}`} fill="#F6CD91" />
          <text x={objX} y="124" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace">Vật</text>
          {/* Parallel ray -> diverges from F' */}
          <line x1={objX} y1={108 - objH} x2="180" y2={108 - objH} stroke="#F6CD91" strokeWidth="2" />
          <line x1={180 - fPx} y1="108" x2="180" y2={108 - objH} stroke="#F3B8B8" strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="180" y1={108 - objH} x2="336" y2={108 - objH - (objH / Math.max(12, fPx)) * 156} stroke="#F3B8B8" strokeWidth="2.2" />
          {/* Center ray through O */}
          <line x1={objX} y1={108 - objH} x2="330" y2={108 + ((150 / Math.max(10, 180 - objX)) * objH)} stroke="#B8D8B2" strokeWidth="1.8" />
          {/* Virtual Image A'B' */}
          <line x1={imgX} y1="108" x2={imgX} y2={108 - imgH} stroke="#F3B8B8" strokeWidth="3" strokeDasharray="3 2" />
          <circle cx={180 - fPx} cy="108" r="4" fill="#C99A43" />
          <text x={180 - fPx} y="124" textAnchor="middle" fill="#C99A43" fontSize="10" fontFamily="monospace">F&apos;</text>
          <text x={imgX} y={100 - imgH} textAnchor="middle" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">Ảnh ảo</text>
        </svg>
      );
    }
    const f = params.f ?? 15;
    const d = params.d ?? 30;
    const scale = 1.9;
    const fPx = Math.min(76, f * scale);
    const objX = Math.max(26, 180 - d * scale);
    const objH = 36;
    const isReal = d > f + 0.5;
    const dp = Math.abs(d - f) < 0.5 ? 200 : (d * f) / (d - f);
    const imgX = Math.max(28, Math.min(338, 180 + dp * scale));
    const kMag = Math.min(2.1, Math.abs(dp / Math.max(1, d)));
    const imgH = objH * kMag;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Thấu kính hội tụ và đường truyền tia sáng">
        <line x1="18" y1="95" x2="342" y2="95" stroke="#FFF8E7" strokeOpacity="0.35" strokeDasharray="5 4" />
        <ellipse cx="180" cy="95" rx="11" ry="72" fill="#A9D9EE" fillOpacity="0.35" stroke="#A9D9EE" strokeWidth="2.5" />
        {/* Focus points F and F' */}
        <circle cx={180 - fPx} cy="95" r="3.5" fill="#C99A43" />
        <circle cx={180 + fPx} cy="95" r="3.5" fill="#C99A43" />
        <text x={180 - fPx} y="110" textAnchor="middle" fill="#C99A43" fontSize="9.5" fontFamily="monospace">F</text>
        <text x={180 + fPx} y="110" textAnchor="middle" fill="#C99A43" fontSize="9.5" fontFamily="monospace">F&apos;</text>
        {/* Object AB */}
        <line x1={objX} y1="95" x2={objX} y2={95 - objH} stroke="#F6CD91" strokeWidth="3.5" />
        <polygon points={`${objX},${95 - objH - 6} ${objX - 5},${95 - objH + 3} ${objX + 5},${95 - objH + 3}`} fill="#F6CD91" />
        {/* Parallel ray through F' */}
        <line x1={objX} y1={95 - objH} x2="180" y2={95 - objH} stroke="#F6CD91" strokeWidth="2" />
        <line x1="180" y1={95 - objH} x2="340" y2={95 - objH + (objH / Math.max(12, fPx)) * 160} stroke="#F3B8B8" strokeWidth="2" />
        {/* Center ray through O */}
        <line x1={objX} y1={95 - objH} x2="340" y2={95 + ((160 / Math.max(10, 180 - objX)) * objH)} stroke="#B8D8B2" strokeWidth="1.8" />
        {/* Image A'B' (Real inverted OR Virtual upright dashed) */}
        {isReal ? (
          <>
            <line x1={imgX} y1="95" x2={imgX} y2={Math.min(176, 95 + imgH)} stroke="#F3B8B8" strokeWidth="3.5" />
            <text x={imgX} y={Math.min(186, 108 + imgH)} textAnchor="middle" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">Ảnh thật</text>
          </>
        ) : d < f - 0.5 ? (
          <>
            <line x1={imgX} y1="95" x2={imgX} y2={Math.max(16, 95 - imgH)} stroke="#F3B8B8" strokeWidth="3" strokeDasharray="4 2" />
            <text x={imgX} y="16" textAnchor="middle" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">Ảnh ảo (Kính lúp)</text>
          </>
        ) : (
          <text x="260" y="34" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace">Chùm ló song song (d = f)</text>
        )}
      </svg>
    );
  }

  if (visualKind === "gas-piston") {
    const pistonX = 88 + p * 140;
    const tempK = params.T ?? 300;
    const vL = Math.max(1, params.V ?? 22.4);
    const nMol = params.n ?? 1;
    const pressKPa = (nMol * 8.314 * tempK) / (vL / 1000) / 1000;
    const pressFrac = Math.max(0.05, Math.min(1, pressKPa / 450));
    const needleAng = Math.PI - pressFrac * Math.PI;
    const chamberGlow = tempK < 280 ? "#3B74B8" : tempK < 420 ? "#C99A43" : "#D94E4E";
    const speedFactor = 0.6 + (tempK / 300) * 1.1;
    const particleCount = Math.max(8, Math.min(24, Math.round(nMol * 6)));
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Xi-lanh khí lý tưởng và áp kế Bourdon">
        {/* Chamber with temperature tint */}
        <rect x="24" y="34" width="232" height="122" rx="8" fill={chamberGlow} fillOpacity="0.16" stroke="#C99A43" strokeWidth="3" />
        {Array.from({ length: particleCount }).map((_, i) => {
          const spanX = Math.max(24, pistonX - 42);
          const rawX = (i * 37 + t * 65 * speedFactor) % (spanX * 2);
          const px = 34 + (rawX <= spanX ? rawX : spanX * 2 - rawX);
          const rawY = (i * 53 + t * 50 * speedFactor) % 192;
          const py = 46 + (rawY <= 96 ? rawY : 192 - rawY);
          return <circle key={i} cx={px} cy={py} r="4" fill={tempK > 420 ? "#F6CD91" : "#A9D9EE"} stroke="#FFF8E7" strokeOpacity="0.4" />;
        })}
        {/* Piston Head & Rod */}
        <rect x={pistonX} y="36" width="16" height="118" fill="#C99A43" stroke="#FFF8E7" strokeWidth="2" />
        <rect x={pistonX + 16} y="88" width={Math.max(8, 250 - pistonX)} height="14" fill="#74513C" />
        {/* Bourdon Analog Pressure Gauge on Right */}
        <path d="M 272 104 A 38 38 0 0 1 348 104" fill="#14202C" stroke="#C99A43" strokeWidth="2.5" />
        <path d="M 272 104 A 38 38 0 0 1 348 104" fill="none" stroke={pressFrac > 0.75 ? "#F3B8B8" : "#B8D8B2"} strokeWidth="4" strokeDasharray={`${Math.round(pressFrac * 120)} 140`} />
        <line x1="310" y1="104" x2={310 + Math.cos(needleAng) * 30} y2={104 - Math.sin(needleAng) * 30} stroke="#F6CD91" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="310" cy="104" r="4.5" fill="#F3B8B8" />
        <text x="310" y="126" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
          {pressKPa.toFixed(1)} kPa
        </text>
        <text x="310" y="142" textAnchor="middle" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace">
          {(pressKPa / 101.325).toFixed(2)} atm
        </text>
        <text x="140" y="176" textAnchor="middle" fill="#F4E4C1" fontSize="10" fontFamily="monospace">
          V = {vL} L · T = {tempK} K · n = {nMol} mol
        </text>
      </svg>
    );
  }

  if (visualKind === "photoelectric") {
    const wl = params.wavelengthNm ?? 320;
    const workEv = params.workFunctionEv ?? 2.3;
    const photonEv = 1240 / Math.max(150, wl);
    const ejected = photonEv >= workEv;
    const keMax = Math.max(0, photonEv - workEv);
    const beamColor =
      wl < 380
        ? "#C9B6E4"
        : wl < 450
        ? "#7F9CF5"
        : wl < 495
        ? "#63B3ED"
        : wl < 570
        ? "#68D391"
        : wl < 610
        ? "#F6E05E"
        : "#FF6B6B";
    const meterFrac = ejected ? Math.min(1, 0.25 + keMax / 4) : 0;
    const meterRad = Math.PI - meterFrac * Math.PI;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Hiệu ứng quang điện ngoài và phổ bước sóng ánh sáng">
        <rect x="24" y="28" width="218" height="122" rx="18" fill="#182330" stroke="#C99A43" strokeWidth="2.5" />
        <rect x="46" y="48" width="14" height="82" rx="3" fill="#B8C4CC" />
        <text x="53" y="144" textAnchor="middle" fill="#A9D9EE" fontSize="8.5" fontFamily="monospace">Catôt</text>
        <rect x="206" y="48" width="14" height="82" rx="3" fill="#C99A43" />
        <text x="213" y="144" textAnchor="middle" fill="#F6CD91" fontSize="8.5" fontFamily="monospace">Anôt</text>
        {/* Wavelength-colored incident photons */}
        {[0, 1, 2].map((i) => (
          <line key={i} x1={115 + i * 20} y1="14" x2={60} y2={62 + i * 22} stroke={beamColor} strokeWidth="2.8" strokeDasharray="5 3" />
        ))}
        <text x="166" y="22" fill={beamColor} fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          λ={wl}nm ({photonEv.toFixed(2)}eV)
        </text>
        {ejected ? (
          [0, 1, 2, 3].map((i) => {
            const ex = 64 + (((t * (75 + keMax * 45) + i * 42) % 140));
            return <circle key={i} cx={ex} cy={62 + i * 18} r="4.5" fill="#F6CD91" stroke="#FFF8E7" strokeWidth="1" />;
          })
        ) : (
          <text x="134" y="96" textAnchor="middle" fill="#F3B8B8" fontSize="10.5" fontWeight="bold">
            hf &lt; A ({workEv} eV): Tắt dòng!
          </text>
        )}
        {/* Micro-ammeter & Energy Comparison on Right */}
        <path d="M 262 82 A 36 36 0 0 1 334 82" fill="#14202C" stroke="#C99A43" strokeWidth="2" />
        <line x1="298" y1="82" x2={298 + Math.cos(meterRad) * 28} y2={82 - Math.sin(meterRad) * 28} stroke="#B8D8B2" strokeWidth="2.8" />
        <text x="298" y="99" textAnchor="middle" fill="#F6CD91" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          {ejected ? "CÓ DÒNG e⁻" : "I = 0 μA"}
        </text>
        {/* Photon vs Work function bars */}
        <text x="254" y="122" fill={beamColor} fontSize="9" fontFamily="monospace">hf={photonEv.toFixed(2)}</text>
        <rect x="254" y="126" width={Math.min(92, photonEv * 13)} height="8" rx="3" fill={beamColor} />
        <text x="254" y="146" fill="#F3B8B8" fontSize="9" fontFamily="monospace">A={workEv.toFixed(1)}</text>
        <rect x="254" y="150" width={Math.min(92, workEv * 13)} height="8" rx="3" fill="#8C3B47" />
        <text x="134" y="176" textAnchor="middle" fill="#B8D8B2" fontSize="10" fontFamily="monospace">
          {ejected ? `Động năng cực đại E_đmax = ${keMax.toFixed(2)} eV` : `Cần λ ≤ ${Math.round(1240 / workEv)} nm để bật electron!`}
        </text>
      </svg>
    );
  }

  if (visualKind === "collision") {
    if (slug === "inelastic-collision") {
      const m1 = params.m1 ?? 4;
      const v1 = params.v1 ?? 8;
      const m2 = params.m2 ?? 4;
      const vp = (m1 * v1) / Math.max(1, m1 + m2);
      const phase = (t * 0.52) % 2;
      const impactX = 180;
      const x1 = phase < 1 ? 52 + phase * (impactX - 72) : impactX - 20 + (phase - 1) * Math.min(110, vp * 15);
      const x2 = phase < 1 ? impactX + 20 : impactX + 20 + (phase - 1) * Math.min(110, vp * 15);
      const coupled = phase >= 1;
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Va chạm mềm hai vật dính vào nhau">
          <defs>
            <marker id="colArr" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
              <path d="M0,0 L10,4 L0,8 Z" fill="#F6CD91" />
            </marker>
          </defs>
          <line x1="20" y1="132" x2="340" y2="132" stroke="#C99A43" strokeWidth="4" />
          {/* Velocity vector before / after */}
          {!coupled ? (
            <line x1={x1} y1="74" x2={Math.min(330, x1 + v1 * 5.5)} y2="74" stroke="#F6CD91" strokeWidth="3" markerEnd="url(#colArr)" />
          ) : (
            <line x1={(x1 + x2) / 2} y1="68" x2={Math.min(340, (x1 + x2) / 2 + vp * 7)} y2="68" stroke="#F6CD91" strokeWidth="3" markerEnd="url(#colArr)" />
          )}
          <rect x={x1 - 20} y="92" width="40" height="38" rx="6" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
          <text x={x1} y="115" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontWeight="bold">m₁</text>
          <rect x={x2 - 20} y="92" width="40" height="38" rx="6" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
          <text x={x2} y="115" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontWeight="bold">m₂</text>
          {coupled && (
            <rect x={x1 - 23} y="88" width="86" height="45" rx="9" fill="none" stroke="#F6CD91" strokeWidth="2.2" strokeDasharray="5 3" />
          )}
          <text x="180" y="30" textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace" fontWeight="bold">
            {coupled ? `Sau va chạm: Dính chung → v' = ${vp.toFixed(2)} m/s` : `Trước va chạm: m₁ tiến tới m₂ (v₁ = ${v1} m/s)`}
          </text>
        </svg>
      );
    }

    if (slug === "elastic-collision") {
      const m1 = params.m1 ?? 4;
      const v1 = params.v1 ?? 6;
      const m2 = params.m2 ?? 4;
      const v2 = params.v2 ?? 0;
      const sumM = Math.max(1, m1 + m2);
      const v1p = ((m1 - m2) * v1 + 2 * m2 * v2) / sumM;
      const v2p = ((m2 - m1) * v2 + 2 * m1 * v1) / sumM;
      const phase = (t * 0.52) % 2;
      const x1 = phase < 1 ? 56 + phase * 102 : Math.max(28, Math.min(325, 158 + (phase - 1) * v1p * 14));
      const x2 = phase < 1 ? 248 + phase * Math.max(-50, Math.min(0, v2 * 6)) - (1 - phase) * 0 : Math.max(40, Math.min(332, 198 + (phase - 1) * v2p * 14));
      const preX2 = phase < 1 ? 198 - (1 - phase) * Math.min(90, Math.max(-60, v2 * 10)) : x2;
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Va chạm đàn hồi bảo toàn động lượng và động năng">
          <line x1="20" y1="132" x2="340" y2="132" stroke="#C99A43" strokeWidth="4" />
          <circle cx={x1} cy="110" r={16 + Math.min(9, m1 * 0.45)} fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
          <text x={x1} y="114" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontWeight="bold">m₁</text>
          <circle cx={preX2} cy="110" r={16 + Math.min(9, m2 * 0.45)} fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
          <text x={preX2} y="114" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontWeight="bold">m₂</text>
          <text x="180" y="30" textAnchor="middle" fill="#A9D9EE" fontSize="11" fontFamily="monospace" fontWeight="bold">
            {phase < 1 ? `Trước va chạm: v₁=${v1}, v₂=${v2} m/s` : `Đàn hồi: v₁'=${v1p.toFixed(1)}, v₂'=${v2p.toFixed(1)} m/s`}
          </text>
        </svg>
      );
    }

    // linear-momentum impulse cushion
    const dt = Math.max(0.1, params.dt ?? 0.5);
    const force = Math.abs((params.m ?? 4) * (params.v ?? 6)) / dt;
    const fBar = Math.min(110, force * 0.9);
    const phase = (t * 0.55) % 1.4;
    const cartX = phase < 1 ? 42 + phase * 186 : 228;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Động lượng và xung lượng của lực hãm">
        <line x1="20" y1="132" x2="340" y2="132" stroke="#C99A43" strokeWidth="4" />
        {/* Cushion / airbag on right */}
        <rect x="274" y="84" width={Math.max(14, 40 - (phase >= 1 ? 12 : 0))} height="46" rx="12" fill="#A9D9EE" fillOpacity="0.45" stroke="#A9D9EE" strokeWidth="2.5" />
        <rect x="314" y="70" width="16" height="62" fill="#74513C" />
        <rect x={cartX} y="92" width="46" height="38" rx="6" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
        <text x={cartX + 23} y="115" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontWeight="bold">m·v</text>
        {/* Impulse force arrow */}
        <line x1="274" y1="54" x2={Math.max(40, 274 - fBar)} y2="54" stroke="#F3B8B8" strokeWidth="4" />
        <text x="180" y="30" textAnchor="middle" fill="#F3B8B8" fontSize="11" fontFamily="monospace" fontWeight="bold">
          Lực hãm F = |Δp|/Δt = {force.toFixed(1)} N (Δt = {dt} s)
        </text>
      </svg>
    );
  }

  if (visualKind === "orbit") {
    if (slug === "universal-gravitation") {
      const rKm = params.rKm ?? 7000;
      const sep = 82 + Math.min(120, ((rKm - 6500) / 38500) * 120);
      const x1 = 180 - sep / 2;
      const x2 = 180 + sep / 2;
      const m1R = 16 + Math.min(14, (params.m1 ?? 6) * 0.7);
      const fLen = Math.max(18, Math.min(54, 48 * (7000 / Math.max(6500, rKm))));
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Định luật vạn vật hấp dẫn Newton giữa hai thiên thể">
          <defs>
            <marker id="gravArr" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
              <path d="M0,0 L10,4 L0,8 Z" fill="#F3B8B8" />
            </marker>
          </defs>
          <line x1={x1} y1="98" x2={x2} y2="98" stroke="#FFF8E7" strokeOpacity="0.3" strokeDasharray="4 4" />
          {/* Equal & opposite mutual gravitational force arrows */}
          <line x1={x1 + m1R} y1="98" x2={x1 + m1R + fLen} y2="98" stroke="#F3B8B8" strokeWidth="3.2" markerEnd="url(#gravArr)" />
          <line x1={x2 - 12} y1="98" x2={x2 - 12 - fLen} y2="98" stroke="#F3B8B8" strokeWidth="3.2" markerEnd="url(#gravArr)" />
          <circle cx={x1} cy="98" r={m1R} fill="#4B9CD3" stroke="#FFF8E7" strokeWidth="2.2" />
          <text x={x1} y="102" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontWeight="bold">M₁</text>
          <circle cx={x2} cy="98" r="11" fill="#F6CD91" stroke="#FFF8E7" strokeWidth="2" />
          <text x={x2} y="102" textAnchor="middle" fill="#243447" fontSize="9.5" fontWeight="bold">m₂</text>
          <text x="180" y="34" textAnchor="middle" fill="#F3B8B8" fontSize="11" fontFamily="monospace" fontWeight="bold">
            F₁₂ = F₂₁ = {primaryValue} N (r = {rKm} km)
          </text>
          <text x="180" y="164" textAnchor="middle" fill="#A9D9EE" fontSize="10" fontFamily="monospace">
            Khoảng cách r tăng 2 lần → Lực hấp dẫn giảm 4 lần (1/r²)
          </text>
        </svg>
      );
    }

    const ang = t * (0.9 + p * 1.4);
    const r = 56;
    const px = 180 + r * Math.cos(ang);
    const py = 95 + r * Math.sin(ang);
    // Tangent velocity unit vector (-sin, cos)
    const tx = px - Math.sin(ang) * 34;
    const ty = py + Math.cos(ang) * 34;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Chuyển động tròn đều với vectơ vận tốc tiếp tuyến và lực hướng tâm">
        <defs>
          <marker id="orbF" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L10,4 L0,8 Z" fill="#F3B8B8" /></marker>
          <marker id="orbV" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L10,4 L0,8 Z" fill="#B8D8B2" /></marker>
        </defs>
        <circle cx="180" cy="95" r={r} fill="none" stroke="#FFF8E7" strokeOpacity="0.28" strokeDasharray="4 4" />
        <circle cx="180" cy="95" r="14" fill="#F6CD91" stroke="#C99A43" strokeWidth="2.5" />
        {/* Centripetal force pointing inward */}
        <line x1={px} y1={py} x2={180 + (px - 180) * 0.42} y2={95 + (py - 95) * 0.42} stroke="#F3B8B8" strokeWidth="3" markerEnd="url(#orbF)" />
        {/* Tangent velocity vector perpendicular to radius */}
        <line x1={px} y1={py} x2={tx} y2={ty} stroke="#B8D8B2" strokeWidth="3" markerEnd="url(#orbV)" />
        <circle cx={px} cy={py} r="9" fill="#A9D9EE" stroke="#FFF8E7" strokeWidth="2" />
        <text x="20" y="24" fill="#B8D8B2" fontSize="10" fontFamily="monospace">→ v tiếp tuyến</text>
        <text x="20" y="40" fill="#F3B8B8" fontSize="10" fontFamily="monospace">→ F_ht hướng tâm (vuông góc v)</text>
      </svg>
    );
  }

  if (visualKind === "thermal") {
    if (slug === "phase-change") {
      const m = Math.max(0.1, params.mass ?? 1);
      const q = params.heatKJ ?? 450;
      const q1 = m * 21;
      const q2 = q1 + m * 334;
      const q3 = q2 + m * 420;
      const q4 = q3 + m * 2260;
      const maxQ = Math.max(q4 + m * 200, 3200);
      const toX = (val: number) => 42 + Math.min(1, val / maxQ) * 296;
      const toY = (temp: number) => 154 - ((Math.max(-15, Math.min(130, temp)) + 15) / 145) * 124;
      const curvePts = [
        `${toX(0).toFixed(1)},${toY(-10).toFixed(1)}`,
        `${toX(q1).toFixed(1)},${toY(0).toFixed(1)}`,
        `${toX(q2).toFixed(1)},${toY(0).toFixed(1)}`,
        `${toX(q3).toFixed(1)},${toY(100).toFixed(1)}`,
        `${toX(q4).toFixed(1)},${toY(100).toFixed(1)}`,
        `${toX(maxQ).toFixed(1)},${toY(125).toFixed(1)}`,
      ].join(" ");
      const curX = toX(q);
      const curY = toY(primaryValue);
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Đồ thị đường cong nóng chảy và sôi của nước">
          <line x1="42" y1="164" x2="344" y2="164" stroke="#FFF8E7" strokeOpacity="0.4" strokeWidth="1.8" />
          <line x1="42" y1="22" x2="42" y2="164" stroke="#FFF8E7" strokeOpacity="0.4" strokeWidth="1.8" />
          {/* 0°C and 100°C reference lines */}
          <line x1="42" y1={toY(0)} x2="340" y2={toY(0)} stroke="#A9D9EE" strokeOpacity="0.35" strokeDasharray="4 4" />
          <line x1="42" y1={toY(100)} x2="340" y2={toY(100)} stroke="#F3B8B8" strokeOpacity="0.35" strokeDasharray="4 4" />
          <text x="36" y={toY(0) + 4} textAnchor="end" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace">0°</text>
          <text x="36" y={toY(100) + 4} textAnchor="end" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">100°</text>
          <polyline points={curvePts} fill="none" stroke="#F6CD91" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Plateau labels */}
          <text x={(toX(q1) + toX(q2)) / 2} y={toY(0) - 8} textAnchor="middle" fill="#A9D9EE" fontSize="9" fontFamily="monospace">Nóng chảy</text>
          <text x={(toX(q3) + toX(q4)) / 2} y={toY(100) - 8} textAnchor="middle" fill="#F3B8B8" fontSize="9" fontFamily="monospace">Sôi hóa hơi (100°C)</text>
          {/* Current Q marker */}
          <line x1={curX} y1={curY} x2={curX} y2="164" stroke="#B8D8B2" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx={curX} cy={curY} r="7" fill="#B8D8B2" stroke="#FFF8E7" strokeWidth="2" />
          <text x="192" y="180" textAnchor="middle" fill="#F4E4C1" fontSize="10" fontFamily="monospace">
            Nhiệt lượng cung cấp Q = {q} kJ → T = {primaryValue} °C
          </text>
        </svg>
      );
    }

    const dT = params.dT ?? 25;
    const matC = params.c ?? 4200;
    const vibAmp = Math.max(0.8, (dT / 80) * 5.5);
    const matName = matC <= 420 ? "Đồng (c=380)" : matC <= 600 ? "Sắt (c=460)" : "Nước / Chất giữ nhiệt";
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Dẫn nhiệt và nhiệt lượng Q = mcΔT">
        <defs>
          <linearGradient id="heatGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D94E4E" />
            <stop offset={`${Math.max(15, p * 100)}%`} stopColor="#F6CD91" />
            <stop offset="100%" stopColor="#5CA4C9" />
          </linearGradient>
        </defs>
        {/* Conducting Bar + Vibrating Lattice Atoms */}
        <rect x="44" y="64" width="272" height="52" rx="10" fill="url(#heatGrad)" stroke="#FFF8E7" strokeWidth="2.5" />
        {Array.from({ length: 8 }).map((_, i) => {
          const baseX = 68 + i * 32;
          const localAmp = vibAmp * (1 - i * 0.08);
          const dx = Math.sin(t * 14 + i * 1.3) * localAmp;
          const dy = Math.cos(t * 16 + i * 0.9) * localAmp;
          return <circle key={i} cx={baseX + dx} cy={90 + dy} r="4.5" fill="#243447" fillOpacity="0.65" stroke="#FFF8E7" strokeWidth="1" />;
        })}
        <text x="54" y="52" fill="#F3B8B8" fontSize="10.5" fontFamily="monospace" fontWeight="bold">Nguồn nóng (+{dT}°C)</text>
        <text x="306" y="52" textAnchor="end" fill="#A9D9EE" fontSize="10.5" fontFamily="monospace" fontWeight="bold">Đầu lạnh</text>
        <text x="180" y="144" textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace" fontWeight="bold">
          {matName} · Q = m·c·ΔT = {primaryValue} {primaryUnit}
        </text>
        <text x="180" y="164" textAnchor="middle" fill="#B8D8B2" fontSize="9.5" fontFamily="monospace">
          Phân tử đầu nóng dao động mạnh va chạm truyền động năng sang đầu lạnh
        </text>
      </svg>
    );
  }

  if (visualKind === "field") {
    if (slug === "magnetic-field" || slug === "electromagnetic-induction") {
      const magShift = slug === "electromagnetic-induction" ? Math.sin(t * 2.5) * 40 : 0;
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Từ trường và cảm ứng điện từ">
          <g transform={`translate(${magShift}, 0)`}>
            <rect x="84" y="75" width="76" height="40" rx="4" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
            <text x="122" y="100" textAnchor="middle" fill="#FFF8E7" fontSize="14" fontWeight="bold">N</text>
            <rect x="160" y="75" width="76" height="40" rx="4" fill="#3B74B8" stroke="#FFF8E7" strokeWidth="2" />
            <text x="198" y="100" textAnchor="middle" fill="#FFF8E7" fontSize="14" fontWeight="bold">S</text>
          </g>
          {slug === "electromagnetic-induction" ? (
            <g>
              {[0, 1, 2, 3, 4].map((i) => (
                <ellipse key={i} cx={245 + i * 14} cy="95" rx="8" ry="44" fill="none" stroke="#C99A43" strokeWidth="3.5" />
              ))}
              <text x="275" y="162" textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace">
                e_c = −N·ΔΦ/Δt
              </text>
            </g>
          ) : (
            [-54, -30, 30, 54].map((dy) => (
              <path key={dy} d={`M 105 95 C 90 ${95 + dy * 1.9}, 230 ${95 + dy * 1.9}, 215 95`} fill="none" stroke="#F6CD91" strokeWidth="2" strokeOpacity={0.35 + p * 0.6} />
            ))
          )}
        </svg>
      );
    }
    const qMicro = params.qMicro ?? 2;
    const rM = params.r ?? 0.5;
    const isPos = qMicro >= 0;
    const testDistPx = 46 + ((rM - 0.1) / 2.9) * 145;
    const eLen = Math.max(12, Math.min(48, 42 * (0.25 / Math.max(0.1, rM * rM)) * (Math.abs(qMicro) / 2)));
    const testX = 110 + testDistPx;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Điện trường tĩnh và cường độ E tại điểm thử">
        <defs>
          <marker id="efArr" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">
            <path d="M0,0 L9,3.5 L0,7 Z" fill="#F6CD91" />
          </marker>
        </defs>
        {/* Equipotential rings */}
        {[38, 72, 108].map((rr) => (
          <circle key={rr} cx="110" cy="95" r={rr} fill="none" stroke="#A9D9EE" strokeOpacity="0.22" strokeDasharray="3 3" />
        ))}
        {/* Radial electric field rays */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 110 + Math.cos(rad) * 24;
          const y1 = 95 + Math.sin(rad) * 24;
          const x2 = 110 + Math.cos(rad) * 76;
          const y2 = 95 + Math.sin(rad) * 76;
          return (
            <line
              key={deg}
              x1={isPos ? x1 : x2}
              y1={isPos ? y1 : y2}
              x2={isPos ? x2 : x1}
              y2={isPos ? y2 : y1}
              stroke="#C99A43"
              strokeOpacity="0.6"
              strokeWidth="1.8"
              markerEnd="url(#efArr)"
            />
          );
        })}
        {/* Source Charge q */}
        <circle cx="110" cy="95" r="20" fill={isPos ? "#8C3B47" : "#3B74B8"} stroke="#FFF8E7" strokeWidth="2.5" />
        <text x="110" y="101" textAnchor="middle" fill="#FFF8E7" fontSize="14" fontWeight="bold">
          {isPos ? `+${qMicro}` : qMicro}μC
        </text>
        {/* Test point q0 at exact distance r */}
        <circle cx={testX} cy="95" r="6.5" fill="#B8D8B2" stroke="#243447" strokeWidth="1.5" />
        <line
          x1={testX}
          y1="95"
          x2={isPos ? Math.min(348, testX + eLen) : Math.max(134, testX - eLen)}
          y2="95"
          stroke="#F6CD91"
          strokeWidth="3.5"
          markerEnd="url(#efArr)"
        />
        <text x={testX} y="80" textAnchor="middle" fill="#B8D8B2" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          q₀ (r={rM}m)
        </text>
        <text x="180" y="176" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace">
          E = k|q|/r² = {primaryValue} {primaryUnit} ({isPos ? "Hướng RA xa" : "Hướng VÀO tâm"})
        </text>
      </svg>
    );
  }

  if (visualKind === "circuit") {
    if (slug === "series-circuit") {
      const U = params.U ?? 12;
      const R1 = params.R1 ?? 4;
      const R2 = params.R2 ?? 8;
      const I = U / Math.max(1, R1 + R2);
      const speedI = Math.min(1.1, 0.15 + I * 0.18);
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Mạch điện mắc nối tiếp R1 nối tiếp R2">
          <rect x="52" y="42" width="256" height="106" rx="14" fill="none" stroke="#C99A43" strokeWidth="4" />
          {/* Two resistors in series on top wire */}
          <rect x="86" y="28" width="70" height="28" rx="6" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
          <text x="121" y="46" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">R₁={R1}Ω</text>
          <rect x="204" y="28" width="70" height="28" rx="6" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
          <text x="239" y="46" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">R₂={R2}Ω</text>
          {/* Voltage drops */}
          <text x="121" y="74" textAnchor="middle" fill="#B8D8B2" fontSize="9.5" fontFamily="monospace">U₁={(I * R1).toFixed(1)}V</text>
          <text x="239" y="74" textAnchor="middle" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">U₂={(I * R2).toFixed(1)}V</text>
          {/* Battery source on bottom wire */}
          <rect x="148" y="134" width="64" height="28" rx="6" fill="#243447" stroke="#F6CD91" strokeWidth="2" />
          <text x="180" y="152" textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace" fontWeight="bold">U={U}V</text>
          {/* Moving charges */}
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={62 + (((i / 5 + t * speedI) % 1) * 236)} cy="148" r="4" fill="#A9D9EE" />
          ))}
          <text x="180" y="114" textAnchor="middle" fill="#A9D9EE" fontSize="10.5" fontFamily="monospace">
            Dòng chung I = {I.toFixed(2)} A qua cả R₁ và R₂
          </text>
        </svg>
      );
    }

    if (slug === "parallel-circuit") {
      const U = params.U ?? 12;
      const R1 = params.R1 ?? 6;
      const R2 = params.R2 ?? 12;
      const I1 = U / Math.max(1, R1);
      const I2 = U / Math.max(1, R2);
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Mạch điện mắc song song hai nhánh R1 song song R2">
          {/* Outer loop + inner parallel branch */}
          <rect x="52" y="34" width="256" height="122" rx="14" fill="none" stroke="#C99A43" strokeWidth="3.8" />
          <line x1="112" y1="34" x2="112" y2="96" stroke="#C99A43" strokeWidth="3.5" />
          <line x1="112" y1="96" x2="278" y2="96" stroke="#C99A43" strokeWidth="3.5" />
          <line x1="278" y1="34" x2="278" y2="96" stroke="#C99A43" strokeWidth="3.5" />
          {/* Branch 1 Resistor */}
          <rect x="158" y="20" width="76" height="28" rx="6" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
          <text x="196" y="38" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">R₁={R1}Ω</text>
          {/* Branch 2 Resistor */}
          <rect x="158" y="82" width="76" height="28" rx="6" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
          <text x="196" y="100" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">R₂={R2}Ω</text>
          {/* Battery */}
          <rect x="152" y="142" width="88" height="26" rx="6" fill="#243447" stroke="#F6CD91" strokeWidth="2" />
          <text x="196" y="159" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace" fontWeight="bold">U={U}V</text>
          {/* Branch electrons moving proportionally to I1 and I2 */}
          {[0, 1, 2].map((i) => (
            <circle key={`b1-${i}`} cx={120 + (((i / 3 + t * Math.min(1.2, 0.14 + I1 * 0.18)) % 1) * 150)} cy="34" r="3.8" fill="#B8D8B2" />
          ))}
          {[0, 1, 2].map((i) => (
            <circle key={`b2-${i}`} cx={120 + (((i / 3 + t * Math.min(1.2, 0.14 + I2 * 0.18)) % 1) * 150)} cy="96" r="3.8" fill="#F3B8B8" />
          ))}
          <text x="196" y="66" textAnchor="middle" fill="#B8D8B2" fontSize="9.5" fontFamily="monospace">I₁={I1.toFixed(2)}A</text>
          <text x="196" y="126" textAnchor="middle" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">I₂={I2.toFixed(2)}A · I={(I1 + I2).toFixed(2)}A</text>
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Mạch điện tỏa nhiệt Joule-Lenz">
        <rect x="64" y="34" width="232" height="122" rx="16" fill="none" stroke="#C99A43" strokeWidth="4.5" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={78 + (((i / 6 + t * (0.2 + p * 0.6)) % 1) * 204)} cy="34" r="4.5" fill="#A9D9EE" />
        ))}
        <circle cx="180" cy="34" r={16 + p * 12} fill="#F6CD91" opacity={0.25 + p * 0.55} />
        <circle cx="180" cy="34" r="14" fill="#FFE599" stroke="#FFF8E7" strokeWidth="2" />
        <text x="180" y="102" textAnchor="middle" fill="#F6CD91" fontSize="11.5" fontFamily="monospace" fontWeight="bold">
          P = U²/R = {primaryValue} {primaryUnit}
        </text>
      </svg>
    );
  }

  if (visualKind === "pressure") {
    if (slug === "communicating-vessels") {
      const levelY = 148 - p * 82;
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Bình thông nhau cân bằng mực chất lỏng">
          <path d="M 85 32 L 85 156 Q 85 166 95 166 L 265 166 Q 275 166 275 156 L 275 32" fill="none" stroke="#FFF8E7" strokeWidth="4" />
          <path d="M 125 32 L 125 138 L 220 138 L 220 32" fill="none" stroke="#FFF8E7" strokeWidth="4" />
          <rect x="87" y={levelY} width="36" height={164 - levelY} fill="#5CA4C9" fillOpacity="0.72" />
          <rect x="222" y={levelY} width="51" height={164 - levelY} fill="#5CA4C9" fillOpacity="0.72" />
          <rect x="87" y="140" width="186" height="24" fill="#5CA4C9" fillOpacity="0.72" />
          <line x1="65" y1={levelY} x2="295" y2={levelY} stroke="#F6CD91" strokeWidth="1.8" strokeDasharray="5 3" />
          <text x="180" y={levelY - 8} textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace">
            Cùng mặt thoáng cân bằng h₁ = h₂
          </text>
        </svg>
      );
    }
    const sinkPx = p * 26;
    const areaW = Math.max(24, Math.min(82, (params.S ?? 0.1) * 90));
    const depthM = params.depth ?? 3;
    const waterJet = 14 + (depthM / 20) * 62;
    const waterLevelY = 148 - (depthM / 20) * 92;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Áp suất chất rắn p = F/S và áp suất thủy tĩnh p = ρgh">
        {/* Left Chamber: Solid Pressure on Elastic Pad */}
        <rect x="16" y="124" width="144" height="36" rx="8" fill="#8C674E" />
        <path d={`M 24 124 Q 88 ${124 + sinkPx} 152 124`} fill="#74513C" />
        <rect x={88 - areaW / 2} y={76 + sinkPx * 0.6} width={areaW} height="48" rx="5" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
        <line x1="88" y1="26" x2="88" y2={70 + sinkPx * 0.6} stroke="#F3B8B8" strokeWidth="3.8" />
        <polygon points={`88,${76 + sinkPx * 0.6} 82,${65 + sinkPx * 0.6} 94,${65 + sinkPx * 0.6}`} fill="#F3B8B8" />
        <text x="88" y="20" textAnchor="middle" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          Rắn: F={params.F ?? 200}N, S={params.S ?? 0.1}m²
        </text>
        {/* Right Chamber: Hydrostatic Pressure Tank p = ρgh */}
        <rect x="184" y="34" width="76" height="126" rx="6" fill="none" stroke="#FFF8E7" strokeWidth="2.5" />
        <rect x="186" y={waterLevelY} width="72" height={158 - waterLevelY} fill="#5CA4C9" fillOpacity="0.65" />
        {/* Water jet bursting from bottom hole proportionally to depth */}
        <path
          d={`M 260 144 Q ${260 + waterJet * 0.7} 144 ${260 + waterJet} 166`}
          fill="none"
          stroke="#A9D9EE"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <text x="270" y="20" textAnchor="middle" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          Lỏng: h={depthM}m → {(9.8 * depthM).toFixed(1)}kPa
        </text>
        <text x="180" y="180" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace">
          p_rắn = F/S · p_lỏng = ρ·g·h (càng sâu tia nước phun càng xa!)
        </text>
      </svg>
    );
  }

  if (visualKind === "energy-bar") {
    if (slug === "mechanical-power") {
      // Dedicated Lifting Crane + Analog Wattmeter Gauge for Power P = A / t
      const liftY = 148 - (((t * (0.15 + p * 0.65)) % 1) * 76);
      const needleRad = Math.PI - p * Math.PI;
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Cần trục nâng tải và đồng hồ đo công suất cơ học P = A / t">
          {/* Crane tower & boom on left */}
          <rect x="44" y="24" width="14" height="148" rx="3" fill="#74513C" stroke="#C99A43" strokeWidth="2" />
          <rect x="44" y="24" width="110" height="12" rx="3" fill="#C99A43" />
          <line x1="132" y1="36" x2="132" y2={liftY} stroke="#FFF8E7" strokeWidth="2.2" />
          <rect x="110" y={liftY} width="44" height="28" rx="5" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
          <text x="132" y={liftY + 18} textAnchor="middle" fill="#FFF8E7" fontSize="9.5" fontFamily="monospace" fontWeight="bold">A={params.A ?? 1200}J</text>
          {/* Analog Wattmeter Dial on right */}
          <path d="M 205 130 A 56 56 0 0 1 317 130" fill="none" stroke="#FFF8E7" strokeOpacity="0.25" strokeWidth="10" strokeLinecap="round" />
          <path d="M 205 130 A 56 56 0 0 1 317 130" fill="none" stroke="#F6CD91" strokeWidth="4" strokeDasharray={`${Math.round(p * 176)} 200`} />
          <line x1="261" y1="130" x2={261 + Math.cos(needleRad) * 44} y2={130 - Math.sin(needleRad) * 44} stroke="#F3B8B8" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="261" cy="130" r="6" fill="#C99A43" />
          <text x="261" y="156" textAnchor="middle" fill="#F6CD91" fontSize="12" fontFamily="monospace" fontWeight="bold">
            P = {primaryValue} W
          </text>
          <text x="261" y="172" textAnchor="middle" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace">
            Thời gian t = {params.t ?? 10} s
          </text>
        </svg>
      );
    }

    // energy-conservation: p = 0 at top (max potential), p = 1 at bottom (max kinetic)
    const cx = 48 + p * 256;
    const cy = 40 + p * 92;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label={primaryLabel}>
        <path d="M 40 40 Q 150 132 320 132" fill="none" stroke="#C99A43" strokeWidth="4" />
        <line x1={cx} y1={cy} x2={cx} y2="132" stroke="#F6CD91" strokeOpacity="0.45" strokeDasharray="3 3" />
        <circle cx={cx} cy={cy} r="11" fill="#F6CD91" stroke="#FFF8E7" strokeWidth="2" />
        <text x="14" y="160" fill="#B8D8B2" fontSize="9.5" fontFamily="monospace" fontWeight="bold">W_đ</text>
        <rect x="44" y="150" width="272" height="12" rx="6" fill="#FFF8E7" fillOpacity="0.16" />
        <rect x="44" y="150" width={Math.max(12, 272 * p)} height="12" rx="6" fill="#426B57" />
        <text x="14" y="176" fill="#F6CD91" fontSize="9.5" fontFamily="monospace" fontWeight="bold">W_t</text>
        <rect x="44" y="166" width="272" height="12" rx="6" fill="#FFF8E7" fillOpacity="0.16" />
        <rect x="44" y="166" width={Math.max(12, 272 * (1 - p))} height="12" rx="6" fill="#C99A43" />
      </svg>
    );
  }

  // motion-track enhanced per slug (mechanical-work, friction-force, kinematics)
  const cartX = 36 + p * 224;
  if (slug === "mechanical-work") {
    const deg = params.alpha ?? 0;
    const rad = (deg * Math.PI) / 180;
    const fLen = Math.max(24, Math.min(72, (params.F ?? 40) * 0.48));
    const anchorX = cartX + 48;
    const anchorY = 108;
    const tipX = anchorX + fLen * Math.cos(rad);
    const tipY = anchorY - fLen * Math.sin(rad);
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Công cơ học A = F·s·cos(α)">
        <defs>
          <marker id="workArr" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
            <path d="M0,0 L10,4 L0,8 Z" fill="#F6CD91" />
          </marker>
        </defs>
        <rect x="20" y="136" width="320" height="14" rx="4" fill="#74513C" />
        {/* Displacement brace */}
        <line x1="36" y1="164" x2={cartX + 27} y2="164" stroke="#A9D9EE" strokeWidth="2.5" />
        <text x={(36 + cartX + 27) / 2} y="179" textAnchor="middle" fill="#A9D9EE" fontSize="10.5" fontFamily="monospace">s = {params.s ?? 10} m</text>
        {/* Block */}
        <rect x={cartX} y="96" width="54" height="40" rx="6" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
        {/* Force vector at angle alpha & horizontal component */}
        <line x1={anchorX} y1={anchorY} x2={tipX} y2={anchorY} stroke="#B8D8B2" strokeWidth="2" strokeDasharray="4 3" />
        <line x1={anchorX} y1={anchorY} x2={tipX} y2={tipY} stroke="#F6CD91" strokeWidth="3.5" markerEnd="url(#workArr)" />
        <text x={Math.min(338, Math.max(36, tipX))} y={Math.max(22, tipY - 8)} textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
          F={params.F ?? 40}N (α={deg}°)
        </text>
        <text x="180" y="26" textAnchor="middle" fill="#F4E4C1" fontSize="11.5" fontFamily="monospace" fontWeight="bold">
          {primaryLabel}: {primaryValue} {primaryUnit}
        </text>
      </svg>
    );
  }

  if (slug === "friction-force") {
    const mu = params.mu ?? 0.3;
    const fPull = params.Fpull ?? 40;
    const pullLen = Math.min(75, fPull * 0.4);
    const fmsLen = Math.min(75, primaryValue * 0.4);
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Lực ma sát nghỉ và ma sát trượt">
        <defs>
          <marker id="pullArr" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
            <path d="M0,0 L10,4 L0,8 Z" fill="#B8D8B2" />
          </marker>
          <marker id="fricArr" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
            <path d="M0,0 L10,4 L0,8 Z" fill="#F3B8B8" />
          </marker>
        </defs>
        <rect x="20" y="134" width="320" height="16" rx="4" fill="#74513C" />
        {/* Surface roughness teeth proportional to mu */}
        {Array.from({ length: Math.round(mu * 24) }).map((_, i) => (
          <line key={i} x1={28 + i * 13} y1="134" x2={24 + i * 13} y2="128" stroke="#C99A43" strokeWidth="1.5" />
        ))}
        <rect x={cartX} y="92" width="56" height="40" rx="6" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
        <text x={cartX + 28} y="116" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">{params.m ?? 10}kg</text>
        {pullLen > 4 && (
          <line x1={cartX + 56} y1="112" x2={Math.min(346, cartX + 56 + pullLen)} y2="112" stroke="#B8D8B2" strokeWidth="3.5" markerEnd="url(#pullArr)" />
        )}
        {fmsLen > 4 && (
          <line x1={cartX} y1="128" x2={Math.max(14, cartX - fmsLen)} y2="128" stroke="#F3B8B8" strokeWidth="3.5" markerEnd="url(#fricArr)" />
        )}
        <text x="180" y="28" textAnchor="middle" fill="#F6CD91" fontSize="11.5" fontFamily="monospace" fontWeight="bold">
          {primaryLabel}: {primaryValue} {primaryUnit} (μ = {mu})
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label={primaryLabel}>
      <rect x="20" y="132" width="320" height="14" rx="4" fill="#74513C" />
      {/* Graduated track ticks */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={i} x1={36 + i * 48} y1="146" x2={36 + i * 48} y2="156" stroke="#F4E4C1" strokeOpacity="0.45" strokeWidth="1.5" />
      ))}
      {/* Strobe motion ghost trail */}
      {[0.25, 0.5, 0.75].map((frac) => (
        <circle
          key={frac}
          cx={36 + (slug === "uniformly-accelerated-motion" ? frac * frac : frac) * (cartX - 36) + 27}
          cy="112"
          r="4"
          fill="#A9D9EE"
          fillOpacity="0.45"
        />
      ))}
      <g transform={`translate(${cartX}, 90)`}>
        <rect x="0" y="8" width="54" height="24" rx="6" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
        <circle cx="13" cy="36" r="6" fill="#C99A43" />
        <circle cx="41" cy="36" r="6" fill="#C99A43" />
      </g>
      <text x="180" y="34" textAnchor="middle" fill="#F6CD91" fontSize="13" fontFamily="monospace" fontWeight="bold">
        {primaryLabel}: {primaryValue} {primaryUnit}
      </text>
    </svg>
  );
}

/* ============================================================================
 * Parametric Physics Simulation (Covers all remaining PHY07–PHY45 with live SVG)
 * ==========================================================================*/
export function ParametricPhysicsSim({
  slug,
  onTelemetry,
  onSaveRequest,
}: SimCallbacks & { slug: string }) {
  const [params, setParams] = useState<Record<string, number>>(() => evaluateParametricPhysics(slug).params);
  const [t, setT] = useState(2);
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(true);
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  useEffect(() => {
    setParams(evaluateParametricPhysics(slug).params);
    setT(2);
  }, [slug]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!document.hidden && running) {
        setT((prev) => (prev + ((now - last) / 1000) * speed) % 10);
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, speed]);

  const { spec, output } = evaluateParametricPhysics(slug, params, t);

  useEffect(() => {
    telemetryRef.current?.(params, { [output.primaryLabelVi]: output.primaryValue });
  }, [params, output.primaryLabelVi, output.primaryValue]);

  return (
    <div className="space-y-4">
      <ExperimentToolbar
        running={running}
        speed={speed}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={() => {
          setRunning(false);
          setParams(evaluateParametricPhysics(slug).params);
          setT(2);
        }}
        onStep={() => setT((prev) => Number((prev + 0.5).toFixed(2)))}
        onSpeedChange={setSpeed}
        onSave={
          onSaveRequest
            ? () =>
                onSaveRequest({
                  parameters: params,
                  results: { [output.primaryLabelVi]: output.primaryValue },
                  csv: `t,output\n${t.toFixed(2)},${output.primaryValue}`,
                })
            : undefined
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="text-xs font-mono text-[#74513C] mb-1">Biểu thức chuẩn SI</div>
            <MathFormula latex={spec.formulaLatex} displayMode />
          </div>
          <div className="rounded-xl bg-[#243447] text-[#FFF8E7] p-3">
            <ParametricPhysicsDiagram
              slug={slug}
              visualKind={spec.visualKind}
              progress={output.visualProgress}
              params={params}
              t={t}
              primaryLabel={output.primaryLabelVi}
              primaryValue={output.primaryValue}
              primaryUnit={output.primaryUnit}
            />
            <div className="mt-2 pt-2 border-t border-[#FFF8E7]/15 flex items-center justify-between px-2">
              <span className="text-xs text-[#F4E4C1]/85">{output.primaryLabelVi}</span>
              <span className="font-mono text-xl font-bold text-[#F6CD91]">
                {output.primaryValue} {output.primaryUnit}
              </span>
            </div>
          </div>
          <p className="text-sm text-[#282622] leading-relaxed">{output.explanationVi}</p>
        </div>

        <div className="lg:col-span-6 space-y-3">
          {spec.parameters.map((p) => (
            <ParameterSlider
              key={p.key}
              label={p.labelVi}
              symbol={p.symbol}
              value={params[p.key] ?? p.defaultValue}
              min={p.min}
              max={p.max}
              step={p.step}
              unit={p.unit}
              onChange={(v) => setParams((prev) => ({ ...prev, [p.key]: v }))}
            />
          ))}
          <div className="grid grid-cols-2 gap-2 font-mono text-sm">
            {output.metrics.map((m) => (
              <div key={m.labelVi} className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3">
                <div className="text-xs text-[#74513C]">{m.labelVi}</div>
                <div className="font-bold text-[#243447]">{m.value} {m.unit}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

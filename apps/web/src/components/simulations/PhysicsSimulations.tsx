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
        <svg viewBox="0 0 640 215" className="w-full h-auto block" role="img" aria-label="Mô phỏng Định luật I Newton">
          <defs>
            <marker id="n1ArrowGreen" markerWidth="12" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 12 5, 0 10" fill="#426B57" />
            </marker>
            <marker id="n1ArrowRed" markerWidth="12" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 12 5, 0 10" fill="#8C3B47" />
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
        <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Mô phỏng Định luật II Newton">
          <defs>
            <marker id="n2ArrowGreen" markerWidth="12" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 12 5, 0 10" fill="#426B57" />
            </marker>
            <marker id="n2ArrowRed" markerWidth="12" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
              <polygon points="0 0, 12 5, 0 10" fill="#8C3B47" />
            </marker>
          </defs>
          <rect x="0" y="96" width="640" height="14" fill="#74513C" />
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
              <line x1={appliedForceA > 0 ? 90 : 0} y1="26" x2={(appliedForceA > 0 ? 90 : 0) + appliedForceA * 1.4} y2="26" stroke="#426B57" strokeWidth="4" markerEnd="url(#n2ArrowGreen)" />
            )}
          </g>

          {compareMode && (
            <>
              <rect x="0" y="212" width="640" height="14" fill="#74513C" />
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
                  <line x1={appliedForceB > 0 ? 90 : 0} y1="26" x2={(appliedForceB > 0 ? 90 : 0) + appliedForceB * 1.4} y2="26" stroke="#8C3B47" strokeWidth="4" markerEnd="url(#n2ArrowRed)" />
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
          <p className="text-sm text-[#4A433B] mt-3 bg-[#F4E4C1]/45 rounded-xl p-3">
            <strong>Giải thích tự động:</strong> Xe A ({massA} kg) đạt gia tốc <strong>{res.acceleration} m/s²</strong>, còn Xe B ({massB} kg) đạt <strong>{res.accelerationB} m/s²</strong>. Với cùng hợp lực, xe nặng hơn có mức quán tính lớn hơn nên tăng tốc chậm hơn.
          </p>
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
        <svg viewBox="0 0 640 205" className="w-full h-auto block" role="img" aria-label="Mô phỏng Định luật III Newton">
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

      <div className="rounded-xl bg-[#F4E4C1]/55 border border-[#C99A43]/50 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-sm">
        <div>Gia tốc vật A: <strong className="text-[#426B57]">{res.accelerationA} m/s²</strong></div>
        <div>Gia tốc vật B: <strong className="text-[#243447]">{res.accelerationB} m/s²</strong></div>
        <div>Tổng động lượng hệ: <strong className="text-[#8C3B47]">{res.totalMomentum} kg·m/s</strong></div>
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
          <svg viewBox="0 0 360 250" className="w-full h-auto block" role="img" aria-label="Ống rơi tự do">
            <rect x="65" y="14" width="230" height="214" rx="14" fill="#FFF8E7" fillOpacity={airResistance ? "0.18" : "0.08"} stroke="#C99A43" strokeWidth="2.5" />
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => (
              <g key={frac} transform={`translate(18, ${26 + frac * 185})`}>
                <line x1="36" y1="0" x2="46" y2="0" stroke="#F4E4C1" strokeWidth="1.5" />
                <text x="0" y="4" fill="#F4E4C1" fontSize="10" fontFamily="monospace">
                  {(frac * height).toFixed(0)}m
                </text>
              </g>
            ))}
            <circle cx="135" cy={yA} r="13" fill={FALL_OBJECTS[objectA].color} stroke="#FFF8E7" strokeWidth="2" />
            <text x="98" y="242" fill="#FFF8E7" fontSize="11" fontWeight="bold">{FALL_OBJECTS[objectA].nameVi}</text>
            <circle cx="225" cy={yB} r="11" fill={FALL_OBJECTS[objectB].color} stroke="#C99A43" strokeWidth="2" />
            <text x="192" y="242" fill="#F6CD91" fontSize="11" fontWeight="bold">{FALL_OBJECTS[objectB].nameVi}</text>
            <line x1="65" y1="224" x2="295" y2="224" stroke="#C99A43" strokeWidth="4" />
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
          <svg viewBox="0 0 400 245" className="w-full h-auto block" role="img" aria-label="Con lắc đơn RK4">
            <rect x="100" y="18" width="200" height="10" rx="4" fill="#C99A43" />
            <line x1="200" y1="28" x2="200" y2="230" stroke="#FFF8E7" strokeOpacity="0.25" strokeDasharray="4 4" />
            <line x1="200" y1="28" x2={bx} y2={by} stroke="#FFF8E7" strokeWidth="2.5" />
            <circle cx={bx} cy={by} r={10 + mass * 1.5} fill="#C99A43" stroke="#FFF8E7" strokeWidth="2" />
            <text x="16" y="232" fill="#F6CD91" fontSize="12" fontFamily="monospace">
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
        <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label="Quỹ đạo ném xiên bóng rổ">
          <rect x="0" y="210" width="640" height="30" fill="#426B57" />
          <g transform={`translate(${toSvgX(20.4)}, ${toSvgY(0.2)})`}>
            <rect x="12" y="-34" width="6" height="38" fill="#74513C" />
            <ellipse cx="0" cy="-4" rx="14" ry="4" fill="none" stroke="#8C3B47" strokeWidth="3.5" />
            <text x="-22" y="-14" fontSize="11" fill="#8C3B47" fontWeight="bold">Rổ (20.4m)</text>
          </g>
          {poly && <polyline points={poly} fill="none" stroke="#C99A43" strokeWidth="3" strokeDasharray="5 3" />}
          <circle cx={toSvgX(st.x)} cy={toSvgY(st.y)} r="9" fill="#D97236" stroke="#243447" strokeWidth="2" />
          <line
            x1={toSvgX(st.x)}
            y1={toSvgY(st.y)}
            x2={toSvgX(st.x) + st.vx * 3}
            y2={toSvgY(st.y) - st.vy * 3}
            stroke="#243447"
            strokeWidth="2.5"
          />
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

            {/* Light bulb */}
            <g transform="translate(230, 38)">
              <circle cx="0" cy="0" r={22 + glow * 16} fill="#F6CD91" opacity={0.18 + glow * 0.5} />
              <circle cx="0" cy="0" r="18" fill={glow > 0.05 ? "#FFE599" : "#3A4B5C"} stroke="#FFF8E7" strokeWidth="2" />
              <text x="0" y="34" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontFamily="monospace">
                {res.power} W
              </text>
            </g>

            {/* Ammeter */}
            <g transform="translate(362, 82)">
              <circle cx="33" cy="24" r="24" fill="#FFF8E7" stroke="#C99A43" strokeWidth="3" />
              <text x="33" y="29" textAnchor="middle" fill="#243447" fontSize="12" fontFamily="monospace" fontWeight="bold">
                {res.current}A
              </text>
            </g>

            {/* Resistor topology matching Single / Series / Parallel */}
            {circuitMode === "single" && (
              <g transform="translate(172, 158)">
                <rect x="0" y="0" width="116" height="34" rx="8" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
                <text x="58" y="22" textAnchor="middle" fill="#FFF8E7" fontSize="12" fontFamily="monospace" fontWeight="bold">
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
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Mô hình lò xo đàn hồi">
        <rect x="100" y="10" width="160" height="12" rx="4" fill="#C99A43" />
        <path d={`M 180 22 ${pathD}`} fill="none" stroke="#FFF8E7" strokeWidth="3" strokeLinejoin="round" />
        <rect x="150" y={endY} width="60" height="36" rx="8" fill="#F6CD91" stroke="#C99A43" strokeWidth="2.5" />
        <text x="180" y={endY + 22} textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#243447">
          k={params.k ?? 50}
        </text>
        <line x1="230" y1={endY + 18} x2="230" y2={Math.max(28, endY - 24 * p)} stroke="#A9D9EE" strokeWidth="3.5" />
        <text x="238" y={endY + 8} fontSize="11" fill="#A9D9EE" fontFamily="monospace">F_đh</text>
      </svg>
    );
  }

  if (visualKind === "inclined-plane") {
    const deg = params.alpha ?? params.theta ?? 30;
    const theta = (deg * Math.PI) / 180;
    const baseLen = 210;
    const rampH = Math.min(125, Math.max(25, Math.tan(theta) * baseLen * 0.65));
    const slideFrac = primaryValue > 0 ? (t * 0.22) % 0.88 : 0.22;
    const bx = 65 + baseLen - 24 - slideFrac * (baseLen - 40);
    const by = 162 - rampH + slideFrac * rampH;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Mặt phẳng nghiêng">
        <polygon points={`65,162 ${65 + baseLen},162 ${65 + baseLen},${162 - rampH}`} fill="#74513C" stroke="#C99A43" strokeWidth="2.5" />
        <g transform={`translate(${bx}, ${by - 12}) rotate(${-deg})`}>
          <rect x="-18" y="-14" width="36" height="24" rx="4" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
        </g>
        <text x="285" y="154" fill="#F6CD91" fontSize="12" fontFamily="monospace">α={deg}°</text>
      </svg>
    );
  }

  if (visualKind === "lever") {
    const tiltDeg = (p - 0.5) * 28;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Đòn bẩy cân bằng momen">
        <polygon points="180,108 158,162 202,162" fill="#C99A43" stroke="#FFF8E7" strokeWidth="2" />
        <g transform={`translate(180, 108) rotate(${tiltDeg})`}>
          <rect x="-135" y="-6" width="270" height="12" rx="5" fill="#74513C" stroke="#F6CD91" strokeWidth="2" />
          <rect x="-120" y="-34" width="36" height="28" rx="4" fill="#426B57" stroke="#FFF8E7" strokeWidth="1.5" />
          <text x="-102" y="-16" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontFamily="monospace">F₁</text>
          <rect x="84" y="-34" width="36" height="28" rx="4" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="1.5" />
          <text x="102" y="-16" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontFamily="monospace">F₂</text>
        </g>
      </svg>
    );
  }

  if (visualKind === "pulley") {
    const strands = Math.max(1, Math.min(6, Math.round(params.strands ?? params.n ?? 2)));
    const loadY = 128 - ((t * 0.25) % 1) * 42;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Hệ thống ròng rọc">
        <rect x="70" y="14" width="220" height="10" rx="4" fill="#C99A43" />
        <circle cx="180" cy="48" r="18" fill="#74513C" stroke="#F6CD91" strokeWidth="3" />
        {Array.from({ length: strands }).map((_, i) => (
          <line key={i} x1={164 + (strands === 1 ? 16 : (i * 32) / (strands - 1))} y1="48" x2={164 + (strands === 1 ? 16 : (i * 32) / (strands - 1))} y2={loadY} stroke="#FFF8E7" strokeWidth="2" />
        ))}
        <rect x="150" y={loadY} width="60" height="36" rx="6" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
        <text x="180" y={loadY + 22} textAnchor="middle" fill="#243447" fontSize="11" fontFamily="monospace" fontWeight="bold">
          {strands} dây
        </text>
      </svg>
    );
  }

  if (visualKind === "buoyancy-tank") {
    // p = submergedFraction: 0.2 floats high near water line (y=72), 1.0 sinks to tank floor (y=124)
    const blockY = 48 + p * 76;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Bể thí nghiệm lực đẩy Archimedes">
        <rect x="75" y="28" width="210" height="145" rx="10" fill="none" stroke="#FFF8E7" strokeWidth="3" />
        <rect x="78" y="72" width="204" height="98" rx="6" fill="#5CA4C9" fillOpacity="0.6" />
        <rect x="150" y={blockY} width="60" height="44" rx="6" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
        <line x1="180" y1={blockY} x2="180" y2={Math.max(18, blockY - 26)} stroke="#B8D8B2" strokeWidth="3.5" />
        <text x="190" y={Math.max(24, blockY - 10)} fill="#B8D8B2" fontSize="11" fontFamily="monospace">F_A</text>
        <line x1="180" y1={blockY + 44} x2="180" y2={Math.min(182, blockY + 66)} stroke="#F3B8B8" strokeWidth="3.5" />
        <text x="190" y={Math.min(180, blockY + 60)} fill="#F3B8B8" fontSize="11" fontFamily="monospace">P</text>
      </svg>
    );
  }

  if (visualKind === "wave") {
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
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Sóng cơ và dao động điều hòa">
        <line x1="20" y1="95" x2="340" y2="95" stroke="#FFF8E7" strokeOpacity="0.3" strokeDasharray="4 4" />
        <polyline points={pts} fill="none" stroke="#A9D9EE" strokeWidth="3.5" />
        <circle cx="24" cy={95 - amp * Math.sin(-t * 3.5)} r="6" fill="#F6CD91" />
      </svg>
    );
  }

  if (visualKind === "optics") {
    if (slug === "light-reflection") {
      const iDeg = params.iDeg ?? params.theta ?? 35;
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
      const iDeg = params.iDeg ?? 40;
      const iRad = (iDeg * Math.PI) / 180;
      const sinR = Math.min(0.99, ((params.n1 ?? 1) * Math.sin(iRad)) / Math.max(0.5, params.n2 ?? 1.5));
      const rRad = Math.asin(sinR);
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Khúc xạ ánh sáng theo định luật Snell">
          <rect x="20" y="95" width="320" height="82" fill="#5CA4C9" fillOpacity="0.35" />
          <line x1="20" y1="95" x2="340" y2="95" stroke="#A9D9EE" strokeWidth="2" />
          <line x1="180" y1="16" x2="180" y2="176" stroke="#FFF8E7" strokeOpacity="0.4" strokeDasharray="4 4" />
          <line x1={180 - Math.sin(iRad) * 80} y1={95 - Math.cos(iRad) * 80} x2="180" y2="95" stroke="#F6CD91" strokeWidth="3.2" />
          <line x1="180" y1="95" x2={180 + Math.sin(rRad) * 80} y2={95 + Math.cos(rRad) * 80} stroke="#F3B8B8" strokeWidth="3.2" />
          <text x="30" y="32" fill="#F4E4C1" fontSize="10.5" fontFamily="monospace">Môi trường 1 (n₁={params.n1 ?? 1})</text>
          <text x="30" y="168" fill="#A9D9EE" fontSize="10.5" fontFamily="monospace">Môi trường 2 (n₂={params.n2 ?? 1.5})</text>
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
      return (
        <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Thấu kính phân kỳ">
          <line x1="20" y1="95" x2="340" y2="95" stroke="#FFF8E7" strokeOpacity="0.3" strokeDasharray="5 4" />
          <path d="M 166 25 Q 182 95 166 165 L 194 165 Q 178 95 194 25 Z" fill="#A9D9EE" fillOpacity="0.35" stroke="#A9D9EE" strokeWidth="2.5" />
          <line x1="30" y1="54" x2="180" y2="54" stroke="#F6CD91" strokeWidth="3" />
          <line x1="180" y1="54" x2="330" y2={24 - p * 12} stroke="#F3B8B8" strokeWidth="3" />
          <line x1="110" y1="95" x2="180" y2="54" stroke="#F3B8B8" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="30" y1="136" x2="180" y2="136" stroke="#F6CD91" strokeWidth="3" />
          <line x1="180" y1="136" x2="330" y2={166 + p * 12} stroke="#F3B8B8" strokeWidth="3" />
          <circle cx="110" cy="95" r="4.5" fill="#C99A43" />
          <text x="102" y="114" fill="#F6CD91" fontSize="11" fontFamily="monospace">F&apos;</text>
        </svg>
      );
    }
    const bendY = 55 + p * 85;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Thấu kính hội tụ">
        <line x1="20" y1="95" x2="340" y2="95" stroke="#FFF8E7" strokeOpacity="0.3" strokeDasharray="5 4" />
        <ellipse cx="180" cy="95" rx="14" ry="72" fill="#A9D9EE" fillOpacity="0.35" stroke="#A9D9EE" strokeWidth="2.5" />
        <line x1="30" y1="52" x2="180" y2="52" stroke="#F6CD91" strokeWidth="3.2" />
        <line x1="180" y1="52" x2="330" y2={bendY} stroke="#F3B8B8" strokeWidth="3.2" />
        <line x1="30" y1="138" x2="180" y2="138" stroke="#F6CD91" strokeWidth="2.5" strokeOpacity="0.7" />
        <line x1="180" y1="138" x2="330" y2={190 - bendY} stroke="#F3B8B8" strokeWidth="2.5" strokeOpacity="0.7" />
        <circle cx="255" cy="95" r="4.5" fill="#C99A43" />
        <text x="248" y="114" fill="#F6CD91" fontSize="11" fontFamily="monospace">F&apos;</text>
      </svg>
    );
  }

  if (visualKind === "gas-piston") {
    const pistonX = 95 + p * 175;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Xi-lanh khí lý tưởng">
        <rect x="40" y="34" width="280" height="122" rx="8" fill="#182330" stroke="#C99A43" strokeWidth="3" />
        {Array.from({ length: 14 }).map((_, i) => {
          const px = 54 + (((i * 37 + t * 55 * (1 + (params.T ?? 300) / 300)) % Math.max(30, pistonX - 56)));
          const py = 48 + ((i * 53 + t * 40) % 92);
          return <circle key={i} cx={px} cy={py} r="4.5" fill="#A9D9EE" />;
        })}
        <rect x={pistonX} y="36" width="18" height="118" fill="#C99A43" stroke="#FFF8E7" strokeWidth="2" />
        <rect x={pistonX + 18} y="88" width={Math.max(10, 326 - pistonX)} height="14" fill="#74513C" />
      </svg>
    );
  }

  if (visualKind === "photoelectric") {
    const ejected = p > 0.05;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Hiệu ứng quang điện ngoài">
        <rect x="45" y="32" width="270" height="126" rx="18" fill="#182330" stroke="#C99A43" strokeWidth="2.5" />
        <rect x="70" y="54" width="14" height="82" rx="3" fill="#B8C4CC" />
        <rect x="276" y="54" width="14" height="82" rx="3" fill="#C99A43" />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={135 + i * 20} y1="22" x2={84} y2={72 + i * 22} stroke="#C9B6E4" strokeWidth="2.5" strokeDasharray="5 3" />
        ))}
        {ejected ? (
          [0, 1, 2, 3].map((i) => {
            const ex = 90 + (((t * 95 * (0.4 + p) + i * 48) % 180));
            return <circle key={i} cx={ex} cy={68 + i * 18} r="4.5" fill="#F6CD91" />;
          })
        ) : (
          <text x="180" y="100" textAnchor="middle" fill="#F3B8B8" fontSize="12" fontWeight="bold">
            hf &lt; A: Chưa bật quang electron!
          </text>
        )}
      </svg>
    );
  }

  if (visualKind === "collision") {
    const phase = (t * 0.45) % 2;
    const x1 = phase < 1 ? 55 + phase * 105 : 160 - (phase - 1) * (50 + p * 70);
    const x2 = phase < 1 ? 295 - phase * 105 : 190 + (phase - 1) * (50 + p * 85);
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Mô phỏng va chạm động lượng">
        <line x1="24" y1="128" x2="336" y2="128" stroke="#C99A43" strokeWidth="4" />
        <circle cx={x1} cy="106" r="20" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
        <text x={x1} y="110" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontWeight="bold">m₁</text>
        <circle cx={x2} cy="106" r="20" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
        <text x={x2} y="110" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontWeight="bold">m₂</text>
      </svg>
    );
  }

  if (visualKind === "orbit") {
    const ang = t * (0.9 + p * 1.4);
    const r = 56;
    const px = 180 + r * Math.cos(ang);
    const py = 95 + r * Math.sin(ang);
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Chuyển động tròn và hấp dẫn">
        <circle cx="180" cy="95" r={r} fill="none" stroke="#FFF8E7" strokeOpacity="0.25" strokeDasharray="4 4" />
        <circle cx="180" cy="95" r="16" fill="#F6CD91" stroke="#C99A43" strokeWidth="2.5" />
        <line x1={px} y1={py} x2={180 + (px - 180) * 0.45} y2={95 + (py - 95) * 0.45} stroke="#F3B8B8" strokeWidth="3" />
        <circle cx={px} cy={py} r="9" fill="#A9D9EE" stroke="#FFF8E7" strokeWidth="2" />
      </svg>
    );
  }

  if (visualKind === "thermal") {
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Dẫn nhiệt và chuyển thể">
        <defs>
          <linearGradient id="heatGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D94E4E" />
            <stop offset={`${Math.max(15, p * 100)}%`} stopColor="#F6CD91" />
            <stop offset="100%" stopColor="#5CA4C9" />
          </linearGradient>
        </defs>
        <rect x="44" y="72" width="272" height="44" rx="10" fill="url(#heatGrad)" stroke="#FFF8E7" strokeWidth="2.5" />
        <text x="58" y="99" fill="#243447" fontSize="12" fontWeight="bold">Nguồn nóng</text>
        <text x="234" y="99" fill="#243447" fontSize="12" fontWeight="bold">Nguồn lạnh</text>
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
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Điện trường tĩnh">
        <circle cx="115" cy="95" r="18" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
        <text x="115" y="100" textAnchor="middle" fill="#FFF8E7" fontSize="14" fontWeight="bold">+</text>
        <circle cx="245" cy="95" r="18" fill="#5CA4C9" stroke="#FFF8E7" strokeWidth="2" />
        <text x="245" y="100" textAnchor="middle" fill="#FFF8E7" fontSize="16" fontWeight="bold">−</text>
        {[-40, -18, 0, 18, 40].map((dy) => (
          <path key={dy} d={`M 133 95 Q 180 ${95 + dy * 1.4} 227 95`} fill="none" stroke="#F6CD91" strokeWidth="2" strokeOpacity={0.35 + p * 0.6} />
        ))}
      </svg>
    );
  }

  if (visualKind === "circuit") {
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Mạch điện">
        <rect x="64" y="34" width="232" height="122" rx="16" fill="none" stroke="#C99A43" strokeWidth="4.5" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={78 + (((i / 6 + t * (0.2 + p * 0.6)) % 1) * 204)} cy="34" r="4.5" fill="#A9D9EE" />
        ))}
        <circle cx="180" cy="34" r={16 + p * 10} fill="#F6CD91" opacity={0.25 + p * 0.55} />
        <circle cx="180" cy="34" r="14" fill="#FFE599" stroke="#FFF8E7" strokeWidth="2" />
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
    const sinkPx = p * 28;
    const areaW = Math.max(36, Math.min(140, (params.S ?? 0.5) * 90));
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label="Áp suất p = F / S">
        <rect x="40" y="128" width="280" height="44" rx="8" fill="#8C674E" />
        <rect x={180 - areaW / 2} y={76 + sinkPx} width={areaW} height="54" rx="6" fill="#F6CD91" stroke="#243447" strokeWidth="2.5" />
        <line x1="180" y1="22" x2="180" y2={70 + sinkPx} stroke="#F3B8B8" strokeWidth="4.5" />
        <polygon points={`180,${76 + sinkPx} 173,${65 + sinkPx} 187,${65 + sinkPx}`} fill="#F3B8B8" />
        <text x="195" y="42" fill="#F3B8B8" fontSize="12" fontFamily="monospace" fontWeight="bold">F = {params.F ?? 100} N</text>
        <text x="180" y="160" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontFamily="monospace">
          Tiết diện tiếp xúc S → Áp suất p = F / S
        </text>
      </svg>
    );
  }

  if (visualKind === "energy-bar") {
    // p = 0 at top (max potential), p = 1 at bottom (max kinetic)
    const cx = 48 + p * 256;
    const cy = 40 + p * 92;
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label={primaryLabel}>
        <path d="M 40 40 Q 150 132 320 132" fill="none" stroke="#C99A43" strokeWidth="4" />
        <circle cx={cx} cy={cy} r="12" fill="#F6CD91" stroke="#FFF8E7" strokeWidth="2" />
        <rect x="44" y="152" width="272" height="12" rx="6" fill="#FFF8E7" fillOpacity="0.16" />
        <rect x="44" y="152" width={Math.max(12, 272 * p)} height="12" rx="6" fill="#426B57" />
        <rect x="44" y="168" width="272" height="12" rx="6" fill="#FFF8E7" fillOpacity="0.16" />
        <rect x="44" y="168" width={Math.max(12, 272 * (1 - p))} height="12" rx="6" fill="#C99A43" />
      </svg>
    );
  }

  // motion-track default
  const cartX = 36 + p * 238;
  return (
    <svg viewBox="0 0 360 190" className="w-full h-auto block" role="img" aria-label={primaryLabel}>
      <rect x="20" y="132" width="320" height="14" rx="4" fill="#74513C" />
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

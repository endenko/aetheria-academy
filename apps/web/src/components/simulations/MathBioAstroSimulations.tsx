"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  analyzeQuadratic,
  computePythagoras,
  computeSolid3D,
  numericalDerivative,
  riemannIntegral,
  sampleFunctionGraph,
  type Solid3DType,
} from "@aetheria/mathematics-engine";
import { computeMendelianPunnett, getBiologyModel } from "@aetheria/biology-engine";
import {
  classifyOrbitType,
  computeMoonPhase,
  createInitialOrbit,
  SOLAR_SYSTEM_PLANETS,
  stepOrbitRK4,
} from "@aetheria/astronomy-engine";
import { AcademyButton, AcademyCard, MathFormula, ParameterSlider } from "@aetheria/ui";
import type { SimCallbacks } from "./PhysicsSimulations";
import { Download } from "lucide-react";

/* ============================================================================
 * MAT09 — Quadratic Function & Live Graph Playground (Safe mathjs, handles a=0)
 * ==========================================================================*/
export function QuadraticGraphSim({
  onTelemetry,
  initialCustomExpr,
}: SimCallbacks & { initialCustomExpr?: string }) {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-5);
  const [c, setC] = useState(6);
  const [customMode, setCustomMode] = useState(Boolean(initialCustomExpr));
  const [customExpr, setCustomExpr] = useState(initialCustomExpr ?? "sin(x) + 0.25*x");
  const [compareEnabled, setCompareEnabled] = useState(false);
  const [compareExpr, setCompareExpr] = useState("0.5*x + 1");
  const [tangentX, setTangentX] = useState(1);
  const [intEnd, setIntEnd] = useState(3);
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  useEffect(() => {
    if (initialCustomExpr) {
      setCustomMode(true);
      setCustomExpr(initialCustomExpr);
    }
  }, [initialCustomExpr]);

  const analysis = useMemo(() => analyzeQuadratic(a, b, c), [a, b, c]);
  const activeExpr = customMode ? customExpr : `${a} * x^2 + (${b}) * x + (${c})`;
  const pts = useMemo(() => sampleFunctionGraph(activeExpr, -8, 8, 160), [activeExpr]);
  const gPts = useMemo(
    () => (compareEnabled ? sampleFunctionGraph(compareExpr, -8, 8, 160) : []),
    [compareEnabled, compareExpr]
  );
  const slope = useMemo(() => numericalDerivative(activeExpr, tangentX), [activeExpr, tangentX]);
  const tangentPoint = useMemo(() => {
    const match = sampleFunctionGraph(activeExpr, tangentX, tangentX, 1);
    return match[0]?.y ?? null;
  }, [activeExpr, tangentX]);
  const area = useMemo(() => riemannIntegral(activeExpr, 0, intEnd, 40), [activeExpr, intEnd]);

  const intersections = useMemo(() => {
    if (!compareEnabled || gPts.length === 0) return [] as Array<{ x: number; y: number }>;
    const found: Array<{ x: number; y: number }> = [];
    for (let i = 1; i < Math.min(pts.length, gPts.length); i++) {
      const y1a = pts[i - 1]?.y;
      const y1b = pts[i]?.y;
      const y2a = gPts[i - 1]?.y;
      const y2b = gPts[i]?.y;
      if (y1a != null && y1b != null && y2a != null && y2b != null) {
        const d1 = y1a - y2a;
        const d2 = y1b - y2b;
        if (d1 === 0 || (d1 * d2 < 0 && Math.abs(d1 - d2) < 8)) {
          const frac = Math.abs(d1 - d2) > 1e-6 ? Math.abs(d1) / Math.abs(d1 - d2) : 0.5;
          const ix = pts[i - 1].x + frac * (pts[i].x - pts[i - 1].x);
          const iy = y1a + frac * (y1b - y1a);
          if (Math.abs(iy) <= 8.5) found.push({ x: Number(ix.toFixed(2)), y: Number(iy.toFixed(2)) });
        }
      }
    }
    return found.slice(0, 4);
  }, [compareEnabled, pts, gPts]);

  useEffect(() => {
    telemetryRef.current?.({ a, b, c }, { discriminant: analysis.discriminant ?? 0, rootsCount: analysis.roots.length });
  }, [a, b, c, analysis.discriminant, analysis.roots.length]);

  const toX = (x: number) => 240 + x * 28;
  const toY = (y: number) => 150 - y * 20;

  const polyline = pts
    .filter((p) => p.y !== null && Math.abs(p.y) <= 9)
    .map((p) => `${toX(p.x).toFixed(1)},${toY(p.y!).toFixed(1)}`)
    .join(" ");

  const gPolyline = gPts
    .filter((p) => p.y !== null && Math.abs(p.y) <= 9)
    .map((p) => `${toX(p.x).toFixed(1)},${toY(p.y!).toFixed(1)}`)
    .join(" ");

  const integralPolygon = useMemo(() => {
    if (!customMode) return "";
    const lo = Math.min(0, intEnd);
    const hi = Math.max(0, intEnd);
    const slice = pts.filter((p) => p.x >= lo && p.x <= hi && p.y !== null);
    if (slice.length < 2) return "";
    const topPts = slice.map((p) => `${toX(p.x).toFixed(1)},${toY(Math.max(-7, Math.min(7, p.y!))).toFixed(1)}`);
    return `${toX(slice[0].x).toFixed(1)},${toY(0).toFixed(1)} ${topPts.join(" ")} ${toX(slice[slice.length - 1].x).toFixed(1)},${toY(0).toFixed(1)}`;
  }, [customMode, intEnd, pts]);

  const exportGraphCsv = () => {
    const rows = ["\uFEFFx,f(x),g(x)"];
    pts.forEach((p, idx) => {
      const gx = gPts[idx]?.y;
      rows.push(`${p.x},${p.y ?? ""},${compareEnabled && gx != null ? gx : ""}`);
    });
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "aetheria-do-thi-ham-so.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setCustomMode(false)}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${!customMode ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"}`}
          >
            Parabol y = ax² + bx + c
          </button>
          <button
            type="button"
            onClick={() => setCustomMode(true)}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${customMode ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"}`}
          >
            Biểu thức tự do f(x)
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setCompareEnabled((v) => !v)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
              compareEnabled ? "bg-[#426B57] text-[#FFF8E7] border-[#2E5240]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/50"
            }`}
          >
            {compareEnabled ? "✓ Đang vẽ thêm g(x)" : "+ Vẽ thêm hàm g(x)"}
          </button>
          <button
            type="button"
            onClick={exportGraphCsv}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#C99A43] bg-[#FFFDF7] text-[#243447] cursor-pointer hover:bg-[#F4E4C1]"
          >
            <Download className="w-3.5 h-3.5" /> Tải bảng điểm (.CSV)
          </button>
          <button
            type="button"
            onClick={() => { setA(0); setB(2); setC(-2); setCustomMode(false); }}
            className="text-xs underline font-semibold text-[#8C3B47] cursor-pointer"
          >
            Thử trường hợp đặc biệt a = 0
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
          <svg viewBox="0 0 480 300" className="w-full h-auto block" role="img" aria-label="Đồ thị hàm số trên hệ trục Oxy">
            {Array.from({ length: 17 }).map((_, i) => {
              const gx = i - 8;
              return <line key={`vx-${gx}`} x1={toX(gx)} y1="10" x2={toX(gx)} y2="290" stroke="#E8D8B5" strokeWidth="1" />;
            })}
            {Array.from({ length: 15 }).map((_, i) => {
              const gy = i - 7;
              return <line key={`hy-${gy}`} x1="16" y1={toY(gy)} x2="464" y2={toY(gy)} stroke="#E8D8B5" strokeWidth="1" />;
            })}
            <line x1="16" y1={toY(0)} x2="464" y2={toY(0)} stroke="#243447" strokeWidth="2" />
            <line x1={toX(0)} y1="10" x2={toX(0)} y2="290" stroke="#243447" strokeWidth="2" />
            {integralPolygon && (
              <polygon points={integralPolygon} fill="#426B57" fillOpacity="0.22" />
            )}
            {!customMode && analysis.axisOfSymmetry !== null && (
              <line
                x1={toX(analysis.axisOfSymmetry)}
                y1="10"
                x2={toX(analysis.axisOfSymmetry)}
                y2="290"
                stroke="#C99A43"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            )}
            {polyline && <polyline points={polyline} fill="none" stroke="#8C3B47" strokeWidth="3.2" />}
            {compareEnabled && gPolyline && (
              <polyline points={gPolyline} fill="none" stroke="#426B57" strokeWidth="2.8" strokeDasharray="6 4" />
            )}
            {customMode && tangentPoint !== null && slope !== null && Math.abs(tangentPoint) <= 8 && (
              <g data-testid="graph-tangent-overlay">
                <line
                  x1={toX(tangentX - 2.2)}
                  y1={toY(tangentPoint - slope * 2.2)}
                  x2={toX(tangentX + 2.2)}
                  y2={toY(tangentPoint + slope * 2.2)}
                  stroke="#C99A43"
                  strokeWidth="2.5"
                />
                <circle cx={toX(tangentX)} cy={toY(tangentPoint)} r="5.5" fill="#C99A43" stroke="#243447" strokeWidth="2" />
              </g>
            )}
            {intersections.map((pt, idx) => (
              <g key={`ix-${idx}`}>
                <circle cx={toX(pt.x)} cy={toY(pt.y)} r="5" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
                <text x={toX(pt.x) + 7} y={toY(pt.y) - 6} fontSize="10" fill="#243447" fontWeight="bold">
                  ({pt.x}, {pt.y})
                </text>
              </g>
            ))}
            {!customMode && analysis.vertex && Math.abs(analysis.vertex.y) < 8 && (
              <g>
                <circle cx={toX(analysis.vertex.x)} cy={toY(analysis.vertex.y)} r="6" fill="#C99A43" stroke="#243447" strokeWidth="2" />
                <text x={toX(analysis.vertex.x) + 8} y={toY(analysis.vertex.y) - 6} fontSize="11" fill="#243447" fontWeight="bold">
                  I({analysis.vertex.x.toFixed(1)}, {analysis.vertex.y.toFixed(1)})
                </text>
              </g>
            )}
            {!customMode &&
              analysis.roots.map((r, idx) => (
                <g key={idx}>
                  <circle cx={toX(r)} cy={toY(0)} r="5.5" fill="#426B57" stroke="#FFF8E7" strokeWidth="1.5" />
                  <text x={toX(r) - 10} y={toY(0) + 16} fontSize="11" fill="#426B57" fontWeight="bold">
                    x={r}
                  </text>
                </g>
              ))}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          {customMode ? (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "Sóng sin", expr: "sin(x) + 0.25*x" },
                  { label: "Bậc ba", expr: "x^3 - 3*x" },
                  { label: "Sóng tắt dần", expr: "3*exp(-0.2*abs(x))*cos(2*x)" },
                  { label: "Hàm cos kép", expr: "2*cos(1.5*x)" },
                ].map((pr) => (
                  <button
                    key={pr.expr}
                    type="button"
                    onClick={() => setCustomExpr(pr.expr)}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono border border-[#C99A43]/60 bg-[#FFF8E7] hover:bg-[#F4E4C1] text-[#243447] cursor-pointer"
                  >
                    {pr.label}
                  </button>
                ))}
              </div>
              <label className="block text-sm font-semibold text-[#243447]">
                Nhập biểu thức an toàn f(x) (không dùng eval):
                <input
                  value={customExpr}
                  onChange={(e) => setCustomExpr(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#C99A43] bg-[#FFF8E7] px-3 py-2 font-mono text-sm"
                />
              </label>
              <ParameterSlider label="Điểm tiếp tuyến đạo hàm x₀" symbol="x₀" value={tangentX} min={-5} max={5} step={0.5} onChange={setTangentX} />
              <ParameterSlider label="Cận trên tích phân [0, b]" symbol="b" value={intEnd} min={-5} max={6} step={0.5} onChange={setIntEnd} />
              <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/45 p-3 font-mono text-sm space-y-1">
                <div>Đạo hàm tại x₀: f&apos;({tangentX}) = <strong>{slope ?? "—"}</strong></div>
                <div>Tích phân ∫₀^{intEnd} f(x)dx ≈ <strong>{area ?? "—"}</strong></div>
              </div>
            </div>
          ) : (
            <>
              <ParameterSlider label="Hệ số a" symbol="a" value={a} min={-4} max={4} step={0.25} onChange={setA} />
              <ParameterSlider label="Hệ số b" symbol="b" value={b} min={-8} max={8} step={0.5} onChange={setB} />
              <ParameterSlider label="Hệ số c" symbol="c" value={c} min={-8} max={8} step={0.5} onChange={setC} />
              <div className="rounded-xl bg-[#F4E4C1]/55 border border-[#C99A43]/50 p-3.5 text-xs sm:text-sm space-y-1.5">
                <div className="font-mono font-bold text-[#243447]">
                  y = {a}x² {b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`}x {c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`}
                </div>
                <div><strong>Chiều đồ thị:</strong> {analysis.directionVi}</div>
                <div><strong>Nghiệm thực:</strong> {analysis.roots.length ? analysis.roots.join(" và ") : "Vô nghiệm thực"} {analysis.discriminant !== null && `(Δ = ${analysis.discriminant})`}</div>
                <div><strong>Tập giá trị:</strong> {analysis.rangeVi}</div>
                <div><strong>Đơn điệu:</strong> {analysis.monotonicityVi}</div>
              </div>
            </>
          )}

          {compareEnabled && (
            <div className="rounded-xl bg-[#426B57]/10 border border-[#426B57]/45 p-3 space-y-1.5">
              <label className="block text-xs font-semibold text-[#2E5240]">
                Hàm đối chiếu g(x) (Nét đứt xanh lá):
                <input
                  value={compareExpr}
                  onChange={(e) => setCompareExpr(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#426B57]/60 bg-[#FFFDF7] px-2.5 py-1.5 font-mono text-xs"
                />
              </label>
              <div className="text-xs font-mono text-[#243447]">
                Giao điểm f(x) = g(x):{" "}
                <strong>
                  {intersections.length > 0
                    ? intersections.map((p) => `(${p.x}; ${p.y})`).join(", ")
                    : "Chưa phát hiện trên [-8, 8]"}
                </strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * MAT10 — Interactive Pythagorean Theorem (Draggable Vertices + Animated Proof Rearrangement)
 * ==========================================================================*/
export function PythagorasSim({ onTelemetry }: SimCallbacks) {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [viewMode, setViewMode] = useState<"squares" | "proof">("squares");
  const [proofProgress, setProofProgress] = useState(0); // 0..100
  const [animatingProof, setAnimatingProof] = useState(false);
  const [draggingVertex, setDraggingVertex] = useState<"A" | "B" | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  const res = computePythagoras(a, b);

  useEffect(() => {
    telemetryRef.current?.({ a, b }, { hypotenuse: res.c, areaA: res.areaA, areaB: res.areaB, areaC: res.areaC });
  }, [a, b, res.c, res.areaA, res.areaB, res.areaC]);

  useEffect(() => {
    if (!animatingProof) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setProofProgress((p) => {
        const next = p + dt * 32;
        if (next >= 100) {
          setAnimatingProof(false);
          return 100;
        }
        return next;
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [animatingProof]);

  const scale = 20;
  const ox = 150;
  const oy = 200;
  const ax = ox;
  const ay = oy - a * scale;
  const bx = ox + b * scale;
  const by = oy;

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingVertex || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * 420;
    const svgY = ((e.clientY - rect.top) / rect.height) * 310;
    if (draggingVertex === "A") {
      const nextA = Math.max(1, Math.min(8, Math.round(((oy - svgY) / scale) * 2) / 2));
      setA(nextA);
    } else {
      const nextB = Math.max(1, Math.min(8, Math.round(((svgX - ox) / scale) * 2) / 2));
      setB(nextB);
    }
  };

  // Dissection proof geometry inside a (a+b) x (a+b) square
  const u = 220 / (a + b);
  const A = a * u;
  const B = b * u;
  const x0 = 100;
  const y0 = 35;
  const f = proofProgress / 100;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setViewMode("squares")}
          className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
            viewMode === "squares" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
          }`}
        >
          Kéo đỉnh tam giác vuông & 3 hình vuông
        </button>
        <button
          type="button"
          onClick={() => setViewMode("proof")}
          className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
            viewMode === "proof" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
          }`}
        >
          Hoạt ảnh chứng minh ghép hình a² + b² = c²
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-4">
          {viewMode === "squares" ? (
            <svg
              ref={svgRef}
              viewBox="0 0 420 310"
              className="w-full h-auto block select-none touch-none"
              role="img"
              aria-label="Định lý Pythagoras kéo thả đỉnh trực tiếp"
              onPointerMove={handleSvgPointerMove}
              onPointerUp={() => setDraggingVertex(null)}
              onPointerLeave={() => setDraggingVertex(null)}
            >
              <rect x={ox - a * scale} y={ay} width={a * scale} height={a * scale} fill="#A9D9EE" fillOpacity="0.65" stroke="#243447" strokeWidth="2" />
              <text x={ox - (a * scale) / 2} y={ay + (a * scale) / 2} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#243447">
                a² = {res.areaA}
              </text>

              <rect x={ox} y={oy} width={b * scale} height={b * scale} fill="#B8D8B2" fillOpacity="0.7" stroke="#243447" strokeWidth="2" />
              <text x={ox + (b * scale) / 2} y={oy + (b * scale) / 2} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#243447">
                b² = {res.areaB}
              </text>

              <polygon
                points={`${ax},${ay} ${bx},${by} ${bx + (oy - ay)},${by - (bx - ox)} ${ax + (oy - ay)},${ay - (bx - ox)}`}
                fill="#F6CD91"
                fillOpacity="0.7"
                stroke="#8C3B47"
                strokeWidth="2.5"
              />
              <text
                x={(ax + bx) / 2 + (oy - ay) / 2}
                y={(ay + by) / 2 - (bx - ox) / 2}
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="#8C3B47"
              >
                c² = {res.areaC}
              </text>

              <polygon points={`${ox},${oy} ${ax},${ay} ${bx},${by}`} fill="#243447" fillOpacity="0.14" stroke="#243447" strokeWidth="3" />
              <rect x={ox} y={oy - 12} width="12" height="12" fill="none" stroke="#8C3B47" strokeWidth="2" />

              {/* Draggable brass vertex handles */}
              <circle
                cx={ax}
                cy={ay}
                r="9"
                fill="#C99A43"
                stroke="#243447"
                strokeWidth="2.5"
                className="cursor-ns-resize"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDraggingVertex("A");
                }}
              />
              <text x={ax + 12} y={ay + 4} fontSize="11" fontWeight="bold" fill="#243447">Kéo A (a={a})</text>

              <circle
                cx={bx}
                cy={by}
                r="9"
                fill="#C99A43"
                stroke="#243447"
                strokeWidth="2.5"
                className="cursor-ew-resize"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDraggingVertex("B");
                }}
              />
              <text x={bx - 10} y={by - 12} fontSize="11" fontWeight="bold" fill="#243447">Kéo B (b={b})</text>
            </svg>
          ) : (
            <svg viewBox="0 0 420 295" className="w-full h-auto block" role="img" aria-label="Hoạt ảnh chứng minh Pythagoras bằng ghép 4 tam giác">
              {/* Outer (a+b)^2 frame */}
              <rect x={x0} y={y0} width={A + B} height={A + B} fill="#F6CD91" fillOpacity={0.2 + f * 0.55} stroke="#243447" strokeWidth="3" />
              {/* Highlight a^2 and b^2 when f near 0 */}
              {f < 0.4 && (
                <>
                  <rect x={x0} y={y0} width={A} height={A} fill="#A9D9EE" fillOpacity={0.7 * (1 - f * 2)} />
                  <text x={x0 + A / 2} y={y0 + A / 2} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#243447" opacity={1 - f * 2}>a² = {res.areaA}</text>
                  <rect x={x0 + A} y={y0 + A} width={B} height={B} fill="#B8D8B2" fillOpacity={0.7 * (1 - f * 2)} />
                  <text x={x0 + A + B / 2} y={y0 + A + B / 2} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#243447" opacity={1 - f * 2}>b² = {res.areaB}</text>
                </>
              )}
              {/* Highlight c^2 tilted square when f near 1 */}
              {f > 0.55 && (
                <>
                  <polygon
                    points={`${x0 + A},${y0} ${x0 + A + B},${y0 + A} ${x0 + B},${y0 + A + B} ${x0},${y0 + B}`}
                    fill="#F6CD91"
                    fillOpacity={(f - 0.55) * 1.9}
                    stroke="#8C3B47"
                    strokeWidth="2.5"
                  />
                  <text x={x0 + (A + B) / 2} y={y0 + (A + B) / 2} textAnchor="middle" fontSize="15" fontWeight="bold" fill="#8C3B47">
                    c² = {res.areaC}
                  </text>
                </>
              )}

              {/* 4 Congruent Right Triangles (legs A and B) gliding rigidly from (a² + b²) to (c²) */}
              {/* T1: anchored at top-right corner */}
              <polygon
                points={`${x0 + A},${y0} ${x0 + A + B},${y0} ${x0 + A + B},${y0 + A}`}
                fill="#426B57"
                fillOpacity="0.85"
                stroke="#FFF8E7"
                strokeWidth="1.5"
              />
              {/* T2: translates (-A, +B) from top-right rectangle to bottom-left corner */}
              <g transform={`translate(${-f * A}, ${f * B})`}>
                <polygon
                  points={`${x0 + A},${y0} ${x0 + A},${y0 + A} ${x0 + A + B},${y0 + A}`}
                  fill="#243447"
                  fillOpacity="0.85"
                  stroke="#FFF8E7"
                  strokeWidth="1.5"
                />
              </g>
              {/* T3: translates (0, -A) from bottom-left rectangle to top-left corner */}
              <g transform={`translate(0, ${-f * A})`}>
                <polygon
                  points={`${x0},${y0 + A} ${x0 + A},${y0 + A} ${x0},${y0 + A + B}`}
                  fill="#8C3B47"
                  fillOpacity="0.85"
                  stroke="#FFF8E7"
                  strokeWidth="1.5"
                />
              </g>
              {/* T4: translates (+B, 0) from bottom-left rectangle to bottom-right corner */}
              <g transform={`translate(${f * B}, 0)`}>
                <polygon
                  points={`${x0 + A},${y0 + A} ${x0 + A},${y0 + A + B} ${x0},${y0 + A + B}`}
                  fill="#74513C"
                  fillOpacity="0.85"
                  stroke="#FFF8E7"
                  strokeWidth="1.5"
                />
              </g>

              <text x="210" y="282" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#243447">
                {proofProgress < 50
                  ? "Bước 1: Hình vuông cạnh (a+b) = 4 tam giác vuông + (a² + b²)"
                  : "Bước 2: Di chuyển 4 tam giác giống hệt nhau ⇒ phần trống chính là c²!"}
              </text>
            </svg>
          )}
        </div>

        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Cạnh góc vuông a" symbol="a" value={a} min={1} max={8} step={0.5} unit="cm" onChange={setA} />
          <ParameterSlider label="Cạnh góc vuông b" symbol="b" value={b} min={1} max={8} step={0.5} unit="cm" onChange={setB} />
          {viewMode === "proof" && (
            <div className="space-y-2 rounded-xl bg-[#FFFDF7] border border-[#C99A43]/50 p-3">
              <ParameterSlider
                label="Tiến độ ghép hình chứng minh"
                value={Math.round(proofProgress)}
                min={0}
                max={100}
                step={2}
                unit="%"
                onChange={(v) => {
                  setAnimatingProof(false);
                  setProofProgress(v);
                }}
              />
              <div className="flex gap-2">
                <AcademyButton
                  variant="gold"
                  onClick={() => {
                    if (proofProgress >= 98) setProofProgress(0);
                    setAnimatingProof((r) => !r);
                  }}
                >
                  {animatingProof ? "Tạm dừng" : "Chạy chứng minh tự động"}
                </AcademyButton>
                <AcademyButton variant="secondary" onClick={() => { setAnimatingProof(false); setProofProgress(0); }}>
                  Đặt lại 0%
                </AcademyButton>
              </div>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <AcademyButton variant="secondary" onClick={() => { setA(3); setB(4); }}>Bộ (3, 4, 5)</AcademyButton>
            <AcademyButton variant="secondary" onClick={() => { setA(6); setB(8); }}>Bộ (6, 8, 10)</AcademyButton>
          </div>
          <div className="rounded-xl bg-[#F4E4C1]/55 border border-[#C99A43]/50 p-4 space-y-2">
            <MathFormula latex={`${res.a}^2 + ${res.b}^2 = ${res.areaA} + ${res.areaB} = ${res.areaC} = ${res.c}^2`} displayMode />
            <div className="font-mono text-sm text-[#243447]">
              Cạnh huyền c = <strong>{res.c} cm</strong> · Diện tích Δ = <strong>{res.triangleArea} cm²</strong>
            </div>
            {res.isExactIntegerTriple && (
              <div className="text-xs font-semibold text-[#426B57]">✦ Đây là một bộ ba số Pythagoras nguyên chính xác!</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * MAT28 — Interactive 3D Solids with Real Three.js WebGL Viewport + SVG Fallback + Nets
 * ==========================================================================*/
const SOLIDS_LIST: Array<{ id: Solid3DType; label: string }> = [
  { id: "cube", label: "Lập phương" },
  { id: "rectangular-prism", label: "Hộp chữ nhật" },
  { id: "pyramid", label: "Chóp tứ giác" },
  { id: "sphere", label: "Hình cầu" },
  { id: "cone", label: "Hình nón" },
  { id: "cylinder", label: "Hình trụ" },
  { id: "triangular-prism", label: "Lăng trụ tam giác" },
  { id: "tetrahedron", label: "Tứ diện đều" },
];

function ThreeSolidViewport({
  solidType,
  dim1,
  dim2,
  dim3,
  rotY,
  rotX,
  zoom,
  showHidden,
  sliceRatio,
  onDragRotate,
  onFallback,
}: {
  solidType: Solid3DType;
  dim1: number;
  dim2: number;
  dim3: number;
  rotY: number;
  rotX: number;
  zoom: number;
  showHidden: boolean;
  sliceRatio: number;
  onDragRotate: (dY: number, dX: number) => void;
  onFallback: () => void;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });
  const fallbackRef = useRef(onFallback);
  fallbackRef.current = onFallback;

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      fallbackRef.current();
      return;
    }

    const width = Math.max(300, container.clientWidth || 380);
    const height = 270;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.2, Math.max(4.5, 11 / zoom));
    camera.lookAt(0, 0, 0);

    const ambient = new THREE.AmbientLight(0xfff8e7, 0.75);
    const keyLight = new THREE.DirectionalLight(0xf6cd91, 1.15);
    keyLight.position.set(6, 9, 8);
    const rimLight = new THREE.DirectionalLight(0xa9d9ee, 0.55);
    rimLight.position.set(-7, -4, -6);
    scene.add(ambient, keyLight, rimLight);

    // Build normalized Three.js BufferGeometry
    const scaleNorm = 0.55;
    const s1 = Math.max(0.8, Math.min(3.4, dim1 * scaleNorm));
    const s2 = Math.max(0.8, Math.min(3.4, dim2 * scaleNorm));
    const s3 = Math.max(0.8, Math.min(3.6, dim3 * scaleNorm));

    let geometry: THREE.BufferGeometry;
    switch (solidType) {
      case "cube":
        geometry = new THREE.BoxGeometry(s1, s1, s1);
        break;
      case "rectangular-prism":
        geometry = new THREE.BoxGeometry(s1, s3, s2);
        break;
      case "pyramid":
        geometry = new THREE.ConeGeometry(s1 * 0.85, s3, 4);
        break;
      case "sphere":
        geometry = new THREE.SphereGeometry(s1 * 0.75, 28, 22);
        break;
      case "cone":
        geometry = new THREE.ConeGeometry(s1 * 0.75, s3, 36);
        break;
      case "cylinder":
        geometry = new THREE.CylinderGeometry(s1 * 0.7, s1 * 0.7, s3, 36);
        break;
      case "triangular-prism":
        geometry = new THREE.CylinderGeometry(s1 * 0.75, s1 * 0.75, s3, 3);
        break;
      case "tetrahedron":
      default:
        geometry = new THREE.TetrahedronGeometry(s1 * 0.95);
        break;
    }

    const group = new THREE.Group();
    const solidMat = new THREE.MeshStandardMaterial({
      color: 0xa9d9ee,
      roughness: 0.35,
      metalness: 0.15,
      transparent: true,
      opacity: showHidden ? 0.52 : 0.92,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, solidMat);
    group.add(mesh);

    const edgesGeom = new THREE.EdgesGeometry(geometry, 15);
    const edgesMat = new THREE.LineBasicMaterial({ color: 0xf6cd91 });
    const wire = new THREE.LineSegments(edgesGeom, edgesMat);
    group.add(wire);

    // Translucent virtual slicing plane
    const slicePlaneGeom = new THREE.PlaneGeometry(4.4, 4.4);
    const slicePlaneMat = new THREE.MeshBasicMaterial({
      color: 0xf3b8b8,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const sliceMesh = new THREE.Mesh(slicePlaneGeom, slicePlaneMat);
    sliceMesh.rotation.x = Math.PI / 2;
    const hBound = solidType === "cube" || solidType === "sphere" || solidType === "tetrahedron" ? s1 : s3;
    sliceMesh.position.y = (sliceRatio - 0.5) * hBound;
    group.add(sliceMesh);

    group.rotation.y = (rotY * Math.PI) / 180;
    group.rotation.x = (rotX * Math.PI) / 180;
    scene.add(group);

    renderer.render(scene, camera);

    return () => {
      geometry.dispose();
      edgesGeom.dispose();
      solidMat.dispose();
      edgesMat.dispose();
      slicePlaneGeom.dispose();
      slicePlaneMat.dispose();
      renderer.dispose();
    };
  }, [solidType, dim1, dim2, dim3, rotY, rotX, zoom, showHidden, sliceRatio]);

  return (
    <div
      ref={hostRef}
      className="w-full h-[270px] rounded-xl bg-[#1A2736] cursor-grab active:cursor-grabbing overflow-hidden select-none touch-none"
      aria-label="Khung nhìn 3D Three.js WebGL — kéo chuột để xoay khối hình"
      onPointerDown={(e) => {
        dragRef.current = { active: true, x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.x;
        const dy = e.clientY - dragRef.current.y;
        dragRef.current = { active: true, x: e.clientX, y: e.clientY };
        onDragRotate(dx * 0.7, dy * 0.5);
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
    />
  );
}

export function Geometry3DSim() {
  const [solidType, setSolidType] = useState<Solid3DType>("cube");
  const [dim1, setDim1] = useState(3);
  const [dim2, setDim2] = useState(4);
  const [dim3, setDim3] = useState(5);
  const [rotY, setRotY] = useState(32);
  const [rotX, setRotX] = useState(22);
  const [zoom, setZoom] = useState(1.2);
  const [showHidden, setShowHidden] = useState(true);
  const [showNet, setShowNet] = useState(false);
  const [sliceRatio, setSliceRatio] = useState(0.5);
  const [useSvgFallback, setUseSvgFallback] = useState(false);

  const m = computeSolid3D(solidType, dim1, dim2, dim3, sliceRatio);

  const renderNetSvg = () => (
    <svg viewBox="0 0 370 250" className="w-full h-auto block" role="img" aria-label={`Lưới trải phẳng ${m.nameVi}`}>
      {solidType === "cylinder" ? (
        <>
          <rect x="75" y="88" width="220" height="74" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
          <circle cx="185" cy="52" r="32" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
          <circle cx="185" cy="198" r="32" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
        </>
      ) : solidType === "cone" ? (
        <>
          <path d="M 185 35 L 105 148 A 120 120 0 0 0 265 148 Z" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
          <circle cx="185" cy="184" r="32" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
        </>
      ) : solidType === "pyramid" ? (
        <>
          <rect x="150" y="95" width="70" height="70" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
          <polygon points="150,95 220,95 185,38" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
          <polygon points="150,165 220,165 185,222" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
          <polygon points="150,95 150,165 92,130" fill="#B8D8B2" stroke="#243447" strokeWidth="2" />
          <polygon points="220,95 220,165 278,130" fill="#B8D8B2" stroke="#243447" strokeWidth="2" />
        </>
      ) : solidType === "tetrahedron" ? (
        /* 4 equilateral triangles forming a big triangle */
        <>
          <polygon points="185,34 135,120 235,120" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
          <polygon points="135,120 85,206 185,206" fill="#B8D8B2" stroke="#243447" strokeWidth="2" />
          <polygon points="235,120 185,206 285,206" fill="#B8D8B2" stroke="#243447" strokeWidth="2" />
          <polygon points="135,120 235,120 185,206" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
        </>
      ) : solidType === "triangular-prism" ? (
        /* 3 side rectangles + 2 equilateral triangle bases */
        <>
          <rect x="95" y="88" width="60" height="72" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
          <rect x="155" y="88" width="60" height="72" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
          <rect x="215" y="88" width="60" height="72" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
          <polygon points="155,88 215,88 185,38" fill="#B8D8B2" stroke="#243447" strokeWidth="2" />
          <polygon points="155,160 215,160 185,210" fill="#B8D8B2" stroke="#243447" strokeWidth="2" />
        </>
      ) : solidType === "sphere" ? (
        /* Approximate 6 spherical gores (múi kinh tuyến) */
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const gx = 65 + i * 48;
            return (
              <path
                key={i}
                d={`M ${gx} 42 Q ${gx + 22} 122 ${gx} 202 Q ${gx - 22} 122 ${gx} 42 Z`}
                fill={i % 2 === 0 ? "#A9D9EE" : "#F6CD91"}
                fillOpacity="0.85"
                stroke="#243447"
                strokeWidth="2"
              />
            );
          })}
        </>
      ) : solidType === "rectangular-prism" ? (
        /* Proportional 6 rectangles according to dim1 (a), dim2 (b), dim3 (h) */
        (() => {
          const wA = Math.max(30, Math.min(58, dim1 * 8));
          const wB = Math.max(26, Math.min(52, dim2 * 8));
          const hC = Math.max(36, Math.min(68, dim3 * 7));
          const startX = 185 - (wA + wB);
          const midY = 122 - hC / 2;
          return (
            <>
              <rect x={startX} y={midY} width={wB} height={hC} fill="#B8D8B2" stroke="#243447" strokeWidth="2" />
              <rect x={startX + wB} y={midY} width={wA} height={hC} fill="#F6CD91" stroke="#243447" strokeWidth="2" />
              <rect x={startX + wB + wA} y={midY} width={wB} height={hC} fill="#B8D8B2" stroke="#243447" strokeWidth="2" />
              <rect x={startX + 2 * wB + wA} y={midY} width={wA} height={hC} fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
              <rect x={startX + wB} y={midY - wB} width={wA} height={wB} fill="#F3B8B8" stroke="#243447" strokeWidth="2" />
              <rect x={startX + wB} y={midY + hC} width={wA} height={wB} fill="#F3B8B8" stroke="#243447" strokeWidth="2" />
            </>
          );
        })()
      ) : (
        /* Cube: 6 equal squares cross */
        <>
          <rect x="135" y="90" width="52" height="52" fill="#F6CD91" stroke="#243447" strokeWidth="2" />
          <rect x="83" y="90" width="52" height="52" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
          <rect x="187" y="90" width="52" height="52" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
          <rect x="239" y="90" width="52" height="52" fill="#B8D8B2" stroke="#243447" strokeWidth="2" />
          <rect x="135" y="38" width="52" height="52" fill="#F3B8B8" stroke="#243447" strokeWidth="2" />
          <rect x="135" y="142" width="52" height="52" fill="#F3B8B8" stroke="#243447" strokeWidth="2" />
        </>
      )}
      <text x="185" y="242" textAnchor="middle" fill="#FFF8E7" fontSize="11">{m.netDescriptionVi}</text>
    </svg>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {SOLIDS_LIST.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSolidType(s.id)}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
              solidType === s.id ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-2xl border border-[#C99A43]/60 bg-[#243447] p-4 space-y-3">
          {showNet || useSvgFallback ? (
            renderNetSvg()
          ) : (
            <ThreeSolidViewport
              solidType={solidType}
              dim1={dim1}
              dim2={dim2}
              dim3={dim3}
              rotY={rotY}
              rotX={rotX}
              zoom={zoom}
              showHidden={showHidden}
              sliceRatio={sliceRatio}
              onDragRotate={(dY, dX) => {
                setRotY((y) => Math.round(y + dY));
                setRotX((x) => Math.max(-75, Math.min(75, Math.round(x + dX))));
              }}
              onFallback={() => setUseSvgFallback(true)}
            />
          )}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F4E4C1]/85">
            <span>✦ Kéo trực tiếp lên khối 3D Three.js để xoay tự do</span>
            <div className="flex gap-1.5">
              <AcademyButton variant="secondary" onClick={() => setShowHidden((v) => !v)}>
                {showHidden ? "Khối đặc" : "Xuyên thấu nét khuất"}
              </AcademyButton>
              <AcademyButton variant="gold" onClick={() => setShowNet((v) => !v)}>
                {showNet ? "Gấp lại khối 3D" : "Trải hình phẳng (Net)"}
              </AcademyButton>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <ParameterSlider label="Xoay Y" value={rotY} min={-180} max={180} step={5} unit="°" onChange={setRotY} />
            <ParameterSlider label="Thu phóng" value={zoom} min={0.7} max={2.0} step={0.1} unit="×" onChange={setZoom} />
            <ParameterSlider label="Mặt cắt ngang" value={sliceRatio} min={0.1} max={0.9} step={0.05} onChange={setSliceRatio} />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <ParameterSlider label="Kích thước chính (a / R)" symbol="a" value={dim1} min={1} max={12} step={0.5} unit="cm" onChange={setDim1} />
          {solidType === "rectangular-prism" && (
            <ParameterSlider label="Chiều rộng b" symbol="b" value={dim2} min={1} max={12} step={0.5} unit="cm" onChange={setDim2} />
          )}
          {solidType !== "cube" && solidType !== "sphere" && solidType !== "tetrahedron" && (
            <ParameterSlider label="Chiều cao h" symbol="h" value={dim3} min={1} max={15} step={0.5} unit="cm" onChange={setDim3} />
          )}
          <AcademyCard className="p-4 space-y-2">
            <h3 className="font-serif text-lg font-bold text-[#243447]">{m.nameVi}</h3>
            <div className="flex flex-wrap gap-4">
              <MathFormula latex={m.volumeFormulaLatex} />
              <MathFormula latex={m.surfaceFormulaLatex} />
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-sm">
              <div className="rounded-lg bg-[#FFF8E7] p-2.5 border border-[#C99A43]/35">Thể tích V = <strong>{m.volume} cm³</strong></div>
              <div className="rounded-lg bg-[#FFF8E7] p-2.5 border border-[#C99A43]/35">Diện tích S_tp = <strong>{m.surfaceArea} cm²</strong></div>
              <div className="rounded-lg bg-[#FFF8E7] p-2.5 border border-[#C99A43]/35">Đỉnh / Cạnh / Mặt: <strong>{m.vertices} / {m.edges} / {m.faces}</strong></div>
              <div className="rounded-lg bg-[#FFF8E7] p-2.5 border border-[#C99A43]/35">Thiết diện cắt: <strong>{m.crossSectionArea} cm²</strong></div>
            </div>
            <p className="text-xs text-[#5A4636]">{m.crossSectionShapeVi}</p>
            <div className="rounded-xl bg-[#F4E4C1]/50 border border-[#C99A43]/45 p-2.5 text-xs text-[#243447] space-y-1">
              <div className="font-bold">Kiểm chứng Chi tiết Hình học:</div>
              <div>
                • <strong>Trải hình (Net):</strong> {m.netDescriptionVi}
              </div>
              {typeof m.vertices === "number" && typeof m.edges === "number" && typeof m.faces === "number" && m.edges > 0 && (
                <div className="font-mono">
                  • Công thức Euler đa diện lồi: Đỉnh ({m.vertices}) − Cạnh ({m.edges}) + Mặt ({m.faces}) ={" "}
                  <strong className="text-[#426B57]">{m.vertices - m.edges + m.faces}</strong>
                </div>
              )}
            </div>
          </AcademyCard>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * Parametric Math Simulations (Dedicated Visual Engines for ALL MAT01–MAT35)
 * ==========================================================================*/
export function ParametricMathSim({ slug, onTelemetry }: SimCallbacks & { slug: string }) {
  // 1. Unit Circle & Trig (sin, cos, tan)
  const [angleDeg, setAngleDeg] = useState(45);
  // 2. Vectors 2D
  const [ux, setUx] = useState(3);
  const [uy, setUy] = useState(2);
  const [vx, setVx] = useState(1);
  const [vy, setVy] = useState(4);
  // 3. Probability Monte Carlo (6-sided die) & Gaussian Bell Curve
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0, 0, 0]);
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1.2);
  // 4. Visual Fractions & Number Line
  const [num, setNum] = useState(3);
  const [den, setDen] = useState(8);
  const [nlStart, setNlStart] = useState(-3);
  const [nlDelta, setNlDelta] = useState(7);
  // 5. Sequences
  const [u1, setU1] = useState(2);
  const [stepVal, setStepVal] = useState(2);
  const [termsN, setTermsN] = useState(6);
  // 6. Geometry (Thales/Similar, Inscribed Angle, Transformations, 3D Oxyz)
  const [ratioK, setRatioK] = useState(0.6);
  const [centralDeg, setCentralDeg] = useState(100);
  const [pointMAngle, setPointMAngle] = useState(210);
  const [transMode, setTransMode] = useState<"translate" | "rotate" | "reflect" | "homothety">("rotate");
  const [transParam, setTransParam] = useState(45);
  const [p3x, setP3x] = useState(3);
  const [p3y, setP3y] = useState(4);
  const [p3z, setP3z] = useState(3);
  // 7. Calculus (Riemann Integral, Derivative Tangent, Limits), Algebra Scale, Linear, Exp/Log, Stats/Ratio/Pct
  const [riemannN, setRiemannN] = useState(8);
  const [derivX0, setDerivX0] = useState(1.5);
  const [m1, setM1] = useState(1.5);
  const [b1, setB1] = useState(-1);
  const [m2, setM2] = useState(-0.5);
  const [b2, setB2] = useState(3);
  const [eqA, setEqA] = useState(2);
  const [eqB, setEqB] = useState(3);
  const [eqC, setEqC] = useState(11);
  const [eqTestX, setEqTestX] = useState(2);
  const [expBase, setExpBase] = useState(2);
  const [expT, setExpT] = useState(1.5);
  const [limCase, setLimCase] = useState<"sinc" | "hole">("sinc");
  const [limZoom, setLimZoom] = useState(4);
  const [propMode, setPropMode] = useState<"direct" | "inverse">("direct");
  const [propX, setPropX] = useState(3);
  const [propK, setPropK] = useState(12);
  const [pctVal, setPctVal] = useState(35);
  const [pctBase, setPctBase] = useState(200);
  const [outlierVal, setOutlierVal] = useState(12);

  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  const isTrig = ["unit-circle", "sine-function", "cosine-function", "tangent-function"].includes(slug);
  const isVector = ["vectors-2d", "dot-product"].includes(slug);
  const isGauss = slug === "data-distribution";
  const isStats = slug === "statistics-explorer";
  const isProb = slug === "probability-lab";
  const isNumberLine = ["number-line", "negative-numbers"].includes(slug);
  const isFraction = slug === "visual-fractions";
  const isRatio = slug === "ratios-proportions";
  const isPercent = slug === "percentages";
  const isLinearEq = slug === "linear-equation";
  const isLinearFn = slug === "linear-function";
  const isExpLog = ["exponential-function", "logarithm-function"].includes(slug);
  const isLimits = slug === "limits-explorer";
  const isSeq = ["arithmetic-sequence", "geometric-sequence"].includes(slug);
  const isThales = ["thales-theorem", "similar-triangles"].includes(slug);
  const isCircleAngle = ["circle-geometry", "inscribed-angle"].includes(slug);
  const isTransform = slug === "geometric-transformations";
  const isOxyz = slug === "coordinates-3d";
  const isIntegral = ["integral-riemann", "area-under-curve"].includes(slug);
  const isDerivative = ["derivative-explorer", "tangent-line"].includes(slug);
  const isSystem = slug === "system-of-equations";

  useEffect(() => {
    if (isTrig) {
      const r = (angleDeg * Math.PI) / 180;
      telemetryRef.current?.({ angleDeg }, { sin: Number(Math.sin(r).toFixed(3)), cos: Number(Math.cos(r).toFixed(3)) });
    } else if (isVector) {
      telemetryRef.current?.({ ux, uy, vx, vy }, { dotProduct: ux * vx + uy * vy });
    } else if (isOxyz) {
      telemetryRef.current?.({ x: p3x, y: p3y, z: p3z }, { distanceOM: Number(Math.hypot(p3x, p3y, p3z).toFixed(3)) });
    }
  }, [isTrig, isVector, isOxyz, angleDeg, ux, uy, vx, vy, p3x, p3y, p3z]);

  if (isNumberLine) {
    const end = nlStart + nlDelta;
    const toX = (v: number) => 220 + v * 17;
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-4">
          <svg viewBox="0 0 440 155" className="w-full h-auto block" role="img" aria-label="Trục số thực và phép cộng số nguyên âm">
            <defs>
              <marker id="nlArrow" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse">
                <polygon points="0 0, 10 4, 0 8" fill="#8C3B47" />
              </marker>
            </defs>
            <line x1="20" y1="98" x2="420" y2="98" stroke="#243447" strokeWidth="3" />
            {Array.from({ length: 21 }).map((_, i) => {
              const v = i - 10;
              return (
                <g key={v} transform={`translate(${toX(v)}, 98)`}>
                  <line x1="0" y1={v === 0 ? -10 : -6} x2="0" y2={v === 0 ? 10 : 6} stroke={v === 0 ? "#8C3B47" : "#243447"} strokeWidth={v === 0 ? 3 : 1.5} />
                  {v % 2 === 0 && (
                    <text x="0" y="26" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight={v === 0 ? "bold" : "normal"} fill="#243447">
                      {v}
                    </text>
                  )}
                </g>
              );
            })}
            {/* Jump arc from start to end */}
            <path
              d={`M ${toX(nlStart)} 86 Q ${(toX(nlStart) + toX(Math.max(-10, Math.min(10, end)))) / 2} 28 ${toX(Math.max(-10, Math.min(10, end)))} 86`}
              fill="none"
              stroke="#8C3B47"
              strokeWidth="3"
              markerEnd="url(#nlArrow)"
            />
            <circle cx={toX(nlStart)} cy="98" r="7" fill="#243447" stroke="#C99A43" strokeWidth="2" />
            <circle cx={toX(Math.max(-10, Math.min(10, end)))} cy="98" r="7.5" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
            <text x="220" y="22" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold" fill="#243447">
              ({nlStart}) {nlDelta >= 0 ? `+ ${nlDelta}` : `− ${Math.abs(nlDelta)}`} = {end} · Khoảng cách |Δ| = {Math.abs(nlDelta)}
            </text>
          </svg>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ParameterSlider label="Điểm bắt đầu A" symbol="a" value={nlStart} min={-8} max={8} step={1} onChange={setNlStart} />
          <ParameterSlider label="Bước dịch chuyển (+ sang phải, − sang trái)" symbol="b" value={nlDelta} min={-8} max={8} step={1} onChange={setNlDelta} />
        </div>
      </div>
    );
  }

  if (isThales) {
    const k = Math.max(0.25, Math.min(0.95, ratioK));
    const ax = 210, ay = 26, bx = 65, by = 220, cx = 355, cy = 220;
    const mx = ax + (bx - ax) * k;
    const my = ay + (by - ay) * k;
    const nx = ax + (cx - ax) * k;
    const ny = ay + (cy - ay) * k;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
          <svg viewBox="0 0 420 250" className="w-full h-auto block" role="img" aria-label="Định lý Thales và Tam giác đồng dạng">
            <polygon points={`${ax},${ay} ${bx},${by} ${cx},${cy}`} fill="#A9D9EE" fillOpacity="0.28" stroke="#243447" strokeWidth="3" />
            <polygon points={`${ax},${ay} ${mx},${my} ${nx},${ny}`} fill="#F6CD91" fillOpacity="0.65" stroke="#8C3B47" strokeWidth="3" />
            <line x1={mx - 22} y1={my} x2={nx + 22} y2={ny} stroke="#426B57" strokeWidth="3" strokeDasharray="6 3" />
            <text x={ax} y={ay - 8} textAnchor="middle" fontWeight="bold" fontSize="13" fill="#243447">A</text>
            <text x={bx - 12} y={by + 14} fontWeight="bold" fontSize="13" fill="#243447">B</text>
            <text x={cx + 8} y={cy + 14} fontWeight="bold" fontSize="13" fill="#243447">C</text>
            <text x={mx - 18} y={my + 4} fontWeight="bold" fontSize="13" fill="#8C3B47">M</text>
            <text x={nx + 8} y={ny + 4} fontWeight="bold" fontSize="13" fill="#8C3B47">N</text>
            <text x="210" y="242" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fontWeight="bold" fill="#426B57">
              MN // BC ⇒ ΔAMN ∽ ΔABC với tỉ số đồng dạng k = {k.toFixed(2)}
            </text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Tỉ số chia cạnh k = AM / AB" symbol="k" value={k} min={0.25} max={0.95} step={0.05} onChange={setRatioK} />
          <AcademyCard className="p-4 space-y-2 font-mono text-sm">
            <MathFormula latex="\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC} = k, \quad \frac{S_{\triangle AMN}}{S_{\triangle ABC}} = k^2" displayMode />
            <div>Tỉ số chu vi & cạnh: <strong>k = {k.toFixed(2)}</strong></div>
            <div>Tỉ số diện tích: <strong>k² = {(k * k).toFixed(3)} ({Math.round(k * k * 100)}%)</strong></div>
            <p className="text-xs font-sans text-[#4A433B]">
              Khi trượt đường thẳng MN song song cạnh đáy BC, các góc tương ứng luôn bằng nhau và 3 tỉ số cạnh luôn bảo toàn đúng bằng k!
            </p>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isCircleAngle) {
    const cx = 190, cy = 128, R = 92;
    const half = (centralDeg * Math.PI) / 360;
    const aRad = Math.PI / 2 - half;
    const bRad = Math.PI / 2 + half;
    const mRad = (pointMAngle * Math.PI) / 180;
    const ax = cx + R * Math.cos(aRad), ay = cy + R * Math.sin(aRad);
    const bx = cx + R * Math.cos(bRad), by = cy + R * Math.sin(bRad);
    const mx = cx + R * Math.cos(mRad), my = cy + R * Math.sin(mRad);
    const inscribedDeg = centralDeg / 2;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
          <svg viewBox="0 0 380 255" className="w-full h-auto block" role="img" aria-label="Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung">
            <circle cx={cx} cy={cy} r={R} fill="#FFF8E7" stroke="#243447" strokeWidth="3" />
            {/* Central angle AOB */}
            <polygon points={`${cx},${cy} ${ax},${ay} ${bx},${by}`} fill="#F6CD91" fillOpacity="0.45" stroke="#C99A43" strokeWidth="2.5" />
            {/* Inscribed angle AMB */}
            <polyline points={`${ax},${ay} ${mx},${my} ${bx},${by}`} fill="none" stroke="#426B57" strokeWidth="3.2" />
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#8C3B47" strokeWidth="2.5" strokeDasharray="4 3" />
            <circle cx={cx} cy={cy} r="5" fill="#243447" />
            <circle cx={ax} cy={ay} r="6" fill="#8C3B47" />
            <circle cx={bx} cy={by} r="6" fill="#8C3B47" />
            <circle cx={mx} cy={my} r="7" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
            <text x={cx + 8} y={cy - 4} fontWeight="bold" fontSize="12" fill="#243447">O ({centralDeg}°)</text>
            <text x={mx + 10} y={my - 6} fontWeight="bold" fontSize="12" fill="#426B57">M ({inscribedDeg}°)</text>
            <text x={ax + 8} y={ay + 14} fontWeight="bold" fontSize="12" fill="#8C3B47">A</text>
            <text x={bx - 16} y={by + 14} fontWeight="bold" fontSize="12" fill="#8C3B47">B</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Góc ở tâm ∠AOB" symbol="2α" value={centralDeg} min={40} max={180} step={4} unit="°" onChange={setCentralDeg} />
          <ParameterSlider label="Trượt điểm M dọc cung lớn AB" symbol="M" value={pointMAngle} min={195} max={345} step={5} unit="°" onChange={setPointMAngle} />
          <AcademyCard className="p-4 space-y-2 font-mono text-sm">
            <MathFormula latex="\widehat{AMB} = \frac{1}{2}\widehat{AOB}" displayMode />
            <div>Góc ở tâm ∠AOB = <strong>{centralDeg}°</strong></div>
            <div className="text-[#426B57]">Góc nội tiếp ∠AMB = <strong>{inscribedDeg}°</strong> (không đổi khi kéo M!)</div>
            {centralDeg === 180 && (
              <div className="text-xs font-sans font-bold text-[#8C3B47]">
                ✦ Trường hợp đặc biệt: AB là đường kính ⇒ góc nội tiếp chắn nửa đường tròn luôn bằng 90°!
              </div>
            )}
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isTransform) {
    const basePts = [
      { x: 1.5, y: 1 },
      { x: 4, y: 1 },
      { x: 2.2, y: 3.2 },
    ];
    const transformPt = (pt: { x: number; y: number }) => {
      if (transMode === "translate") return { x: pt.x + (transParam - 45) / 15, y: pt.y + 1.5 };
      if (transMode === "reflect") return { x: -pt.x, y: pt.y };
      if (transMode === "homothety") {
        const k = Math.max(0.4, transParam / 45);
        return { x: pt.x * k, y: pt.y * k };
      }
      const rad = (transParam * Math.PI) / 180;
      return { x: pt.x * Math.cos(rad) - pt.y * Math.sin(rad), y: pt.x * Math.sin(rad) + pt.y * Math.cos(rad) };
    };
    const imgPts = basePts.map(transformPt);
    const toSx = (x: number) => 200 + x * 24;
    const toSy = (y: number) => 135 - y * 24;
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {([
            ["rotate", "Phép Quay tâm O"],
            ["translate", "Phép Tịnh tiến"],
            ["reflect", "Đối xứng trục Oy"],
            ["homothety", "Phép Vị tự tâm O"],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTransMode(id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
                transMode === id ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
            <svg viewBox="0 0 400 265" className="w-full h-auto block" role="img" aria-label="Phép biến hình trên mặt phẳng Oxy">
              <line x1="20" y1="135" x2="380" y2="135" stroke="#243447" strokeOpacity="0.4" />
              <line x1="200" y1="15" x2="200" y2="250" stroke="#243447" strokeOpacity="0.4" />
              <polygon
                points={basePts.map((p) => `${toSx(p.x)},${toSy(p.y)}`).join(" ")}
                fill="#243447"
                fillOpacity="0.3"
                stroke="#243447"
                strokeWidth="3"
              />
              <polygon
                points={imgPts.map((p) => `${toSx(p.x)},${toSy(p.y)}`).join(" ")}
                fill="#C99A43"
                fillOpacity="0.45"
                stroke="#8C3B47"
                strokeWidth="3"
              />
              <circle cx="200" cy="135" r="4.5" fill="#8C3B47" />
              <text x="16" y="24" fontSize="11" fontWeight="bold" fill="#243447">■ Hình gốc F</text>
              <text x="115" y="24" fontSize="11" fontWeight="bold" fill="#8C3B47">■ Ảnh F&apos; qua phép biến hình</text>
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3">
            {transMode !== "reflect" && (
              <ParameterSlider
                label={transMode === "rotate" ? "Góc quay φ" : transMode === "homothety" ? "Tham số tỉ số vị tự k" : "Độ dịch chuyển"}
                value={transParam}
                min={transMode === "homothety" ? 20 : -180}
                max={transMode === "homothety" ? 90 : 180}
                step={5}
                unit={transMode === "rotate" ? "°" : ""}
                onChange={setTransParam}
              />
            )}
            <AcademyCard className="p-4 text-sm space-y-1.5">
              <div className="font-serif font-bold text-[#243447]">Tính chất bảo toàn</div>
              <p className="text-[#4A433B]">
                {transMode === "homothety"
                  ? `Phép vị tự tỉ số k = ${(transParam / 45).toFixed(2)} biến tam giác thành tam giác đồng dạng có cạnh nhân k và diện tích nhân k².`
                  : "Phép dời hình (Tịnh tiến, Quay, Đối xứng) luôn bảo toàn khoảng cách giữa hai điểm bất kỳ, độ dài cạnh, góc và diện tích!"}
              </p>
            </AcademyCard>
          </div>
        </div>
      </div>
    );
  }

  if (isOxyz) {
    // Oblique isometric 3D projection for Oxyz
    const ox = 165, oy = 158;
    const proj = (x: number, y: number, z: number) => ({
      sx: ox + y * 24 - x * 14,
      sy: oy + x * 11 - z * 24,
    });
    const ptM = proj(p3x, p3y, p3z);
    const ptXY = proj(p3x, p3y, 0);
    const ptX = proj(p3x, 0, 0);
    const ptY = proj(0, p3y, 0);
    const ptZ = proj(0, 0, p3z);
    const dist = Math.hypot(p3x, p3y, p3z);
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#1B2838] p-4">
          <svg viewBox="0 0 380 250" className="w-full h-auto block" role="img" aria-label="Hệ trục tọa độ không gian Oxyz">
            {/* Axes Ox, Oy, Oz */}
            <line x1={ox} y1={oy} x2={proj(6, 0, 0).sx} y2={proj(6, 0, 0).sy} stroke="#F3B8B8" strokeWidth="2.5" />
            <line x1={ox} y1={oy} x2={proj(0, 6.5, 0).sx} y2={proj(0, 6.5, 0).sy} stroke="#B8D8B2" strokeWidth="2.5" />
            <line x1={ox} y1={oy} x2={proj(0, 0, 5.5).sx} y2={proj(0, 0, 5.5).sy} stroke="#A9D9EE" strokeWidth="2.5" />
            <text x={proj(6.3, 0, 0).sx} y={proj(6.3, 0, 0).sy + 4} fill="#F3B8B8" fontSize="12" fontWeight="bold">x</text>
            <text x={proj(0, 6.8, 0).sx} y={proj(0, 6.8, 0).sy + 4} fill="#B8D8B2" fontSize="12" fontWeight="bold">y</text>
            <text x={proj(0, 0, 5.8).sx} y={proj(0, 0, 5.8).sy} fill="#A9D9EE" fontSize="12" fontWeight="bold">z</text>
            {/* Projection box dashed lines */}
            <line x1={ptX.sx} y1={ptX.sy} x2={ptXY.sx} y2={ptXY.sy} stroke="#FFF8E7" strokeOpacity="0.45" strokeDasharray="4 3" />
            <line x1={ptY.sx} y1={ptY.sy} x2={ptXY.sx} y2={ptXY.sy} stroke="#FFF8E7" strokeOpacity="0.45" strokeDasharray="4 3" />
            <line x1={ptXY.sx} y1={ptXY.sy} x2={ptM.sx} y2={ptM.sy} stroke="#F6CD91" strokeWidth="2" strokeDasharray="4 3" />
            <line x1={ptZ.sx} y1={ptZ.sy} x2={ptM.sx} y2={ptM.sy} stroke="#FFF8E7" strokeOpacity="0.45" strokeDasharray="4 3" />
            {/* Position vector OM */}
            <line x1={ox} y1={oy} x2={ptM.sx} y2={ptM.sy} stroke="#F6CD91" strokeWidth="3.5" />
            <circle cx={ptM.sx} cy={ptM.sy} r="6.5" fill="#C99A43" stroke="#FFF8E7" strokeWidth="2" />
            <text x={ptM.sx + 10} y={ptM.sy - 6} fill="#F6CD91" fontSize="12" fontFamily="monospace" fontWeight="bold">
              M({p3x}, {p3y}, {p3z})
            </text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-2.5">
          <ParameterSlider label="Hoành độ x" symbol="x" value={p3x} min={0} max={5} step={0.5} onChange={setP3x} />
          <ParameterSlider label="Tung độ y" symbol="y" value={p3y} min={0} max={5} step={0.5} onChange={setP3y} />
          <ParameterSlider label="Cao độ z" symbol="z" value={p3z} min={0} max={5} step={0.5} onChange={setP3z} />
          <AcademyCard className="p-4 font-mono text-sm space-y-1.5">
            <MathFormula latex="OM = \sqrt{x^2 + y^2 + z^2}" displayMode />
            <div>Tọa độ vector OM: <strong>({p3x}; {p3y}; {p3z})</strong></div>
            <div>Khoảng cách tới gốc O: <strong className="text-[#426B57]">{dist.toFixed(3)} đơn vị</strong></div>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isIntegral) {
    // Function f(x) = 0.25*x^2 + 1 on [0, 4], exact integral = [x^3/12 + x]_0^4 = 64/12 + 4 = 9.3333
    const f = (x: number) => 0.25 * x * x + 1;
    const exact = 64 / 12 + 4;
    const dx = 4 / riemannN;
    let riemannSum = 0;
    const rects = Array.from({ length: riemannN }).map((_, i) => {
      const xm = (i + 0.5) * dx;
      const ym = f(xm);
      riemannSum += ym * dx;
      return { x0: i * dx, w: dx, h: ym };
    });
    const toX = (x: number) => 55 + x * 82;
    const toY = (y: number) => 220 - y * 34;
    const curvePts = Array.from({ length: 41 }).map((_, i) => `${toX(i * 0.1).toFixed(1)},${toY(f(i * 0.1)).toFixed(1)}`).join(" ");
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
          <svg viewBox="0 0 420 250" className="w-full h-auto block" role="img" aria-label="Tổng Riemann xấp xỉ diện tích dưới đường cong">
            <line x1="40" y1="220" x2="395" y2="220" stroke="#243447" strokeWidth="2.5" />
            <line x1="55" y1="20" x2="55" y2="230" stroke="#243447" strokeWidth="2.5" />
            {rects.map((r, i) => (
              <rect
                key={i}
                x={toX(r.x0)}
                y={toY(r.h)}
                width={r.w * 82}
                height={r.h * 34}
                fill="#426B57"
                fillOpacity="0.32"
                stroke="#426B57"
                strokeWidth="1.2"
              />
            ))}
            <polyline points={curvePts} fill="none" stroke="#8C3B47" strokeWidth="3.2" />
            <text x="68" y="34" fontSize="12" fontWeight="bold" fill="#8C3B47">f(x) = 0.25x² + 1 trên [0, 4]</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Số hình chữ nhật chia nhỏ n" symbol="n" value={riemannN} min={2} max={40} step={2} onChange={setRiemannN} />
          <AcademyCard className="p-4 space-y-2 font-mono text-sm">
            <MathFormula latex="\int_0^4 (0.25x^2 + 1)\,dx \approx \sum_{i=1}^n f(x_i^*)\Delta x" displayMode />
            <div>Tổng Riemann ({riemannN} hình): <strong className="text-[#426B57]">{riemannSum.toFixed(4)}</strong></div>
            <div>Tích phân chính xác: <strong className="text-[#8C3B47]">{exact.toFixed(4)}</strong></div>
            <div>Sai số |S_n − I|: <strong>{Math.abs(riemannSum - exact).toFixed(4)}</strong></div>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isDerivative) {
    // f(x) = 0.2*x^3 - 1.5*x, f'(x) = 0.6*x^2 - 1.5
    const f = (x: number) => 0.2 * x * x * x - 1.5 * x;
    const df = (x: number) => 0.6 * x * x - 1.5;
    const y0 = f(derivX0);
    const slopeVal = df(derivX0);
    const toX = (x: number) => 210 + x * 42;
    const toY = (y: number) => 130 - y * 24;
    const curvePts = Array.from({ length: 81 })
      .map((_, i) => {
        const x = -4 + i * 0.1;
        return `${toX(x).toFixed(1)},${toY(f(x)).toFixed(1)}`;
      })
      .join(" ");
    const tx1 = derivX0 - 1.6, ty1 = y0 + slopeVal * -1.6;
    const tx2 = derivX0 + 1.6, ty2 = y0 + slopeVal * 1.6;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
          <svg viewBox="0 0 420 260" className="w-full h-auto block" role="img" aria-label="Đạo hàm và đường tiếp tuyến tại điểm x0">
            <line x1="20" y1="130" x2="400" y2="130" stroke="#243447" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="210" y1="15" x2="210" y2="245" stroke="#243447" strokeOpacity="0.4" strokeWidth="2" />
            <polyline points={curvePts} fill="none" stroke="#243447" strokeWidth="3" />
            {/* Exact tangent line */}
            <line x1={toX(tx1)} y1={toY(ty1)} x2={toX(tx2)} y2={toY(ty2)} stroke="#8C3B47" strokeWidth="3.2" />
            <circle cx={toX(derivX0)} cy={toY(y0)} r="6.5" fill="#C99A43" stroke="#243447" strokeWidth="2" />
            <text x="16" y="24" fontSize="11.5" fontWeight="bold" fill="#243447">f(x) = 0.2x³ − 1.5x · Tiếp tuyến màu đỏ</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Hoành độ tiếp điểm x₀" symbol="x₀" value={derivX0} min={-3} max={3} step={0.1} onChange={setDerivX0} />
          <AcademyCard className="p-4 space-y-2 font-mono text-sm">
            <MathFormula latex="y - f(x_0) = f'(x_0)(x - x_0)" displayMode />
            <div>Tiếp điểm M: <strong>({derivX0.toFixed(1)}, {y0.toFixed(2)})</strong></div>
            <div className="text-[#8C3B47]">Hệ số góc f&apos;(x₀) = <strong>{slopeVal.toFixed(2)}</strong></div>
            <div className="text-xs font-sans text-[#426B57]">
              {Math.abs(slopeVal) < 0.08 ? "✦ Đạt cực trị địa phương (tiếp tuyến nằm ngang f'(x₀) = 0)!" : slopeVal > 0 ? "Hàm số đang đồng biến (tiếp tuyến dốc lên)." : "Hàm số đang nghịch biến (tiếp tuyến dốc xuống)."}
            </div>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isSystem) {
    const det = m1 - m2;
    const hasUnique = Math.abs(det) > 1e-4;
    const ix = hasUnique ? (b2 - b1) / det : null;
    const iy = hasUnique && ix !== null ? m1 * ix + b1 : null;
    const toX = (x: number) => 200 + x * 28;
    const toY = (y: number) => 130 - y * 22;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
          <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label="Giao điểm hai đường thẳng giải hệ phương trình">
            <line x1="16" y1="130" x2="384" y2="130" stroke="#243447" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="200" y1="15" x2="200" y2="245" stroke="#243447" strokeOpacity="0.4" strokeWidth="2" />
            <line x1={toX(-6)} y1={toY(m1 * -6 + b1)} x2={toX(6)} y2={toY(m1 * 6 + b1)} stroke="#426B57" strokeWidth="3.2" />
            <line x1={toX(-6)} y1={toY(m2 * -6 + b2)} x2={toX(6)} y2={toY(m2 * 6 + b2)} stroke="#8C3B47" strokeWidth="3.2" />
            {ix !== null && iy !== null && Math.abs(ix) <= 6.5 && Math.abs(iy) <= 6 && (
              <g>
                <circle cx={toX(ix)} cy={toY(iy)} r="7" fill="#C99A43" stroke="#243447" strokeWidth="2.5" />
                <text x={toX(ix) + 10} y={toY(iy) - 8} fontSize="12" fontWeight="bold" fill="#243447">
                  ({ix.toFixed(2)}, {iy.toFixed(2)})
                </text>
              </g>
            )}
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-2.5">
          <ParameterSlider label="Hệ số góc d₁ (a₁)" value={m1} min={-3} max={3} step={0.5} onChange={setM1} />
          <ParameterSlider label="Tung độ gốc d₁ (b₁)" value={b1} min={-5} max={5} step={0.5} onChange={setB1} />
          <ParameterSlider label="Hệ số góc d₂ (a₂)" value={m2} min={-3} max={3} step={0.5} onChange={setM2} />
          <ParameterSlider label="Tung độ gốc d₂ (b₂)" value={b2} min={-5} max={5} step={0.5} onChange={setB2} />
          <AcademyCard className="p-3.5 font-mono text-sm">
            {hasUnique && ix !== null && iy !== null ? (
              <div className="text-[#426B57]">Nghiệm duy nhất: <strong>(x, y) = ({ix.toFixed(2)}, {iy.toFixed(2)})</strong></div>
            ) : Math.abs(b1 - b2) < 1e-4 ? (
              <div className="text-[#C99A43]">Hai đường thẳng TRÙNG NHAU → Vô số nghiệm!</div>
            ) : (
              <div className="text-[#8C3B47]">Hai đường thẳng SONG SONG (a₁ = a₂) → Vô nghiệm!</div>
            )}
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isGauss) {
    const pdf = (x: number) => (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
    const toX = (x: number) => 210 + x * 32;
    const toY = (y: number) => 215 - y * 290;
    const pts = Array.from({ length: 121 }).map((_, i) => {
      const x = -6 + i * 0.1;
      return `${toX(x).toFixed(1)},${toY(pdf(x)).toFixed(1)}`;
    });
    const band1 = Array.from({ length: 41 }).map((_, i) => {
      const x = mu - sigma + (i / 40) * (2 * sigma);
      return `${toX(x).toFixed(1)},${toY(pdf(x)).toFixed(1)}`;
    });
    const polyBand1 = `${toX(mu - sigma).toFixed(1)},215 ${band1.join(" ")} ${toX(mu + sigma).toFixed(1)},215`;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
          <svg viewBox="0 0 420 250" className="w-full h-auto block" role="img" aria-label="Đường cong phân phối chuẩn Gauss">
            <line x1="20" y1="215" x2="400" y2="215" stroke="#243447" strokeWidth="2.5" />
            <polygon points={polyBand1} fill="#426B57" fillOpacity="0.28" />
            <polyline points={pts.join(" ")} fill="none" stroke="#8C3B47" strokeWidth="3.2" />
            <line x1={toX(mu)} y1="30" x2={toX(mu)} y2="215" stroke="#C99A43" strokeWidth="2" strokeDasharray="4 4" />
            <text x={toX(mu)} y="234" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#243447">μ={mu}</text>
            <text x="210" y="24" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#426B57">
              Vùng tô xanh [μ − σ, μ + σ] chứa ~68.3% dữ liệu chuẩn!
            </text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Giá trị trung bình (Tâm chuông μ)" symbol="μ" value={mu} min={-3} max={3} step={0.25} onChange={setMu} />
          <ParameterSlider label="Độ lệch chuẩn (Độ phân tán σ)" symbol="σ" value={sigma} min={0.5} max={2.5} step={0.1} onChange={setSigma} />
          <AcademyCard className="p-4 space-y-1.5 font-mono text-xs sm:text-sm">
            <MathFormula latex="f(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}" displayMode />
            <div>Khoảng 68.3% (μ ± σ): <strong>[{(mu - sigma).toFixed(2)}, {(mu + sigma).toFixed(2)}]</strong></div>
            <div>Khoảng 95.4% (μ ± 2σ): <strong>[{(mu - 2 * sigma).toFixed(2)}, {(mu + 2 * sigma).toFixed(2)}]</strong></div>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isTrig) {
    const rad = (angleDeg * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    const tanVal = Math.abs(c) < 1e-4 ? "Không xác định" : (s / c).toFixed(3);
    const cx = 135;
    const cy = 125;
    const R = 85;
    const px = cx + c * R;
    const py = cy - s * R;
    const isCos = slug === "cosine-function";
    const isTan = slug === "tangent-function";
    const wavePts = isTan
      ? ""
      : Array.from({ length: 65 })
          .map((_, i) => {
            const aRad = (i / 64) * Math.PI * 2;
            const yVal = isCos ? Math.cos(aRad) : Math.sin(aRad);
            return `${(260 + i * 3.1).toFixed(1)},${(125 - yVal * 75).toFixed(1)}`;
          })
          .join(" ");
    const curValPlot = isCos ? c : s;

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
            <svg viewBox="0 0 475 250" className="w-full h-auto block" role="img" aria-label="Đường tròn lượng giác tương tác">
              <circle cx={cx} cy={cy} r={R} fill="#FFF8E7" stroke="#243447" strokeWidth="2.5" />
              <line x1="30" y1={cy} x2="240" y2={cy} stroke="#243447" strokeOpacity="0.4" />
              <line x1={cx} y1="20" x2={cx} y2="230" stroke="#243447" strokeOpacity="0.4" />
              <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#243447" strokeWidth="4" />
              <line x1={px} y1={cy} x2={px} y2={py} stroke="#8C3B47" strokeWidth="4" />
              <line x1={cx} y1={cy} x2={px} y2={py} stroke="#C99A43" strokeWidth="2.5" />
              <circle cx={px} cy={py} r="6.5" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
              {/* Synchronized Trig Graph */}
              <line x1="260" y1={cy} x2="462" y2={cy} stroke="#243447" strokeOpacity="0.35" />
              {isTan ? (
                <>
                  {/* Vertical asymptotes at 90° and 270° */}
                  <line x1={260 + 0.25 * 198} y1="24" x2={260 + 0.25 * 198} y2="226" stroke="#C99A43" strokeDasharray="4 4" strokeWidth="1.5" />
                  <line x1={260 + 0.75 * 198} y1="24" x2={260 + 0.75 * 198} y2="226" stroke="#C99A43" strokeDasharray="4 4" strokeWidth="1.5" />
                  {[[0, 82], [98, 262], [278, 360]].map(([lo, hi], bi) => {
                    const seg = Array.from({ length: 24 })
                      .map((_, k) => {
                        const deg = lo + (k / 23) * (hi - lo);
                        const tv = Math.tan((deg * Math.PI) / 180);
                        const cyPt = Math.max(24, Math.min(226, 125 - tv * 28));
                        return `${(260 + (deg / 360) * 198).toFixed(1)},${cyPt.toFixed(1)}`;
                      })
                      .join(" ");
                    return <polyline key={bi} points={seg} fill="none" stroke="#426B57" strokeWidth="2.8" />;
                  })}
                  <text x="268" y="34" fontSize="11.5" fontWeight="bold" fill="#426B57">y = tan(α) (Tiệm cận 90°, 270°)</text>
                </>
              ) : (
                <>
                  <polyline points={wavePts} fill="none" stroke={isCos ? "#243447" : "#8C3B47"} strokeWidth="2.8" />
                  <circle cx={260 + (angleDeg / 360) * 198} cy={125 - curValPlot * 75} r="5.5" fill={isCos ? "#243447" : "#8C3B47"} />
                  <text x="268" y="34" fontSize="11.5" fontWeight="bold" fill={isCos ? "#243447" : "#8C3B47"}>
                    {isCos ? "Đồ thị y = cos(α)" : "Đồ thị y = sin(α)"}
                  </text>
                </>
              )}
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <ParameterSlider label="Góc lượng giác α" symbol="α" value={angleDeg} min={0} max={360} step={5} unit="°" onChange={setAngleDeg} />
            <div className="flex flex-wrap gap-1.5">
              {[0, 30, 45, 60, 90, 120, 180, 270].map((d) => (
                <button key={d} type="button" onClick={() => setAngleDeg(d)} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#F4E4C1] text-[#243447] cursor-pointer">
                  {d}°
                </button>
              ))}
            </div>
            <AcademyCard className="p-4 space-y-2 font-mono text-sm">
              <MathFormula latex="\sin^2\alpha + \cos^2\alpha = 1" displayMode />
              <div>Góc radian: <strong>{(rad / Math.PI).toFixed(2)}π rad</strong></div>
              <div className="text-[#8C3B47]">sin({angleDeg}°) = <strong>{s.toFixed(4)}</strong></div>
              <div className="text-[#243447]">cos({angleDeg}°) = <strong>{c.toFixed(4)}</strong></div>
              <div className="text-[#426B57]">tan({angleDeg}°) = <strong>{tanVal}</strong></div>
            </AcademyCard>
          </div>
        </div>
      </div>
    );
  }

  if (isVector) {
    const dot = ux * vx + uy * vy;
    const lenU = Math.hypot(ux, uy);
    const lenV = Math.hypot(vx, vy);
    const cosPhi = lenU > 0 && lenV > 0 ? Math.max(-1, Math.min(1, dot / (lenU * lenV))) : 1;
    const phiDeg = ((Math.acos(cosPhi) * 180) / Math.PI).toFixed(1);
    const ox = 160;
    const oy = 140;
    const sc = 22;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
          <svg viewBox="0 0 360 270" className="w-full h-auto block" role="img" aria-label="Vector 2D và tích vô hướng">
            <defs>
              <marker id="vecU" markerWidth="11" markerHeight="9" refX="9" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
                <polygon points="0 0, 11 4.5, 0 9" fill="#426B57" />
              </marker>
              <marker id="vecV" markerWidth="11" markerHeight="9" refX="9" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
                <polygon points="0 0, 11 4.5, 0 9" fill="#8C3B47" />
              </marker>
              <marker id="vecSum" markerWidth="11" markerHeight="9" refX="9" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
                <polygon points="0 0, 11 4.5, 0 9" fill="#C99A43" />
              </marker>
            </defs>
            <line x1="20" y1={oy} x2="340" y2={oy} stroke="#243447" strokeOpacity="0.35" />
            <line x1={ox} y1="15" x2={ox} y2="255" stroke="#243447" strokeOpacity="0.35" />
            {/* Parallelogram dashed guides */}
            <line x1={ox + ux * sc} y1={oy - uy * sc} x2={ox + (ux + vx) * sc} y2={oy - (uy + vy) * sc} stroke="#C99A43" strokeOpacity="0.5" strokeDasharray="3 3" />
            <line x1={ox + vx * sc} y1={oy - vy * sc} x2={ox + (ux + vx) * sc} y2={oy - (uy + vy) * sc} stroke="#C99A43" strokeOpacity="0.5" strokeDasharray="3 3" />
            {/* Vector u + v */}
            <line x1={ox} y1={oy} x2={ox + (ux + vx) * sc} y2={oy - (uy + vy) * sc} stroke="#C99A43" strokeWidth="3" strokeDasharray="5 3" markerEnd="url(#vecSum)" />
            {/* Vector u */}
            <line x1={ox} y1={oy} x2={ox + ux * sc} y2={oy - uy * sc} stroke="#426B57" strokeWidth="3.5" markerEnd="url(#vecU)" />
            <text x={ox + ux * sc + 8} y={oy - uy * sc} fontSize="12" fontWeight="bold" fill="#426B57">u({ux},{uy})</text>
            {/* Vector v */}
            <line x1={ox} y1={oy} x2={ox + vx * sc} y2={oy - vy * sc} stroke="#8C3B47" strokeWidth="3.5" markerEnd="url(#vecV)" />
            <text x={ox + vx * sc + 8} y={oy - vy * sc} fontSize="12" fontWeight="bold" fill="#8C3B47">v({vx},{vy})</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-2.5">
          <ParameterSlider label="Hoành độ u_x" value={ux} min={-5} max={5} step={1} onChange={setUx} />
          <ParameterSlider label="Tung độ u_y" value={uy} min={-5} max={5} step={1} onChange={setUy} />
          <ParameterSlider label="Hoành độ v_x" value={vx} min={-5} max={5} step={1} onChange={setVx} />
          <ParameterSlider label="Tung độ v_y" value={vy} min={-5} max={5} step={1} onChange={setVy} />
          <AcademyCard className="p-4 space-y-1.5 font-mono text-sm">
            <MathFormula latex="\vec{u}\cdot\vec{v} = u_x v_x + u_y v_y = |\vec{u}||\vec{v}|\cos\varphi" displayMode />
            <div>Tích vô hướng: <strong>{dot}</strong> {dot === 0 && <span className="text-[#426B57] font-sans">(Vuông góc!)</span>}</div>
            <div>Góc giữa hai vector φ = <strong>{phiDeg}°</strong></div>
            <div>Tổng vector u + v = <strong>({ux + vx}, {uy + vy})</strong></div>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isProb) {
    const rollMany = (n: number) => {
      setCounts((prev) => {
        const next = [...prev];
        for (let i = 0; i < n; i++) {
          const face = Math.floor(Math.random() * 6);
          next[face] += 1;
        }
        return next;
      });
    };
    const total = counts.reduce((s, x) => s + x, 0);
    const mean = total > 0 ? counts.reduce((s, c, i) => s + c * (i + 1), 0) / total : 3.5;
    const variance = total > 0 ? counts.reduce((s, c, i) => s + c * Math.pow(i + 1 - mean, 2), 0) / total : 2.917;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <AcademyButton variant="primary" onClick={() => rollMany(1)}>Tung xúc xắc 1 lần</AcademyButton>
          <AcademyButton variant="gold" onClick={() => rollMany(20)}>Tung nhanh 20 lần</AcademyButton>
          <AcademyButton variant="secondary" onClick={() => rollMany(200)}>Tung 200 lần (Luật số lớn)</AcademyButton>
          <AcademyButton variant="ghost" onClick={() => setCounts([0, 0, 0, 0, 0, 0])}>Đặt lại</AcademyButton>
        </div>
        <div className="grid grid-cols-6 gap-2 items-end h-52 rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/50 p-4">
          {counts.map((c, i) => {
            const pct = total > 0 ? (c / total) * 100 : 16.7;
            return (
              <div key={i} className="flex flex-col items-center gap-1 h-full justify-end">
                <span className="text-[11px] font-mono text-[#74513C]">{pct.toFixed(1)}%</span>
                <div className="w-full max-w-[44px] rounded-t-lg bg-[#426B57] transition-all" style={{ height: `${Math.min(100, pct * 3)}%` }} />
                <span className="font-mono font-bold text-sm text-[#243447]">Mặt {i + 1}</span>
                <span className="text-[10px] font-mono text-[#74513C]">({c})</span>
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-sm">
          <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3">Tổng số phép thử: <strong>{total}</strong></div>
          <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3">Trung bình mẫu x̄: <strong>{mean.toFixed(3)}</strong> (Kỳ vọng: 3.500)</div>
          <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3">Độ lệch chuẩn σ: <strong>{Math.sqrt(variance).toFixed(3)}</strong></div>
        </div>
      </div>
    );
  }

  if (isLinearEq) {
    const lhs = eqA * eqTestX + eqB;
    const rhs = eqC;
    const diff = lhs - rhs;
    const balanced = Math.abs(diff) < 0.05;
    const tilt = Math.max(-18, Math.min(18, -diff * 1.4));
    const exactSol = (eqC - eqB) / Math.max(1, eqA);
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-4">
          <svg viewBox="0 0 420 245" className="w-full h-auto block" role="img" aria-label="Cân đĩa đại số giải phương trình bậc nhất ax + b = c">
            {/* Fulcrum pedestal */}
            <polygon points="210,126 184,205 236,205" fill="#C99A43" stroke="#243447" strokeWidth="2.5" />
            <rect x="150" y="205" width="120" height="14" rx="5" fill="#74513C" />
            {/* Tilting beam */}
            <g transform={`translate(210, 126) rotate(${tilt})`}>
              <rect x="-150" y="-7" width="300" height="14" rx="6" fill="#243447" stroke="#C99A43" strokeWidth="2" />
              {/* Left pan: ax + b */}
              <line x1="-124" y1="7" x2="-124" y2="38" stroke="#74513C" strokeWidth="2.5" />
              <rect x="-164" y="38" width="80" height="10" rx="4" fill="#C99A43" />
              {Array.from({ length: Math.min(5, Math.max(1, Math.round(eqA))) }).map((_, i) => (
                <g key={i}>
                  <rect x={-160 + i * 24} y="10" width="22" height="28" rx="4" fill="#426B57" stroke="#FFF8E7" strokeWidth="1.5" />
                  <text x={-149 + i * 24} y="28" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontWeight="bold">x</text>
                </g>
              ))}
              <rect x="-156" y="-22" width="52" height="22" rx="5" fill="#F6CD91" stroke="#74513C" strokeWidth="1.5" />
              <text x="-130" y="-7" textAnchor="middle" fill="#243447" fontSize="10.5" fontFamily="monospace" fontWeight="bold">+{eqB}</text>
              {/* Right pan: c */}
              <line x1="124" y1="7" x2="124" y2="38" stroke="#74513C" strokeWidth="2.5" />
              <rect x="84" y="38" width="80" height="10" rx="4" fill="#C99A43" />
              <rect x="96" y="4" width="56" height="34" rx="6" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="1.8" />
              <text x="124" y="25" textAnchor="middle" fill="#FFF8E7" fontSize="13" fontFamily="monospace" fontWeight="bold">{eqC}</text>
            </g>
            <text x="210" y="26" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold" fill={balanced ? "#426B57" : "#8C3B47"}>
              {balanced ? `✦ CÂN BẰNG! Nghiệm x = ${exactSol.toFixed(2)}` : `Vế trái = ${lhs.toFixed(1)} ${lhs > rhs ? ">" : "<"} Vế phải = ${rhs}`}
            </text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-2.5">
          <ParameterSlider label="Thử giá trị ẩn x" symbol="x" value={eqTestX} min={-4} max={10} step={0.5} onChange={setEqTestX} />
          <ParameterSlider label="Hệ số a (số hộp x)" symbol="a" value={eqA} min={1} max={5} step={1} onChange={setEqA} />
          <ParameterSlider label="Hằng số cộng b" symbol="b" value={eqB} min={0} max={10} step={1} onChange={setEqB} />
          <ParameterSlider label="Vế phải c" symbol="c" value={eqC} min={1} max={25} step={1} onChange={setEqC} />
          <AcademyCard className="p-3.5 space-y-2 font-mono text-xs sm:text-sm">
            <MathFormula latex={`${eqA}x + ${eqB} = ${eqC} \\iff x = \\frac{${eqC} - ${eqB}}{${eqA}} = ${exactSol.toFixed(2)}`} displayMode />
            <AcademyButton variant="primary" onClick={() => setEqTestX(Number(exactSol.toFixed(1)))} className="w-full">
              Cân bằng tự động → đặt x = {exactSol.toFixed(2)}
            </AcademyButton>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isLinearFn) {
    const a = m1;
    const b = b1;
    const toX = (x: number) => 200 + x * 28;
    const toY = (y: number) => 130 - y * 22;
    const angleDeg = ((Math.atan(a) * 180) / Math.PI).toFixed(1);
    const xInt = Math.abs(a) > 1e-4 ? -b / a : null;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
          <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label="Đồ thị hàm số bậc nhất y = ax + b với tam giác hệ số góc">
            <line x1="16" y1="130" x2="384" y2="130" stroke="#243447" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="200" y1="15" x2="200" y2="245" stroke="#243447" strokeOpacity="0.4" strokeWidth="2" />
            {/* Rise-over-run slope triangle from x=0 to x=1 */}
            <polygon
              points={`${toX(0)},${toY(b)} ${toX(1)},${toY(b)} ${toX(1)},${toY(a + b)}`}
              fill="#F6CD91"
              fillOpacity="0.55"
              stroke="#C99A43"
              strokeWidth="2"
            />
            <text x={toX(0.5)} y={toY(b) + 14} textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#74513C">Δx=1</text>
            <text x={toX(1) + 22} y={(toY(b) + toY(a + b)) / 2 + 4} textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#8C3B47">Δy={a}</text>
            {/* Main line y = ax + b */}
            <line x1={toX(-6)} y1={toY(a * -6 + b)} x2={toX(6)} y2={toY(a * 6 + b)} stroke="#426B57" strokeWidth="3.5" />
            {/* Intercepts */}
            <circle cx={toX(0)} cy={toY(b)} r="6" fill="#C99A43" stroke="#243447" strokeWidth="2" />
            <text x={toX(0) - 8} y={toY(b) - 8} textAnchor="end" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#243447">(0, {b})</text>
            {xInt !== null && Math.abs(xInt) <= 6 && (
              <>
                <circle cx={toX(xInt)} cy={toY(0)} r="6" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
                <text x={toX(xInt)} y={toY(0) + 18} textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="bold" fill="#8C3B47">({xInt.toFixed(1)}, 0)</text>
              </>
            )}
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Hệ số góc (độ dốc a)" symbol="a" value={a} min={-3} max={3} step={0.5} onChange={setM1} />
          <ParameterSlider label="Tung độ gốc b (giao Oy)" symbol="b" value={b} min={-4} max={4} step={0.5} onChange={setB1} />
          <AcademyCard className="p-4 space-y-1.5 font-mono text-sm">
            <MathFormula latex={`y = ${a}x ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}`} displayMode />
            <div>Góc nghiêng với Ox: <strong>{angleDeg}°</strong></div>
            <div>Chiều biến thiên: <strong className="text-[#426B57]">{a > 0 ? "Đồng biến (đi lên)" : a < 0 ? "Nghịch biến (đi xuống)" : "Hàm hằng (nằm ngang)"}</strong></div>
            <div>Giao trục Ox: <strong>{xInt !== null ? `x = ${xInt.toFixed(2)}` : "Song song Ox"}</strong></div>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isExpLog) {
    const a = Math.abs(expBase - 1) < 0.05 ? 1.15 : expBase;
    const toX = (x: number) => 200 + x * 32;
    const toY = (y: number) => 135 - y * 24;
    const expPts = Array.from({ length: 81 })
      .map((_, i) => {
        const x = -4 + i * 0.1;
        const y = Math.pow(a, x);
        return y <= 5.6 && y >= -5 ? `${toX(x).toFixed(1)},${toY(y).toFixed(1)}` : null;
      })
      .filter(Boolean)
      .join(" ");
    const logPts = Array.from({ length: 75 })
      .map((_, i) => {
        const x = 0.08 + i * 0.08;
        const y = Math.log(x) / Math.log(a);
        return y <= 5.6 && y >= -5 ? `${toX(x).toFixed(1)},${toY(y).toFixed(1)}` : null;
      })
      .filter(Boolean)
      .join(" ");
    const py = Math.pow(a, expT);
    const inBounds = py <= 5.4 && py >= 0.08;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
          <svg viewBox="0 0 400 265" className="w-full h-auto block" role="img" aria-label="Đồ thị đối xứng hàm số mũ và hàm số logarit qua đường phân giác y = x">
            <line x1="16" y1="135" x2="384" y2="135" stroke="#243447" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="200" y1="15" x2="200" y2="250" stroke="#243447" strokeOpacity="0.4" strokeWidth="2" />
            {/* Mirror line y = x */}
            <line x1={toX(-4.5)} y1={toY(-4.5)} x2={toX(5)} y2={toY(5)} stroke="#C99A43" strokeWidth="2" strokeDasharray="5 4" />
            <polyline points={expPts} fill="none" stroke="#426B57" strokeWidth="3.2" />
            <polyline points={logPts} fill="none" stroke="#8C3B47" strokeWidth="3.2" />
            {inBounds && (
              <>
                <line x1={toX(expT)} y1={toY(py)} x2={toX(py)} y2={toY(expT)} stroke="#C99A43" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx={toX(expT)} cy={toY(py)} r="6" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
                <circle cx={toX(py)} cy={toY(expT)} r="6" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
              </>
            )}
            <text x="18" y="26" fontSize="11" fontWeight="bold" fill="#426B57">━ y = aˣ (Hàm mũ)</text>
            <text x="142" y="26" fontSize="11" fontWeight="bold" fill="#8C3B47">━ y = logₐ(x)</text>
            <text x="242" y="26" fontSize="10.5" fontFamily="monospace" fontWeight="bold" fill="#C99A43">--- y = x</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Cơ số a (a > 0, a ≠ 1)" symbol="a" value={expBase} min={0.3} max={3.5} step={0.1} onChange={setExpBase} />
          <ParameterSlider label="Điểm khảo sát t" symbol="t" value={expT} min={-2} max={2.5} step={0.25} onChange={setExpT} />
          <AcademyCard className="p-4 space-y-1.5 font-mono text-sm">
            <MathFormula latex="y = a^x \iff x = \log_a(y)" displayMode />
            <div>Trên hàm mũ: <strong className="text-[#426B57]">({expT.toFixed(2)}, {py.toFixed(2)})</strong></div>
            <div>Điểm đối xứng trên logarit: <strong className="text-[#8C3B47]">({py.toFixed(2)}, {expT.toFixed(2)})</strong></div>
            <div className="text-xs font-sans text-[#4A433B]">
              {a > 1 ? "Vì a > 1 nên cả hai hàm đều ĐỒNG BIẾN và đối xứng gương qua đường thẳng y = x." : "Vì 0 < a < 1 nên cả hai hàm đều NGHỊCH BIẾN và vẫn đối xứng qua y = x!"}
            </div>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isLimits) {
    const x0 = limCase === "sinc" ? 0 : 1;
    const L = limCase === "sinc" ? 1 : 2;
    const fn = (x: number) => (limCase === "sinc" ? (Math.abs(x) < 1e-6 ? 1 : Math.sin(x) / x) : x + 1);
    const span = 3.2 / limZoom;
    const delta = span * 0.22;
    const toX = (x: number) => 210 + ((x - x0) / span) * 170;
    const toY = (y: number) => 125 - ((y - L) / (span * 0.65)) * 88;
    const curvePts = Array.from({ length: 81 })
      .map((_, i) => {
        const x = x0 - span + (i / 80) * (2 * span);
        return `${toX(x).toFixed(1)},${Math.max(16, Math.min(234, toY(fn(x)))).toFixed(1)}`;
      })
      .join(" ");
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setLimCase("sinc")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${limCase === "sinc" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"}`}
          >
            lim (sin x / x) khi x → 0 = 1
          </button>
          <button
            type="button"
            onClick={() => setLimCase("hole")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${limCase === "hole" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"}`}
          >
            lim ((x² − 1)/(x − 1)) khi x → 1 = 2
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-3">
            <svg viewBox="0 0 420 250" className="w-full h-auto block" role="img" aria-label="Phóng to lân cận giới hạn hàm số tại điểm gián đoạn khử được">
              {/* Target limit horizontal & vertical crosshairs */}
              <line x1="20" y1="125" x2="400" y2="125" stroke="#C99A43" strokeDasharray="5 4" strokeWidth="1.8" />
              <line x1="210" y1="16" x2="210" y2="234" stroke="#243447" strokeOpacity="0.3" strokeDasharray="4 4" />
              <polyline points={curvePts} fill="none" stroke="#243447" strokeWidth="3.2" />
              {/* Left & right approaching points */}
              <circle cx={toX(x0 - delta)} cy={toY(fn(x0 - delta))} r="5.5" fill="#426B57" />
              <circle cx={toX(x0 + delta)} cy={toY(fn(x0 + delta))} r="5.5" fill="#8C3B47" />
              {/* Hollow discontinuity hole right at (x0, L) */}
              <circle cx="210" cy="125" r="7" fill="#FFFDF7" stroke="#8C3B47" strokeWidth="3" />
              <text x="224" y="114" fontSize="11.5" fontFamily="monospace" fontWeight="bold" fill="#8C3B47">Lỗ khuyết ({x0}, {L})</text>
              <text x="210" y="24" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#426B57">
                Độ phóng đại kính lúp: {limZoom}× · Khoảng lân cận δ = ±{delta.toFixed(4)}
              </text>
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <ParameterSlider label="Độ phóng đại vào điểm x₀" symbol="×" value={limZoom} min={1} max={40} step={1} unit="×" onChange={setLimZoom} />
            <AcademyCard className="p-4 space-y-2 font-mono text-xs sm:text-sm">
              <MathFormula latex={limCase === "sinc" ? "\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1" : "\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1} = 2"} displayMode />
              <div>Giới hạn trái f({(x0 - delta).toFixed(4)}): <strong className="text-[#426B57]">{fn(x0 - delta).toFixed(6)}</strong></div>
              <div>Giới hạn phải f({(x0 + delta).toFixed(4)}): <strong className="text-[#8C3B47]">{fn(x0 + delta).toFixed(6)}</strong></div>
              <p className="text-xs font-sans text-[#4A433B]">
                Dù hàm không xác định ngay tại x = {x0} (dạng 0/0), khi phóng to càng sát x₀ cả hai nhánh trái và phải đều hội tụ về đúng giá trị L = {L}!
              </p>
            </AcademyCard>
          </div>
        </div>
      </div>
    );
  }

  if (isStats) {
    const baseData = [4, 5, 5, 6, 7, 7, 8, outlierVal];
    const sorted = [...baseData].sort((a, b) => a - b);
    const mean = sorted.reduce((s, v) => s + v, 0) / sorted.length;
    const median = (sorted[3] + sorted[4]) / 2;
    const q1 = (sorted[1] + sorted[2]) / 2;
    const q3 = (sorted[5] + sorted[6]) / 2;
    const stdDev = Math.sqrt(sorted.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / sorted.length);
    const toX = (v: number) => 36 + (v / 30) * 340;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-4">
          <svg viewBox="0 0 410 225" className="w-full h-auto block" role="img" aria-label="Biểu đồ hộp Box Plot và ảnh hưởng của giá trị ngoại lai đến trung bình">
            {/* Number axis 0..30 */}
            <line x1="36" y1="168" x2="376" y2="168" stroke="#243447" strokeWidth="2.5" />
            {[0, 5, 10, 15, 20, 25, 30].map((v) => (
              <g key={v}>
                <line x1={toX(v)} y1="163" x2={toX(v)} y2="174" stroke="#243447" strokeWidth="1.5" />
                <text x={toX(v)} y="190" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#243447">{v}</text>
              </g>
            ))}
            {/* Whiskers & IQR Box (Q1 to Q3) */}
            <line x1={toX(sorted[0])} y1="86" x2={toX(q1)} y2="86" stroke="#243447" strokeWidth="2.5" />
            <line x1={toX(q3)} y1="86" x2={toX(sorted[sorted.length - 1])} y2="86" stroke="#243447" strokeWidth="2.5" />
            <rect x={toX(q1)} y="58" width={Math.max(8, toX(q3) - toX(q1))} height="56" rx="6" fill="#A9D9EE" fillOpacity="0.6" stroke="#243447" strokeWidth="2.5" />
            {/* Median line */}
            <line x1={toX(median)} y1="54" x2={toX(median)} y2="118" stroke="#426B57" strokeWidth="4" />
            <text x={toX(median)} y="46" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="bold" fill="#426B57">Trung vị {median.toFixed(1)}</text>
            {/* Mean diamond marker */}
            <polygon points={`${toX(mean)},122 ${toX(mean) + 7},130 ${toX(mean)},138 ${toX(mean) - 7},130`} fill="#8C3B47" />
            <text x={toX(mean)} y="152" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="bold" fill="#8C3B47">TB x̄={mean.toFixed(1)}</text>
            {/* Data dots including draggable outlier */}
            {baseData.map((v, i) => (
              <circle key={i} cx={toX(v)} cy={i === baseData.length - 1 ? 86 : 168} r={i === baseData.length - 1 ? 7.5 : 4.5} fill={i === baseData.length - 1 ? "#8C3B47" : "#C99A43"} stroke="#FFF8E7" strokeWidth="1.5" />
            ))}
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Kéo giá trị thứ 8 (Tạo điểm ngoại lai!)" value={outlierVal} min={4} max={28} step={1} onChange={setOutlierVal} />
          <AcademyCard className="p-4 space-y-1.5 font-mono text-sm">
            <div>Mẫu số liệu: <strong>[{sorted.join(", ")}]</strong></div>
            <div className="text-[#8C3B47]">Trung bình cộng x̄ = <strong>{mean.toFixed(2)}</strong></div>
            <div className="text-[#426B57]">Trung vị M_e = <strong>{median.toFixed(2)}</strong> (IQR = {(q3 - q1).toFixed(2)})</div>
            <div>Độ lệch chuẩn σ = <strong>{stdDev.toFixed(2)}</strong></div>
            <p className="text-xs font-sans text-[#4A433B] pt-1">
              Kéo giá trị thứ 8 lên 28 để thấy Trung bình cộng bị kéo lệch mạnh, còn Trung vị (đường xanh lá) gần như bất biến trước giá trị ngoại lai!
            </p>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isRatio) {
    const yVal = propMode === "direct" ? (propK / 4) * propX : propK / Math.max(0.5, propX);
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setPropMode("direct")} className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${propMode === "direct" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"}`}>
            Tỉ lệ thuận (y = k·x)
          </button>
          <button type="button" onClick={() => setPropMode("inverse")} className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${propMode === "inverse" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"}`}>
            Tỉ lệ nghịch (x · y = a không đổi)
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-4">
            <svg viewBox="0 0 380 220" className="w-full h-auto block" role="img" aria-label="Trực quan đại lượng tỉ lệ thuận và tỉ lệ nghịch">
              {propMode === "direct" ? (
                <>
                  <text x="20" y="34" fontSize="12" fontWeight="bold" fill="#243447">Thanh x = {propX}</text>
                  <rect x="20" y="46" width={Math.min(320, propX * 40)} height="32" rx="8" fill="#426B57" />
                  <text x="20" y="114" fontSize="12" fontWeight="bold" fill="#8C3B47">Thanh y = {(propK / 4).toFixed(1)} · x = {yVal.toFixed(1)}</text>
                  <rect x="20" y="126" width={Math.min(340, yVal * 12)} height="32" rx="8" fill="#C99A43" />
                  <text x="190" y="196" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fill="#243447">
                    Tỉ số y / x = {(yVal / propX).toFixed(2)} luôn không đổi!
                  </text>
                </>
              ) : (
                <>
                  <rect x="60" y={185 - Math.min(140, yVal * 14)} width={Math.min(240, propX * 32)} height={Math.min(140, yVal * 14)} rx="6" fill="#A9D9EE" fillOpacity="0.65" stroke="#243447" strokeWidth="2.8" />
                  <text x={60 + Math.min(240, propX * 32) / 2} y={185 - Math.min(140, yVal * 14) / 2} textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="bold" fill="#243447">
                    Diện tích x·y = {propK}
                  </text>
                  <text x="190" y="210" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#8C3B47">
                    Chiều rộng x = {propX} tăng → Chiều cao y = {yVal.toFixed(2)} giảm tương ứng!
                  </text>
                </>
              )}
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <ParameterSlider label="Giá trị đại lượng x" symbol="x" value={propX} min={1} max={8} step={0.5} onChange={setPropX} />
            <ParameterSlider label={propMode === "direct" ? "Hệ số tỉ lệ (4k)" : "Tích không đổi a = x·y"} value={propK} min={4} max={24} step={2} onChange={setPropK} />
            <AcademyCard className="p-4 font-mono text-sm">
              <MathFormula latex={propMode === "direct" ? "\\frac{y_1}{x_1} = \\frac{y_2}{x_2} = k" : "x_1 y_1 = x_2 y_2 = a"} displayMode />
              <div className="mt-2">x = <strong>{propX}</strong> ⇒ y = <strong className="text-[#426B57]">{yVal.toFixed(2)}</strong></div>
            </AcademyCard>
          </div>
        </div>
      </div>
    );
  }

  if (isPercent) {
    const partAmount = (pctBase * pctVal) / 100;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-6 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-4 space-y-3">
          <div className="grid grid-cols-10 gap-1 max-w-[260px] mx-auto" aria-label={`Lưới 100 ô biểu diễn ${pctVal}%`}>
            {Array.from({ length: 100 }).map((_, i) => (
              <div key={i} className={`aspect-square rounded-[3px] border border-[#243447]/20 ${i < pctVal ? "bg-[#426B57]" : "bg-[#F4E4C1]/65"}`} />
            ))}
          </div>
          <div className="text-center font-mono text-sm font-bold text-[#243447]">
            {pctVal} / 100 ô = {pctVal}% = {(pctVal / 100).toFixed(2)}
          </div>
        </div>
        <div className="lg:col-span-6 space-y-3">
          <ParameterSlider label="Tỉ lệ phần trăm p%" symbol="%" value={pctVal} min={0} max={100} step={1} unit="%" onChange={setPctVal} />
          <ParameterSlider label="Giá trị gốc (100%)" value={pctBase} min={50} max={1000} step={10} onChange={setPctBase} />
          <AcademyCard className="p-4 space-y-1.5 font-mono text-sm">
            <div>{pctVal}% của {pctBase} = <strong className="text-[#426B57]">{partAmount.toFixed(1)}</strong></div>
            <div>Nếu TĂNG {pctVal}%: <strong>{(pctBase + partAmount).toFixed(1)}</strong></div>
            <div>Nếu GIẢM {pctVal}%: <strong className="text-[#8C3B47]">{(pctBase - partAmount).toFixed(1)}</strong></div>
          </AcademyCard>
        </div>
      </div>
    );
  }

  if (isFraction) {
    const gcd = (x: number, y: number): number => (y === 0 ? Math.abs(x) : gcd(y, x % y));
    const g = gcd(num, den);
    const pct = ((num / den) * 100).toFixed(1);
    const sectorPaths = Array.from({ length: den }).map((_, i) => {
      const a0 = (i / den) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((i + 1) / den) * Math.PI * 2 - Math.PI / 2;
      const r = 64;
      const x0 = 80 + r * Math.cos(a0), y0 = 80 + r * Math.sin(a0);
      const x1 = 80 + r * Math.cos(a1), y1 = 80 + r * Math.sin(a1);
      const large = 1 / den > 0.5 ? 1 : 0;
      return {
        d: den === 1 ? "" : `M 80 80 L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`,
        filled: i < num,
      };
    });
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-6 rounded-2xl border border-[#C99A43]/55 bg-[#FFFDF7] p-5 space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
            <svg viewBox="0 0 160 160" className="w-36 h-36 shrink-0" role="img" aria-label={`Biểu đồ hình tròn phân số ${num}/${den}`}>
              {den === 1 ? (
                <circle cx="80" cy="80" r="64" fill={num >= 1 ? "#426B57" : "#F4E4C1"} stroke="#243447" strokeWidth="2.5" />
              ) : (
                sectorPaths.map((s, i) => (
                  <path key={i} d={s.d} fill={s.filled ? "#426B57" : "#F4E4C1"} stroke="#243447" strokeWidth="2" />
                ))
              )}
            </svg>
            <div className="w-full space-y-2">
              <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${Math.min(12, den)}, minmax(0, 1fr))` }}>
                {Array.from({ length: den }).map((_, i) => (
                  <div key={i} className={`h-10 rounded-md border-2 border-[#243447] ${i < num ? "bg-[#426B57]" : "bg-[#F4E4C1]/60"}`} />
                ))}
              </div>
              <div className="text-center font-mono text-sm text-[#243447]">
                {num}/{den} = Tối giản <strong>{num / g}/{den / g}</strong> = <strong>{(num / den).toFixed(3)}</strong> ({pct}%)
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 space-y-3">
          <ParameterSlider label="Tử số (phần được tô)" value={num} min={0} max={den} step={1} onChange={setNum} />
          <ParameterSlider label="Mẫu số (tổng số phần bằng nhau)" value={den} min={1} max={12} step={1} onChange={(v) => { setDen(v); if (num > v) setNum(v); }} />
        </div>
      </div>
    );
  }

  if (isSeq) {
    const isGeo = slug === "geometric-sequence";
    const terms = Array.from({ length: termsN }).map((_, i) =>
      isGeo ? Number((u1 * Math.pow(stepVal, i)).toFixed(2)) : Number((u1 + i * stepVal).toFixed(2))
    );
    const sum = terms.reduce((s, x) => s + x, 0);
    const maxAbs = Math.max(1, ...terms.map((x) => Math.abs(x)));
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ParameterSlider label="Số hạng đầu u₁" value={u1} min={1} max={10} step={1} onChange={setU1} />
          <ParameterSlider label={isGeo ? "Công bội q" : "Công sai d"} value={stepVal} min={isGeo ? 0.5 : -5} max={isGeo ? 3 : 8} step={0.5} onChange={setStepVal} />
          <ParameterSlider label="Số số hạng n" value={termsN} min={3} max={10} step={1} onChange={setTermsN} />
        </div>
        <div className="flex items-end gap-2 h-44 rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/50 p-4">
          {terms.map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
              <span className="text-[10px] font-mono text-[#74513C]">{val}</span>
              <div className="w-full rounded-t-lg bg-[#C99A43]" style={{ height: `${Math.max(12, (Math.abs(val) / maxAbs) * 85)}%` }} />
              <span className="text-xs font-mono font-bold text-[#243447]">u{i + 1}</span>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-[#F4E4C1]/55 p-3 font-mono text-sm">
          Tổng S_{termsN} = <strong>{sum.toFixed(2)}</strong> · Số hạng cuối u_{termsN} = <strong>{terms[terms.length - 1]}</strong>
        </div>
      </div>
    );
  }

  // Calculus / Functions fallback with topic-matched preloaded safe mathjs expression
  const exprMap: Record<string, string> = {
    "linear-equation": "2*x - 4",
    "system-of-equations": "1.5*x - 1",
    "linear-function": "2*x + 1",
    "exponential-function": "1.5^x",
    "logarithm-function": "log(x + 8.5)",
    "limits-explorer": "sin(x) / (x + 0.001)",
    "derivative-explorer": "0.2*x^3 - 1.5*x",
    "tangent-line": "0.35*x^2 - 2",
    "integral-riemann": "0.25*x^2 + 1",
    "area-under-curve": "3 - 0.15*x^2",
  };
  return <QuadraticGraphSim onTelemetry={onTelemetry} initialCustomExpr={exprMap[slug] ?? "0.3*x^2 - 2"} />;
}

/* ============================================================================
 * BIO01–BIO15 — Interactive Biology Hotspot & Mendelian Punnett Simulator
 * ==========================================================================*/
export function BiologyModelSim({ slug }: { slug: string }) {
  const model = getBiologyModel(slug);
  const [selectedSpotId, setSelectedSpotId] = useState(model.hotspots[0]?.id ?? "");
  const [controlVal, setControlVal] = useState(model.interactiveControl?.defaultValue ?? 70);
  const [p1, setP1] = useState<"AA" | "Aa" | "aa">("Aa");
  const [p2, setP2] = useState<"AA" | "Aa" | "aa">("Aa");
  const [dnaSeq, setDnaSeq] = useState<string[]>(["T", "A", "C", "A", "A", "A", "C", "C", "G"]);

  const spot = model.hotspots.find((h) => h.id === selectedSpotId) ?? model.hotspots[0];

  if (slug === "basic-genetics") {
    const transcribe: Record<string, string> = { A: "U", T: "A", G: "C", C: "G" };
    const codonTable: Record<string, string> = {
      AUG: "Met (Mở đầu)", UUU: "Phe", UUC: "Phe", UUA: "Leu", UUG: "Leu",
      GGC: "Gly", GGU: "Gly", GGA: "Gly", GGG: "Gly",
      AAA: "Lys", AAG: "Lys", CCC: "Pro", CCU: "Pro", CCA: "Pro", CCG: "Pro",
      GAA: "Glu", GAG: "Glu", UAA: "KẾT THÚC", UAG: "KẾT THÚC", UGA: "KẾT THÚC",
    };
    const mrna = dnaSeq.map((b) => transcribe[b] ?? "U");
    const codons = [mrna.slice(0, 3).join(""), mrna.slice(3, 6).join(""), mrna.slice(6, 9).join("")];
    const aminoAcids = codons.map((c) => codonTable[c] ?? `aa(${c})`);
    const cycleBase = (idx: number) => {
      const order = ["A", "T", "G", "C"];
      setDnaSeq((prev) => prev.map((b, i) => (i === idx ? order[(order.indexOf(b) + 1) % 4] : b)));
    };
    const baseColor = (b: string) => (b === "A" ? "#426B57" : b === "T" || b === "U" ? "#8C3B47" : b === "G" ? "#C99A43" : "#3B74B8");

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { label: "Chuỗi chuẩn (Met–Phe–Gly)", seq: ["T", "A", "C", "A", "A", "A", "C", "C", "G"] },
            { label: "Đột biến thay 1 cặp (Met–Lys–Pro)", seq: ["T", "A", "C", "T", "T", "T", "G", "G", "G"] },
            { label: "Đột biến vô nghĩa (Mã Kết thúc sớm)", seq: ["T", "A", "C", "A", "T", "T", "C", "C", "G"] },
          ].map((pr) => (
            <button
              key={pr.label}
              type="button"
              onClick={() => setDnaSeq(pr.seq)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#C99A43]/60 bg-[#FFF8E7] text-[#243447] hover:bg-[#F4E4C1] cursor-pointer"
            >
              {pr.label}
            </button>
          ))}
        </div>
        <div className="rounded-2xl border border-[#426B57]/55 bg-[#1B2838] p-4">
          <svg viewBox="0 0 460 220" className="w-full h-auto block" role="img" aria-label="Học thuyết trung tâm: Phiên mã DNA sang mRNA và Dịch mã tạo chuỗi Protein">
            <text x="16" y="34" fill="#A9D9EE" fontSize="11" fontFamily="monospace" fontWeight="bold">Mạch gốc DNA (3&apos;→5&apos;):</text>
            <text x="16" y="106" fill="#F6CD91" fontSize="11" fontFamily="monospace" fontWeight="bold">Phiên mã mRNA (5&apos;→3&apos;):</text>
            <text x="16" y="178" fill="#B8D8B2" fontSize="11" fontFamily="monospace" fontWeight="bold">Dịch mã Protein (Axit amin):</text>
            {dnaSeq.map((b, i) => {
              const bx = 42 + i * 44 + Math.floor(i / 3) * 14;
              return (
                <g key={i} onClick={() => cycleBase(i)} className="cursor-pointer">
                  <rect x={bx} y="44" width="34" height="32" rx="7" fill={baseColor(b)} stroke="#FFF8E7" strokeWidth="1.6" />
                  <text x={bx + 17} y="65" textAnchor="middle" fill="#FFF8E7" fontSize="13" fontFamily="monospace" fontWeight="bold">{b}</text>
                  <line x1={bx + 17} y1="76" x2={bx + 17} y2="114" stroke="#F4E4C1" strokeOpacity="0.45" strokeDasharray="3 2" />
                  <rect x={bx} y="114" width="34" height="32" rx="7" fill={baseColor(mrna[i])} stroke="#F6CD91" strokeWidth="1.6" />
                  <text x={bx + 17} y="135" textAnchor="middle" fill="#FFF8E7" fontSize="13" fontFamily="monospace" fontWeight="bold">{mrna[i]}</text>
                </g>
              );
            })}
            {/* Amino Acid Beads */}
            {aminoAcids.map((aa, ci) => {
              const cx = 104 + ci * 146;
              return (
                <g key={ci}>
                  {ci < 2 && <line x1={cx + 52} y1="196" x2={cx + 94} y2="196" stroke="#C99A43" strokeWidth="3.5" />}
                  <rect x={cx - 52} y="182" width="104" height="28" rx="14" fill={aa === "KẾT THÚC" ? "#8C3B47" : "#426B57"} stroke="#FFF8E7" strokeWidth="1.8" />
                  <text x={cx} y="200" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontFamily="monospace" fontWeight="bold">{aa}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="text-xs text-[#5A4636]">
          ✦ Nhấp trực tiếp vào từng ô bazơ nitơ DNA (A, T, G, C) phía trên để tạo đột biến điểm và quan sát bộ ba mã sao mRNA cùng chuỗi axit amin thay đổi ngay lập tức!
        </p>
      </div>
    );
  }

  if (slug === "mendelian-inheritance") {
    const punnett = computeMendelianPunnett(p1, p2);
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="text-sm font-semibold text-[#243447]">
            Kiểu gen Bố (P₁)
            <select value={p1} onChange={(e) => setP1(e.target.value as "AA" | "Aa" | "aa")} className="mt-1 w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 font-mono">
              <option value="AA">AA (Đồng hợp trội — Hạt vàng)</option>
              <option value="Aa">Aa (Dị hợp — Hạt vàng)</option>
              <option value="aa">aa (Đồng hợp lặn — Hạt xanh)</option>
            </select>
          </label>
          <label className="text-sm font-semibold text-[#243447]">
            Kiểu gen Mẹ (P₂)
            <select value={p2} onChange={(e) => setP2(e.target.value as "AA" | "Aa" | "aa")} className="mt-1 w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 font-mono">
              <option value="AA">AA (Đồng hợp trội — Hạt vàng)</option>
              <option value="Aa">Aa (Dị hợp — Hạt vàng)</option>
              <option value="aa">aa (Đồng hợp lặn — Hạt xanh)</option>
            </select>
          </label>
        </div>
        <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto text-center font-mono">
          <div className="p-3 font-bold text-[#74513C]">P₁ \ P₂</div>
          <div className="p-3 rounded-xl bg-[#243447] text-[#FFF8E7] font-bold">{p2[0]}</div>
          <div className="p-3 rounded-xl bg-[#243447] text-[#FFF8E7] font-bold">{p2[1]}</div>
          <div className="p-3 rounded-xl bg-[#243447] text-[#FFF8E7] font-bold">{p1[0]}</div>
          <div className="p-3 rounded-xl bg-[#F6CD91]/60 border border-[#C99A43] font-bold text-lg">{punnett.grid[0][0]}</div>
          <div className="p-3 rounded-xl bg-[#F6CD91]/60 border border-[#C99A43] font-bold text-lg">{punnett.grid[0][1]}</div>
          <div className="p-3 rounded-xl bg-[#243447] text-[#FFF8E7] font-bold">{p1[1]}</div>
          <div className="p-3 rounded-xl bg-[#F6CD91]/60 border border-[#C99A43] font-bold text-lg">{punnett.grid[1][0]}</div>
          <div className="p-3 rounded-xl bg-[#B8D8B2]/70 border border-[#426B57] font-bold text-lg">{punnett.grid[1][1]}</div>
        </div>
        <div className="rounded-xl bg-[#FFFDF7] border border-[#426B57]/50 p-4 text-center">
          <div className="font-serif font-bold text-lg text-[#243447]">Tỉ lệ kiểu hình đời con F₁: {punnett.phenotypeSummaryVi}</div>
          <div className="font-mono text-xs text-[#5A4636] mt-1">
            Kiểu gen: AA ({punnett.genotypeRatios.AA * 25}%) · Aa ({punnett.genotypeRatios.Aa * 25}%) · aa ({punnett.genotypeRatios.aa * 25}%)
          </div>
        </div>
      </div>
    );
  }

  const renderBiologyCanvas = () => {
    if (slug === "dna-structure") {
      const pairs = [
        { x: 96, top: "A", bot: "T", bonds: 2, y1: 68, y2: 192 },
        { x: 132, top: "G", bot: "X", bonds: 3, y1: 96, y2: 164 },
        { x: 168, top: "T", bot: "A", bonds: 2, y1: 112, y2: 148 },
        { x: 204, top: "X", bot: "G", bonds: 3, y1: 60, y2: 200 },
        { x: 240, top: "A", bot: "T", bonds: 2, y1: 92, y2: 168 },
        { x: 276, top: "G", bot: "X", bonds: 3, y1: 112, y2: 148 },
        { x: 310, top: "T", bot: "A", bonds: 2, y1: 72, y2: 188 },
      ];
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          <path d="M 66 44 C 126 44, 140 216, 204 216 C 268 216, 282 44, 342 44" fill="none" stroke="#243447" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M 66 216 C 126 216, 140 44, 204 44 C 268 44, 282 216, 342 216" fill="none" stroke="#426B57" strokeWidth="6.5" strokeLinecap="round" />
          <text x="52" y="48" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#243447">5&apos;</text>
          <text x="348" y="48" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#243447">3&apos;</text>
          <text x="52" y="220" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#426B57">3&apos;</text>
          <text x="348" y="220" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#426B57">5&apos;</text>
          {pairs.map((bp) => {
            const mid = (bp.y1 + bp.y2) / 2;
            const col = bp.bonds === 2 ? "#C99A43" : "#8C3B47";
            return (
              <g key={bp.x}>
                <line x1={bp.x} y1={bp.y1} x2={bp.x} y2={mid - 6} stroke={col} strokeWidth="5" strokeLinecap="round" />
                <line x1={bp.x} y1={mid + 6} x2={bp.x} y2={bp.y2} stroke={col} strokeWidth="5" strokeLinecap="round" />
                {/* Hydrogen bond dots (2 for A-T, 3 for G-X) */}
                {Array.from({ length: bp.bonds }).map((_, bi) => (
                  <circle key={bi} cx={bp.x - (bp.bonds - 1) * 3.5 + bi * 7} cy={mid} r="2.2" fill="#243447" />
                ))}
                <text x={bp.x} y={bp.y1 - 6} textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#243447">{bp.top}</text>
                <text x={bp.x} y={bp.y2 + 14} textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#426B57">{bp.bot}</text>
              </g>
            );
          })}
        </svg>
      );
    }
    if (slug === "photosynthesis") {
      const rate = Math.round(controlVal * 0.28);
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          <circle cx="62" cy="48" r="24" fill="#F6CD91" stroke="#C99A43" strokeWidth="3" />
          <line x1="88" y1="68" x2="155" y2="110" stroke="#F6CD91" strokeWidth="3.5" strokeDasharray="6 6" className="animate-dash-flow" />
          <line x1="76" y1="78" x2="132" y2="128" stroke="#F6CD91" strokeWidth="2.5" strokeDasharray="5 5" className="animate-dash-flow" />
          <path d="M 90 190 Q 150 45 330 85 Q 290 225 90 190 Z" fill="#B8D8B2" stroke="#355E3B" strokeWidth="4" />
          <path d="M 95 188 Q 200 135 318 90" fill="none" stroke="#355E3B" strokeWidth="3" />
          <text x="64" y="218" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#243447">CO₂ + H₂O vào khí khổng</text>
          <text x="236" y="42" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#2E5240">Tạo đường: ~{rate} mg/dm²·h</text>
          {controlVal > 10 && [0, 1, 2, 3, 4].map((b) => (
            <circle key={b} cx={196 + b * 24} cy={92 - (b % 3) * 14} r="5.5" fill="#A9D9EE" stroke="#3B74B8" strokeWidth="1.2" className="animate-bubble-rise" style={{ animationDelay: `${b * 0.35}s` }} />
          ))}
        </svg>
      );
    }
    if (slug === "human-circulatory") {
      const bpm = Math.round(controlVal || 72);
      const cardiacOut = (bpm * 0.07).toFixed(1);
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          <ellipse cx="200" cy="56" rx="76" ry="28" fill="#A9D9EE" fillOpacity="0.45" stroke="#3B74B8" strokeWidth="3" />
          <text x="200" y="60" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="bold" fill="#243447">Phổi (Trao đổi O₂ / CO₂)</text>
          <ellipse cx="200" cy="206" rx="102" ry="24" fill="#F4E4C1" stroke="#C99A43" strokeWidth="3" />
          <text x="200" y="210" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="bold" fill="#74513C">Mô &amp; Cơ quan cơ thể</text>
          <path d="M 164 132 C 88 132, 88 206, 102 206" fill="none" stroke="#D94E4E" strokeWidth="7" strokeDasharray="10 12" className="animate-dash-flow" />
          <path d="M 236 132 C 312 132, 312 206, 298 206" fill="none" stroke="#3B74B8" strokeWidth="7" strokeDasharray="10 12" className="animate-dash-flow" />
          <path d="M 185 108 L 185 78 M 215 78 L 215 108" stroke="#8C3B47" strokeWidth="5.5" strokeDasharray="8 10" className="animate-dash-flow" />
          <g className="animate-heartbeat">
            <circle cx="200" cy="130" r="32" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="3" />
            <text x="200" y="128" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="bold" fill="#FFF8E7">TIM</text>
            <text x="200" y="142" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#F6CD91">{bpm} bpm</text>
          </g>
          <text x="200" y="248" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#243447">
            Cung lượng tim ≈ {cardiacOut} L/phút · Đỏ: Máu giàu O₂ · Xanh: Máu giàu CO₂
          </text>
        </svg>
      );
    }
    if (slug === "water-cycle") {
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          <circle cx="72" cy="48" r="22" fill="#F6CD91" stroke="#C99A43" strokeWidth="2.5" />
          <ellipse cx="205" cy="56" rx="64" ry="26" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <text x="205" y="60" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#243447">Ngưng tụ mây</text>
          <polygon points="240,225 320,105 385,225" fill="#74513C" fillOpacity="0.68" />
          <rect x="20" y="185" width="230" height="50" rx="10" fill="#5CA4C9" fillOpacity="0.72" />
          <text x="125" y="214" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="bold" fill="#FFF8E7">Đại dương &amp; Hồ</text>
          {[268, 288, 308, 328].map((x) => (
            <line key={x} x1={x} y1="84" x2={x - 10} y2="128" stroke="#3B74B8" strokeWidth="2.8" strokeDasharray="6 8" className="animate-dash-flow" />
          ))}
          <path d="M 95 178 Q 105 125 148 82" fill="none" stroke="#A9D9EE" strokeWidth="3.5" strokeDasharray="6 8" className="animate-dash-flow" />
          <path d="M 125 178 Q 135 125 176 82" fill="none" stroke="#A9D9EE" strokeWidth="2.5" strokeDasharray="6 8" className="animate-dash-flow" />
          <text x="86" y="128" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#243447">Bốc hơi ({controlVal}°C)</text>
        </svg>
      );
    }
    if (slug === "human-digestive") {
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          <ellipse cx="200" cy="40" rx="28" ry="12" fill="#F3B8B8" stroke="#8C3B47" strokeWidth="2.5" />
          <line x1="200" y1="52" x2="200" y2="96" stroke="#C97A7A" strokeWidth="10" strokeLinecap="round" />
          <path d="M 196 92 C 155 92, 148 136, 184 142 C 216 146, 224 126, 212 108" fill="#E07A7A" stroke="#8C3B47" strokeWidth="3" />
          <path d="M 122 222 L 122 152 Q 122 140 138 140 L 266 140 Q 282 140 282 152 L 282 216 Q 282 226 266 226 L 238 226" fill="none" stroke="#8D6E63" strokeWidth="14" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M 188 146 C 148 156, 252 162, 152 178 C 254 188, 150 202, 246 212" fill="none" stroke="#426B57" strokeWidth="8" strokeLinecap="round" />
          {/* Enzyme annotations */}
          <text x="242" y="42" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#74513C">Amylase (Tinh bột)</text>
          <text x="64" y="114" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#8C3B47">HCl + Pepsin</text>
          <text x="294" y="182" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#426B57">Lông ruột</text>
        </svg>
      );
    }
    if (slug === "human-respiratory") {
      const expand = Math.max(0, Math.min(1, (controlVal - 10) / 30)) * 7;
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          <rect x="191" y="24" width="18" height="66" rx="6" fill="#A9D9EE" stroke="#243447" strokeWidth="2.5" />
          {[36, 48, 60, 72].map((y) => (
            <line key={y} x1="191" y1={y} x2="209" y2={y} stroke="#243447" strokeWidth="2" />
          ))}
          <line x1="200" y1="88" x2="152" y2="122" stroke="#3B74B8" strokeWidth="7" strokeLinecap="round" />
          <line x1="200" y1="88" x2="248" y2="122" stroke="#3B74B8" strokeWidth="7" strokeLinecap="round" />
          <path d={`M 184 94 C ${118 - expand} 94, ${96 - expand} 186, 156 190 L 184 180 Z`} fill="#F3B8B8" fillOpacity="0.72" stroke="#8C3B47" strokeWidth="3" />
          <path d={`M 216 94 C ${282 + expand} 94, ${304 + expand} 186, 244 190 L 216 180 Z`} fill="#F3B8B8" fillOpacity="0.72" stroke="#8C3B47" strokeWidth="3" />
          {[132, 144, 156, 244, 256, 268].map((ax, i) => (
            <circle key={ax} cx={ax} cy={142 + (i % 2) * 16} r="7" fill="#FFF8E7" stroke="#D96B43" strokeWidth="2" />
          ))}
          {/* O2 in & CO2 out diffusion markers */}
          <text x="58" y="88" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#8C3B47">O₂ → vào máu</text>
          <text x="292" y="88" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#3B74B8">CO₂ ← thở ra</text>
          <path d={`M 106 212 Q 200 ${186 + expand * 1.4} 294 212`} fill="none" stroke="#8C3B47" strokeWidth="7" strokeLinecap="round" />
          <text x="200" y="242" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#243447">
            Thông khí phổi: ~{(controlVal * 0.5).toFixed(1)} L/phút ({controlVal} nhịp/phút)
          </text>
        </svg>
      );
    }
    if (slug === "nervous-system") {
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          <ellipse cx="200" cy="68" rx="54" ry="34" fill="#C9B6E4" stroke="#6D5694" strokeWidth="3.5" />
          <path d="M 168 62 Q 186 48 200 66 Q 214 48 232 62" fill="none" stroke="#6D5694" strokeWidth="2.5" />
          {/* Sensory (ascending) & Motor (descending) reflex arc paths */}
          <path d="M 76 164 Q 88 76 146 68" fill="none" stroke="#C99A43" strokeWidth="4.5" strokeDasharray="8 8" className="animate-dash-flow" />
          <path d="M 254 68 Q 312 76 324 168" fill="none" stroke="#426B57" strokeWidth="4.5" strokeDasharray="8 8" className="animate-dash-flow" />
          <circle cx="98" cy="112" r="5" fill="#F6CD91" stroke="#74513C" strokeWidth="1.5" />
          <circle cx="302" cy="112" r="5" fill="#B8D8B2" stroke="#426B57" strokeWidth="1.5" />
          <text x="58" y="96" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#74513C">Hướng tâm →</text>
          <text x="278" y="96" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#426B57">→ Ly tâm</text>
          <circle cx="76" cy="172" r="24" fill="#F6CD91" stroke="#74513C" strokeWidth="2.5" />
          <rect x="298" y="156" width="56" height="34" rx="10" fill="#B8D8B2" stroke="#426B57" strokeWidth="2.5" />
          <circle cx="268" cy="136" r="14" fill="#A9D9EE" stroke="#3B74B8" strokeWidth="2.5" />
        </svg>
      );
    }
    if (slug === "cellular-respiration") {
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          {/* Outer Mitochondrion membrane */}
          <rect x="92" y="54" width="268" height="148" rx="68" fill="#F6CD91" fillOpacity="0.45" stroke="#8C3B47" strokeWidth="4.5" />
          {/* Inner folded cristae */}
          <path d="M 122 128 Q 138 78 164 114 Q 186 150 206 94 Q 228 158 254 96 Q 278 158 304 102 Q 324 146 336 128" fill="none" stroke="#D96B43" strokeWidth="5" strokeLinecap="round" />
          {/* Glycolysis outside -> Krebs -> ETC */}
          <circle cx="56" cy="130" r="26" fill="#C99A43" fillOpacity="0.45" stroke="#74513C" strokeWidth="2.5" />
          <line x1="84" y1="130" x2="122" y2="130" stroke="#243447" strokeWidth="3" strokeDasharray="4 3" />
        </svg>
      );
    }
    if (slug === "cell-organelles") {
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          <rect x="26" y="34" width="166" height="100" rx="18" fill="#C9B6E4" fillOpacity="0.4" stroke="#6D5694" strokeWidth="3" />
          <rect x="208" y="34" width="166" height="100" rx="18" fill="#A9D9EE" fillOpacity="0.45" stroke="#3B74B8" strokeWidth="3" />
          <rect x="94" y="148" width="212" height="82" rx="18" fill="#F6CD91" fillOpacity="0.45" stroke="#C99A43" strokeWidth="3" />
          <circle cx="72" cy="84" r="18" fill="#7E57C2" fillOpacity="0.55" stroke="#243447" strokeWidth="2" />
          <ellipse cx="136" cy="84" rx="22" ry="11" fill="#D96B43" stroke="#8C3B47" strokeWidth="2" />
          <path d="M 244 74 Q 290 58 336 74 M 244 96 Q 290 80 336 96" fill="none" stroke="#3B74B8" strokeWidth="4" />
          {[140, 170, 200, 230, 260].map((rx) => (
            <circle key={rx} cx={rx} cy="196" r="5" fill="#74513C" />
          ))}
        </svg>
      );
    }
    if (slug === "ecosystems-balance") {
      const cover = Math.max(0.15, controlVal / 100);
      const preyPts = Array.from({ length: 48 })
        .map((_, i) => `${(34 + i * 7.2).toFixed(1)},${(196 - (58 + Math.sin(i * 0.32) * 44) * cover).toFixed(1)}`)
        .join(" ");
      const predPts = Array.from({ length: 48 })
        .map((_, i) => `${(34 + i * 7.2).toFixed(1)},${(196 - (42 + Math.sin(i * 0.32 - 1.1) * 32) * cover).toFixed(1)}`)
        .join(" ");
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          <rect x="26" y="28" width="348" height="202" rx="16" fill="#FFFDF7" stroke="#426B57" strokeWidth="2.5" />
          <line x1="34" y1="208" x2="364" y2="208" stroke="#243447" strokeWidth="2" />
          <polyline points={preyPts} fill="none" stroke="#426B57" strokeWidth="3.5" />
          <polyline points={predPts} fill="none" stroke="#8C3B47" strokeWidth="3.5" strokeDasharray="6 3" />
          <text x="44" y="48" fontSize="11" fontWeight="bold" fill="#426B57">● Quần thể Con mồi (Thỏ)</text>
          <text x="210" y="48" fontSize="11" fontWeight="bold" fill="#8C3B47">--- Vật săn mồi (Cáo)</text>
        </svg>
      );
    }
    if (slug === "food-chains") {
      const e0 = controlVal || 10000;
      const e1 = Math.round(e0 * 0.1);
      const e2 = Math.round(e0 * 0.01);
      const e3 = Math.round(e0 * 0.001);
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label="Tháp năng lượng sinh thái và quy tắc truyền 10%">
          {/* Sun Rays feeding Base */}
          <circle cx="42" cy="40" r="16" fill="#F6CD91" stroke="#C99A43" strokeWidth="2" />
          <line x1="56" y1="54" x2="88" y2="178" stroke="#C99A43" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="4 4" />
          {/* 4 Lindeman Energy Pyramid Tiers */}
          <polygon points="200,26 160,72 240,72" fill="#8C3B47" fillOpacity="0.82" stroke="#FFF8E7" strokeWidth="2" />
          <polygon points="160,72 126,120 274,120 240,72" fill="#C99A43" fillOpacity="0.85" stroke="#FFF8E7" strokeWidth="2" />
          <polygon points="126,120 90,170 310,170 274,120" fill="#749C6F" fillOpacity="0.88" stroke="#FFF8E7" strokeWidth="2" />
          <polygon points="90,170 52,224 348,224 310,170" fill="#426B57" fillOpacity="0.92" stroke="#FFF8E7" strokeWidth="2" />
          {/* Energy Labels */}
          <text x="200" y="61" textAnchor="middle" fill="#FFF8E7" fontSize="9.5" fontFamily="monospace" fontWeight="bold">{e3} kcal</text>
          <text x="200" y="102" textAnchor="middle" fill="#243447" fontSize="10.5" fontFamily="monospace" fontWeight="bold">Bậc 3 · {e2} kcal (1%)</text>
          <text x="200" y="151" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontFamily="monospace" fontWeight="bold">ĐV Ăn cỏ · {e1} kcal (10%)</text>
          <text x="200" y="203" textAnchor="middle" fill="#FFF8E7" fontSize="11.5" fontFamily="monospace" fontWeight="bold">Thực vật · {e0} kcal (100%)</text>
          {/* Heat Dissipation & Decomposer Cycle */}
          <text x="336" y="76" textAnchor="middle" fill="#8C3B47" fontSize="9" fontFamily="monospace" fontWeight="bold">−90% Nhiệt</text>
          <text x="200" y="248" textAnchor="middle" fill="#74513C" fontSize="10" fontFamily="monospace" fontWeight="bold">
            Quy tắc Lindeman: ~10% chuyển lên bậc trên · 90% tỏa nhiệt & hô hấp
          </text>
        </svg>
      );
    }
    if (slug === "plant-cell") {
      return (
        <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
          {/* Rigid Cellulose Cell Wall & inner plasma membrane */}
          <rect x="24" y="20" width="352" height="220" rx="28" fill="#B8D8B2" fillOpacity="0.45" stroke="#355E3B" strokeWidth="9" />
          <rect x="34" y="30" width="332" height="200" rx="22" fill="#EDF7EB" stroke="#426B57" strokeWidth="2.5" strokeDasharray="6 3" />
          {/* Large Central Vacuole */}
          <path d="M 165 72 Q 250 56 306 108 Q 320 176 244 202 Q 160 206 156 142 Z" fill="#A9D9EE" fillOpacity="0.62" stroke="#3B74B8" strokeWidth="2.8" />
          {/* Nucleus pushed to side */}
          <circle cx="110" cy="172" r="34" fill="#C9B6E4" fillOpacity="0.72" stroke="#6D5694" strokeWidth="3" />
          <circle cx="110" cy="172" r="12" fill="#6D5694" fillOpacity="0.6" />
          {/* Chloroplasts with stacked thylakoid grana */}
          {[
            { cx: 104, cy: 78, rot: -15 },
            { cx: 292, cy: 72, rot: 20 },
            { cx: 318, cy: 176, rot: -25 },
          ].map((ch, idx) => (
            <g key={idx} transform={`translate(${ch.cx}, ${ch.cy}) rotate(${ch.rot})`}>
              <ellipse cx="0" cy="0" rx="28" ry="14" fill="#4CAF50" fillOpacity="0.75" stroke="#2E6B38" strokeWidth="2.5" />
              <line x1="-14" y1="-4" x2="-4" y2="-4" stroke="#1E4624" strokeWidth="3" />
              <line x1="-14" y1="2" x2="-4" y2="2" stroke="#1E4624" strokeWidth="3" />
              <line x1="4" y1="-3" x2="14" y2="-3" stroke="#1E4624" strokeWidth="3" />
              <line x1="4" y1="3" x2="14" y2="3" stroke="#1E4624" strokeWidth="3" />
            </g>
          ))}
          {/* Mitochondrion with cristae */}
          <g transform="translate(292, 118) rotate(22)">
            <ellipse cx="0" cy="0" rx="24" ry="11" fill="#F3B8B8" stroke="#8C3B47" strokeWidth="2.2" />
            <path d="M -14 0 Q -8 -6 -2 0 Q 4 6 10 0" fill="none" stroke="#8C3B47" strokeWidth="2" />
          </g>
        </svg>
      );
    }
    /* Detailed Animal Cell SVG with Nucleus, ER, Golgi, Mitochondria & Lysosomes */
    return (
      <svg viewBox="0 0 400 260" className="w-full h-auto block" role="img" aria-label={model.titleVi}>
        <ellipse cx="200" cy="130" rx="166" ry="108" fill="#F4E4C1" fillOpacity="0.6" stroke="#426B57" strokeWidth="5" />
        {/* Rough Endoplasmic Reticulum folds */}
        <path d="M 132 74 Q 168 58 192 78 M 122 92 Q 158 76 184 94 M 118 110 Q 150 96 172 110" fill="none" stroke="#3B74B8" strokeWidth="4.5" strokeLinecap="round" />
        {/* Golgi Apparatus stacked cisternae */}
        <path d="M 248 74 Q 278 64 304 80 M 252 88 Q 278 78 302 92 M 256 102 Q 278 94 298 106" fill="none" stroke="#C99A43" strokeWidth="4.5" strokeLinecap="round" />
        {/* Nucleus + Nucleolus */}
        <circle cx="200" cy="126" r="40" fill="#C9B6E4" fillOpacity="0.72" stroke="#6D5694" strokeWidth="3.2" />
        <circle cx="200" cy="126" r="14" fill="#6D5694" fillOpacity="0.65" />
        {/* Mitochondria with inner cristae */}
        <g transform="translate(112, 162) rotate(-18)">
          <ellipse cx="0" cy="0" rx="28" ry="13" fill="#F3B8B8" stroke="#8C3B47" strokeWidth="2.4" />
          <path d="M -18 0 Q -10 -7 -2 0 Q 6 7 14 0" fill="none" stroke="#8C3B47" strokeWidth="2" />
        </g>
        {/* Lysosome vesicles */}
        <circle cx="272" cy="176" r="16" fill="#E07A7A" fillOpacity="0.75" stroke="#8C3B47" strokeWidth="2.5" />
        <circle cx="268" cy="172" r="3" fill="#FFF8E7" />
        <circle cx="277" cy="180" r="2.5" fill="#FFF8E7" />
      </svg>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
      <div className="lg:col-span-7 relative rounded-2xl border border-[#426B57]/50 bg-gradient-to-br from-[#F1F8EF] to-[#FFF8E7] p-5 min-h-[280px]">
        {renderBiologyCanvas()}
        {model.hotspots.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => setSelectedSpotId(h.id)}
            style={{ left: `${h.xPct}%`, top: `${h.yPct}%`, backgroundColor: h.color }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-xs font-bold text-[#FFF8E7] shadow-md border-2 cursor-pointer transition-transform ${
              spot?.id === h.id ? "border-[#243447] scale-110 z-10" : "border-[#FFF8E7]"
            }`}
          >
            {h.nameVi}
          </button>
        ))}
      </div>

      <div className="lg:col-span-5 space-y-3">
        <AcademyCard className="p-5 space-y-2">
          <div className="text-xs font-semibold text-[#426B57]">{model.categoryVi}</div>
          <h3 className="font-serif text-xl font-bold text-[#243447]">{spot?.nameVi}</h3>
          <p className="text-sm text-[#282622] leading-relaxed">{spot?.functionVi}</p>
          <p className="text-xs text-[#74513C] italic bg-[#FFF8E7] p-2.5 rounded-xl border border-[#C99A43]/35">
            Ví von dễ nhớ: {spot?.analogyVi}
          </p>
        </AcademyCard>
        {model.interactiveControl && (
          <div className="space-y-2">
            <ParameterSlider
              label={model.interactiveControl.labelVi}
              value={controlVal}
              min={model.interactiveControl.min}
              max={model.interactiveControl.max}
              step={5}
              unit={model.interactiveControl.unit}
              onChange={setControlVal}
            />
            <div className="rounded-xl bg-[#426B57]/12 p-3 text-sm text-[#2E5240]">
              {model.interactiveControl.describeEffect(controlVal)}
            </div>
          </div>
        )}
        <div className="rounded-2xl bg-[#FFFDF7] border border-[#426B57]/40 p-3.5 space-y-2">
          <div className="text-xs font-bold text-[#243447]">Danh sách {model.hotspots.length} thành phần trong {model.titleVi}:</div>
          <div className="flex flex-wrap gap-1.5">
            {model.hotspots.map((h) => (
              <button
                key={`pill-${h.id}`}
                type="button"
                onClick={() => setSelectedSpotId(h.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  spot?.id === h.id ? "bg-[#426B57] text-[#FFF8E7] border-[#2E5240]" : "bg-[#F1F8EF] text-[#243447] border-[#426B57]/30"
                }`}
              >
                {h.nameVi}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * AST01–AST10 — Interactive Astronomy Observatory & Orbital Mechanics
 * ==========================================================================*/
export function AstronomyObservatorySim({ slug }: { slug: string }) {
  const [selectedPlanet, setSelectedPlanet] = useState(SOLAR_SYSTEM_PLANETS[2]);
  const [comparePlanetB, setComparePlanetB] = useState(SOLAR_SYSTEM_PLANETS[3]);
  const [scaleMode, setScaleMode] = useState<"educational" | "realistic">("educational");
  const [moonDay, setMoonDay] = useState(() =>
    slug === "solar-eclipse" ? 0 : slug === "lunar-eclipse" ? 14.75 : 14.7
  );
  const [dayOfYear, setDayOfYear] = useState(172); // Summer solstice ~June 21
  const [axialTilt, setAxialTilt] = useState(23.44);
  const [personMass, setPersonMass] = useState(50);
  const [starMass, setStarMass] = useState(1.0);
  const [speedFactor, setSpeedFactor] = useState(1.0);
  const [spinSpeed, setSpinSpeed] = useState(1.5);
  const [utcHour, setUtcHour] = useState(5); // 5:00 UTC = 12:00 trưa tại Hà Nội!
  const [orbit, setOrbit] = useState(() => createInitialOrbit(1.0, 1.0, 1.0));
  const [simDays, setSimDays] = useState(0);

  const isOrbital = slug === "orbital-mechanics-sandbox" || slug === "planetary-orbits";
  const isMoon = slug === "moon-phases" || slug === "solar-eclipse" || slug === "lunar-eclipse";
  const isDayNight = slug === "day-and-night";
  const isSeasons = slug === "earth-seasons";
  const isGravity = slug === "planetary-gravity";
  const isRotation = slug === "planet-rotation";
  const isRevolution = slug === "planet-revolution";

  useEffect(() => {
    setOrbit(createInitialOrbit(1.0, speedFactor, starMass));
  }, [starMass, speedFactor]);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      if (!document.hidden) {
        setSimDays((d) => d + 1.2 * (isRotation || isRevolution ? spinSpeed : 1));
        if (isOrbital) {
          setOrbit((prev) => stepOrbitRK4(prev, starMass, 0.005));
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isOrbital, isRotation, isRevolution, starMass, spinSpeed]);

  if (isDayNight) {
    // North-Pole top-down view: Sunlight arrives from LEFT -> left semicircle is DAY, right semicircle is NIGHT.
    // Earth rotates counter-clockwise: local solar noon (12:00) sits at angle PI (pointing directly at Sun on left).
    const cities = [
      { name: "Hà Nội (UTC+7)", shortName: "Hà Nội", offset: 7, color: "#F6CD91" },
      { name: "London (UTC+0)", shortName: "London", offset: 0, color: "#A9D9EE" },
      { name: "New York (UTC−5)", shortName: "New York", offset: -5, color: "#F3B8B8" },
    ];
    const cityStats = cities.map((c) => {
      const localH = ((utcHour + c.offset) % 24 + 24) % 24;
      // 12:00 -> angle PI (left, facing Sun); 00:00 -> angle 0 (right, midnight); 06:00 -> angle PI/2 (bottom, sunrise); 18:00 -> 3PI/2 (top, sunset)
      const rad = ((localH / 24) * Math.PI * 2);
      const cx = 215 + Math.cos(rad) * 58;
      const cy = 112 + Math.sin(rad) * 58;
      const phaseVi =
        localH >= 5 && localH < 7
          ? "Bình minh"
          : localH >= 7 && localH < 17
          ? "Ban ngày (Có nắng)"
          : localH >= 17 && localH < 19
          ? "Hoàng hôn"
          : "Ban đêm (Tối)";
      return { ...c, localH, cx, cy, phaseVi };
    });

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { h: 5, label: "12:00 Trưa Hà Nội" },
            { h: 12, label: "12:00 Trưa London" },
            { h: 17, label: "12:00 Trưa New York" },
            { h: 23, label: "06:00 Bình minh Hà Nội" },
          ].map((pr) => (
            <button
              key={pr.h}
              type="button"
              onClick={() => setUtcHour(pr.h)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                Math.abs(utcHour - pr.h) < 0.5 ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
              }`}
            >
              {pr.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 rounded-2xl bg-[#162231] border border-[#C99A43] p-4">
            <svg viewBox="0 0 360 230" className="w-full h-auto block" role="img" aria-label="Ngày và đêm trên Trái Đất nhìn từ Cực Bắc">
              {/* Parallel Sunlight Rays from left */}
              {[44, 78, 112, 146, 180].map((ry) => (
                <line key={ry} x1="48" y1={ry} x2="152" y2={ry} stroke="#F6CD91" strokeWidth="2" strokeOpacity="0.45" strokeDasharray="6 4" />
              ))}
              <circle cx="24" cy="112" r="24" fill="#F6CD91" stroke="#C99A43" strokeWidth="2.5" />
              <text x="12" y="154" fill="#F6CD91" fontSize="10" fontFamily="monospace">Mặt Trời</text>
              {/* Earth Globe (Day left half, Night right half) */}
              <circle cx="215" cy="112" r="64" fill="#4B9CD3" stroke="#FFF8E7" strokeWidth="2.5" />
              <path d="M 215 48 A 64 64 0 0 1 215 176 Z" fill="#0B1320" fillOpacity="0.78" />
              {/* Terminator Line */}
              <line x1="215" y1="36" x2="215" y2="188" stroke="#C99A43" strokeWidth="2" strokeDasharray="4 3" />
              <text x="176" y="34" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace" fontWeight="bold">BAN NGÀY</text>
              <text x="258" y="34" textAnchor="middle" fill="#A9D9EE" fontSize="10" fontFamily="monospace" fontWeight="bold">BAN ĐÊM</text>
              {/* City pins rotating counter-clockwise */}
              {cityStats.map((c) => (
                <g key={c.name}>
                  <circle cx={c.cx} cy={c.cy} r="6.5" fill={c.color} stroke="#243447" strokeWidth="2" />
                  <text x={c.cx + (c.cx < 215 ? -10 : 10)} y={c.cy + 4} textAnchor={c.cx < 215 ? "end" : "start"} fill={c.color} fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                    {c.shortName}
                  </text>
                </g>
              ))}
              <text x="180" y="216" textAnchor="middle" fill="#F4E4C1" fontSize="10" fontFamily="monospace">
                Trái Đất tự quay Tây → Đông (ngược chiều kim đồng hồ từ Cực Bắc)
              </text>
            </svg>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <ParameterSlider label="Giờ quốc tế (UTC)" value={utcHour} min={0} max={23.5} step={0.5} unit="h" onChange={setUtcHour} />
            <div className="space-y-2">
              {cityStats.map((c) => (
                <AcademyCard key={c.name} className="p-3 flex items-center justify-between gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full border border-[#243447]" style={{ backgroundColor: c.color }} />
                    <strong className="text-[#243447]">{c.name}</strong>
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-[#426B57]">
                    <strong>{String(Math.floor(c.localH)).padStart(2, "0")}:{c.localH % 1 >= 0.5 ? "30" : "00"}</strong> · {c.phaseVi}
                  </div>
                </AcademyCard>
              ))}
            </div>
            <p className="text-xs text-[#5A4636]">
              Vì Trái Đất hình cầu tự quay quanh trục một vòng mất 24 giờ, mỗi thời điểm luôn có đúng một nửa hướng về Mặt Trời (Ban ngày) và một nửa khuất sáng (Ban đêm), sinh ra các múi giờ khác nhau trên toàn cầu!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isRotation) {
    const absHours = Math.abs(selectedPlanet.rotationHours);
    const isRetro = selectedPlanet.rotationHours < 0;
    const spinRate = Math.min(4.5, Math.max(0.08, 24 / absHours));
    const phase = ((simDays * 0.06 * spinRate * (isRetro ? -1 : 1)) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const meridianRx = Math.max(2, Math.abs(Math.cos(phase)) * 52);
    const dirSign = Math.sin(phase) >= 0 ? 1 : -1;
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "earth", label: "Trái Đất (23.9h · 23.4°)" },
            { id: "jupiter", label: "Sao Mộc nhanh nhất (9.9h)" },
            { id: "venus", label: "Sao Kim quay ngược (177.4°)" },
            { id: "uranus", label: "Sao Thiên Vương lăn ngang (97.8°)" },
          ].map((preset) => {
            const target = SOLAR_SYSTEM_PLANETS.find((p) => p.id === preset.id) ?? SOLAR_SYSTEM_PLANETS[2];
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedPlanet(target)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  selectedPlanet.id === preset.id ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 rounded-2xl bg-[#162231] border border-[#C99A43] p-4">
            <svg viewBox="0 0 360 230" className="w-full h-auto block" role="img" aria-label={`Sự tự quay quanh trục của ${selectedPlanet.nameVi}`}>
              {/* Reference vertical perpendicular to orbit */}
              <line x1="180" y1="20" x2="180" y2="206" stroke="#FFF8E7" strokeOpacity="0.24" strokeDasharray="4 4" />
              <line x1="60" y1="115" x2="300" y2="115" stroke="#FFF8E7" strokeOpacity="0.18" strokeDasharray="4 4" />
              {/* Tilted planet group */}
              <g transform={`translate(180, 115) rotate(${selectedPlanet.axialTiltDeg})`}>
                {/* Spin axis */}
                <line x1="0" y1="-82" x2="0" y2="82" stroke="#F3B8B8" strokeWidth="2.5" />
                <text x="10" y="-84" fill="#F3B8B8" fontSize="10" fontFamily="monospace" fontWeight="bold">Cực Bắc</text>
                {/* Rings if Saturn / Uranus */}
                {selectedPlanet.hasRings && (
                  <ellipse cx="0" cy="0" rx="88" ry="20" fill="none" stroke="#F6CD91" strokeWidth="6" strokeOpacity="0.55" />
                )}
                {/* Planet globe */}
                <circle cx="0" cy="0" r="52" fill={selectedPlanet.colorHex} stroke="#FFF8E7" strokeWidth="2" />
                {/* Equator band */}
                <ellipse cx="0" cy="0" rx="52" ry="11" fill="none" stroke="#FFF8E7" strokeOpacity="0.55" strokeWidth="1.5" />
                {/* Animated spinning meridian & reference marker */}
                <ellipse cx="0" cy="0" rx={meridianRx} ry="52" fill="none" stroke="#243447" strokeOpacity="0.55" strokeWidth="2" />
                <circle cx={dirSign * Math.sin(phase) * 42} cy="0" r="6" fill="#FFF8E7" stroke="#243447" strokeWidth="1.8" />
                {/* Spin direction arc arrow */}
                <path
                  d={isRetro ? "M 26 -64 A 26 9 0 1 0 -26 -64" : "M -26 -64 A 26 9 0 1 1 26 -64"}
                  fill="none"
                  stroke="#F6CD91"
                  strokeWidth="2.5"
                />
              </g>
              <text x="180" y="218" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace">
                {selectedPlanet.nameVi}: Độ nghiêng {selectedPlanet.axialTiltDeg}° · 1 ngày = {absHours.toFixed(1)} giờ ({isRetro ? "Quay NGƯỢC chiều" : "Tây → Đông"})
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <ParameterSlider label="Tốc độ mô phỏng quay" value={spinSpeed} min={0.5} max={4} step={0.5} unit="x" onChange={setSpinSpeed} />
            <div className="grid grid-cols-4 gap-1.5">
              {SOLAR_SYSTEM_PLANETS.map((pl) => (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => setSelectedPlanet(pl)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    selectedPlanet.id === pl.id ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/40"
                  }`}
                >
                  {pl.nameVi}
                </button>
              ))}
            </div>
            <AcademyCard className="p-4 space-y-2">
              <div className="font-serif text-lg font-bold text-[#243447]">{selectedPlanet.nameVi} ({selectedPlanet.nameEn})</div>
              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <div className="rounded-lg bg-[#FFF8E7] p-2">Chu kỳ tự quay: <strong>{absHours} giờ</strong></div>
                <div className="rounded-lg bg-[#FFF8E7] p-2">So với ngày Trái Đất: <strong>{(absHours / 23.93).toFixed(2)} ngày</strong></div>
                <div className="rounded-lg bg-[#FFF8E7] p-2">Độ nghiêng trục: <strong>{selectedPlanet.axialTiltDeg}°</strong></div>
                <div className="rounded-lg bg-[#FFF8E7] p-2">Chiều quay: <strong>{isRetro ? "Ngược (Đông→Tây)" : "Thuận (Tây→Đông)"}</strong></div>
              </div>
              <p className="text-xs text-[#4A433B] leading-relaxed">{selectedPlanet.factVi}</p>
            </AcademyCard>
          </div>
        </div>
      </div>
    );
  }

  if (isRevolution) {
    const pA = selectedPlanet;
    const pB = comparePlanetB;
    const tYearA = pA.orbitalPeriodDays / 365.25;
    const tYearB = pB.orbitalPeriodDays / 365.25;
    const keplerA = (tYearA * tYearA) / Math.pow(pA.distanceAU, 3);
    const keplerB = (tYearB * tYearB) / Math.pow(pB.distanceAU, 3);
    const maxAU = Math.max(pA.distanceAU, pB.distanceAU, 1.5);
    const rA = 26 + Math.sqrt(pA.distanceAU / maxAU) * 58;
    const rB = 26 + Math.sqrt(pB.distanceAU / maxAU) * 58;
    const angA = (simDays / pA.orbitalPeriodDays) * Math.PI * 2;
    const angB = (simDays / pB.orbitalPeriodDays) * Math.PI * 2;

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 rounded-2xl bg-[#162231] border border-[#C99A43] p-4">
            <svg viewBox="0 0 360 230" className="w-full h-auto block" role="img" aria-label="So sánh chuyển động công chuyển và Định luật III Kepler">
              <circle cx="180" cy="102" r="14" fill="#F6CD91" stroke="#C99A43" strokeWidth="2.5" />
              <circle cx="180" cy="102" r={rA} fill="none" stroke={pA.colorHex} strokeWidth="2" strokeDasharray="5 4" strokeOpacity="0.8" />
              <circle cx="180" cy="102" r={rB} fill="none" stroke={pB.colorHex} strokeWidth="2" strokeDasharray="5 4" strokeOpacity="0.8" />
              <circle cx={180 + rA * Math.cos(angA)} cy={102 + rA * Math.sin(angA)} r="8.5" fill={pA.colorHex} stroke="#FFF8E7" strokeWidth="2" />
              <circle cx={180 + rB * Math.cos(angB)} cy={102 + rB * Math.sin(angB)} r="8.5" fill={pB.colorHex} stroke="#FFF8E7" strokeWidth="2" />
              <text x="180" y="218" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace">
                Định luật III Kepler: T² / a³ ≈ 1.00 (năm² / AU³)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <ParameterSlider label="Tốc độ trôi thời gian" value={spinSpeed} min={0.5} max={5} step={0.5} unit="x" onChange={setSpinSpeed} />
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs font-semibold text-[#243447] space-y-1">
                <span>Hành tinh A</span>
                <select
                  value={pA.id}
                  onChange={(e) => setSelectedPlanet(SOLAR_SYSTEM_PLANETS.find((p) => p.id === e.target.value) ?? SOLAR_SYSTEM_PLANETS[2])}
                  className="w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-2.5 py-2 text-sm text-[#243447]"
                >
                  {SOLAR_SYSTEM_PLANETS.map((p) => <option key={p.id} value={p.id}>{p.nameVi}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold text-[#243447] space-y-1">
                <span>Hành tinh B</span>
                <select
                  value={pB.id}
                  onChange={(e) => setComparePlanetB(SOLAR_SYSTEM_PLANETS.find((p) => p.id === e.target.value) ?? SOLAR_SYSTEM_PLANETS[3])}
                  className="w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-2.5 py-2 text-sm text-[#243447]"
                >
                  {SOLAR_SYSTEM_PLANETS.map((p) => <option key={p.id} value={p.id}>{p.nameVi}</option>)}
                </select>
              </label>
            </div>
            <AcademyCard className="p-4">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="text-left text-[#74513C] border-b border-[#C99A43]/40">
                    <th className="py-1.5">Hành tinh</th>
                    <th className="py-1.5">a (AU)</th>
                    <th className="py-1.5">T (năm)</th>
                    <th className="py-1.5">a³</th>
                    <th className="py-1.5">T²</th>
                    <th className="py-1.5">T²/a³</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#C99A43]/25">
                    <td className="py-1.5 font-bold" style={{ color: pA.colorHex }}>{pA.nameVi}</td>
                    <td>{pA.distanceAU}</td>
                    <td>{tYearA.toFixed(2)}</td>
                    <td>{Math.pow(pA.distanceAU, 3).toFixed(2)}</td>
                    <td>{(tYearA * tYearA).toFixed(2)}</td>
                    <td className="font-bold text-[#426B57]">{keplerA.toFixed(3)}</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 font-bold" style={{ color: pB.colorHex }}>{pB.nameVi}</td>
                    <td>{pB.distanceAU}</td>
                    <td>{tYearB.toFixed(2)}</td>
                    <td>{Math.pow(pB.distanceAU, 3).toFixed(2)}</td>
                    <td>{(tYearB * tYearB).toFixed(2)}</td>
                    <td className="font-bold text-[#426B57]">{keplerB.toFixed(3)}</td>
                  </tr>
                </tbody>
              </table>
            </AcademyCard>
          </div>
        </div>
      </div>
    );
  }

  if (isSeasons) {
    // Solar declination formula δ ≈ tilt * sin(2π * (day - 80) / 365)
    const orbitalAngle = ((dayOfYear - 80) / 365) * Math.PI * 2;
    const declDeg = axialTilt * Math.sin(orbitalAngle);
    const latRad = (21 * Math.PI) / 180; // Hanoi latitude 21°N
    const declRad = (declDeg * Math.PI) / 180;
    const cosH0 = Math.max(-1, Math.min(1, -Math.tan(latRad) * Math.tan(declRad)));
    const daylightHours = (2 * Math.acos(cosH0) * 180) / (Math.PI * 15);
    const northSeason =
      axialTilt < 2
        ? "Không phân hóa 4 mùa (vì trục không nghiêng)"
        : dayOfYear >= 80 && dayOfYear < 172
        ? "Mùa Xuân (Bắc bán cầu) · Mùa Thu (Nam bán cầu)"
        : dayOfYear >= 172 && dayOfYear < 266
        ? "Mùa Hạ (Bắc bán cầu) · Mùa Đông (Nam bán cầu)"
        : dayOfYear >= 266 && dayOfYear < 355
        ? "Mùa Thu (Bắc bán cầu) · Mùa Xuân (Nam bán cầu)"
        : "Mùa Đông (Bắc bán cầu) · Mùa Hạ (Nam bán cầu)";

    // True astronomical orbital alignment: axis always leans right toward Polaris.
    // Summer solstice (day 172, angle=pi/2): Earth at LEFT (75, 115) -> North pole leans TOWARD Sun!
    // Winter solstice (day 355, angle=3pi/2): Earth at RIGHT (285, 115) -> North pole leans AWAY from Sun!
    const ex = 180 - Math.sin(orbitalAngle) * 105;
    const ey = 115 - Math.cos(orbitalAngle) * 62;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { d: 80, label: "Xuân phân (21/3)" },
            { d: 172, label: "Hạ chí (21/6)" },
            { d: 266, label: "Thu phân (23/9)" },
            { d: 355, label: "Đông chí (22/12)" },
          ].map((m) => (
            <button
              key={m.d}
              type="button"
              onClick={() => setDayOfYear(m.d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                Math.abs(dayOfYear - m.d) <= 6 ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 rounded-2xl bg-[#162231] border border-[#C99A43] p-4">
            <svg viewBox="0 0 360 230" className="w-full h-auto block" role="img" aria-label="Bốn mùa và Ngày Đêm trên Trái Đất">
              <ellipse cx="180" cy="115" rx="105" ry="62" fill="none" stroke="#FFF8E7" strokeOpacity="0.25" strokeDasharray="4 4" />
              <text x="180" y="42" textAnchor="middle" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace">Xuân phân (21/3)</text>
              <text x="180" y="193" textAnchor="middle" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace">Thu phân (23/9)</text>
              <text x="42" y="92" textAnchor="middle" fill="#F6CD91" fontSize="9.5" fontFamily="monospace">Hạ chí</text>
              <text x="318" y="92" textAnchor="middle" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">Đông chí</text>
              <circle cx="180" cy="115" r="22" fill="#F6CD91" stroke="#C99A43" strokeWidth="2.5" />
              {/* Earth with constant-orientation tilted rotation axis + accurate day/night terminator */}
              <g transform={`translate(${ex}, ${ey})`}>
                <circle cx="0" cy="0" r="15" fill="#4B9CD3" stroke="#FFF8E7" strokeWidth="1.5" />
                <path d="M 0 -15 A 15 15 0 0 1 0 15 Z" fill="#0F172A" fillOpacity="0.58" transform={`rotate(${(Math.atan2(ey - 115, ex - 180) * 180) / Math.PI})`} />
                <line
                  x1={Math.sin((axialTilt * Math.PI) / 180) * 24}
                  y1={-Math.cos((axialTilt * Math.PI) / 180) * 24}
                  x2={-Math.sin((axialTilt * Math.PI) / 180) * 24}
                  y2={Math.cos((axialTilt * Math.PI) / 180) * 24}
                  stroke="#F3B8B8"
                  strokeWidth="2.2"
                />
                <text x={Math.sin((axialTilt * Math.PI) / 180) * 27} y={-Math.cos((axialTilt * Math.PI) / 180) * 25} fill="#F3B8B8" fontSize="8.5" fontWeight="bold">B</text>
              </g>
              <text x="180" y="218" textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace">
                Độ nghiêng trục: {axialTilt.toFixed(1)}° · Xích vĩ Mặt Trời δ = {declDeg.toFixed(1)}°
              </text>
            </svg>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <ParameterSlider label="Ngày trong năm" value={dayOfYear} min={1} max={365} step={1} unit="ngày" onChange={setDayOfYear} />
            <ParameterSlider label="Độ nghiêng trục Trái Đất (Thử nghiệm)" value={axialTilt} min={0} max={45} step={0.5} unit="°" onChange={setAxialTilt} />
            <AcademyCard className="p-4 space-y-2">
              <div className="font-serif font-bold text-lg text-[#243447]">{northSeason}</div>
              <div className="font-mono text-sm text-[#426B57]">
                Độ dài ban ngày tại Hà Nội (21°B): <strong>{daylightHours.toFixed(1)} giờ</strong> · Ban đêm: <strong>{(24 - daylightHours).toFixed(1)} giờ</strong>
              </div>
              <p className="text-xs text-[#4A433B] leading-relaxed">
                Các mùa KHÔNG phải do khoảng cách Trái Đất đến Mặt Trời, mà do trục tự quay nghiêng 23.44° làm thay đổi góc chiếu tia sáng và thời gian chiếu sáng mỗi ngày!
              </p>
            </AcademyCard>
          </div>
        </div>
      </div>
    );
  }

  if (isGravity) {
    const bodies = [
      ...SOLAR_SYSTEM_PLANETS.map((p) => ({ id: p.id, nameVi: p.nameVi, g: p.gravityMs2, color: p.colorHex })),
      { id: "moon", nameVi: "Mặt Trăng", g: 1.62, color: "#9BA5B4" },
    ];
    return (
      <div className="space-y-4">
        <ParameterSlider label="Khối lượng cơ thể em (m không đổi ở mọi nơi!)" symbol="m" value={personMass} min={20} max={120} step={2} unit="kg" onChange={setPersonMass} />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {bodies.map((b) => {
            const weightN = personMass * b.g;
            const jumpM = (0.5 * 9.8) / b.g; // assuming 0.5m vertical jump on Earth
            return (
              <AcademyCard key={b.id} className="p-3.5 space-y-1.5 text-center">
                <div className="w-8 h-8 rounded-full mx-auto border-2 border-[#243447]" style={{ backgroundColor: b.color }} />
                <div className="font-serif font-bold text-sm text-[#243447]">{b.nameVi}</div>
                <div className="font-mono text-xs text-[#74513C]">g = {b.g} m/s²</div>
                <div className="font-mono text-sm font-bold text-[#8C3B47]">P = {weightN.toFixed(0)} N</div>
                <div className="text-[11px] font-mono text-[#426B57]">Nhảy cao: {jumpM.toFixed(2)} m</div>
              </AcademyCard>
            );
          })}
        </div>
      </div>
    );
  }

  if (isMoon) {
    const info = computeMoonPhase(moonDay);
    const angle = info.phaseFraction * Math.PI * 2;
    const mx = 215 - 78 * Math.cos(angle);
    const my = 110 - 78 * Math.sin(angle);
    const isSolarAlign = moonDay <= 0.6 || moonDay >= 29.0;
    const isLunarAlign = Math.abs(moonDay - 14.75) <= 0.6;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { d: 0, label: "Nhật thực / Trăng non (0 ngày)" },
            { d: 7.4, label: "Bán nguyệt đầu tháng (7.4)" },
            { d: 14.75, label: "Nguyệt thực / Trăng tròn (14.75)" },
            { d: 22.1, label: "Bán nguyệt cuối tháng (22.1)" },
          ].map((preset) => (
            <button
              key={preset.d}
              type="button"
              onClick={() => setMoonDay(preset.d)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#C99A43]/60 bg-[#FFF8E7] text-[#243447] hover:bg-[#F4E4C1] cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 rounded-2xl bg-[#192636] border border-[#C99A43] p-4">
            <svg viewBox="0 0 360 220" className="w-full h-auto block" role="img" aria-label="Pha Mặt Trăng, Nhật thực và Nguyệt thực">
              {/* Parallel Sunlight Rays */}
              {[50, 80, 110, 140, 170].map((ry) => (
                <line key={ry} x1="68" y1={ry} x2="345" y2={ry} stroke="#F6CD91" strokeOpacity="0.12" strokeDasharray="5 5" />
              ))}
              {/* Earth Umbra shadow cone */}
              <polygon points="215,88 355,102 355,118 215,132" fill="#0B131E" fillOpacity="0.82" />
              {/* Moon Umbra shadow cone during Solar Eclipse alignment */}
              {isSolarAlign && (
                <polygon points={`${mx},${my - 10} 215,105 215,115 ${mx},${my + 10}`} fill="#0B131E" fillOpacity="0.85" />
              )}
              <circle cx="42" cy="110" r="24" fill="#F6CD91" stroke="#C99A43" strokeWidth="2" />
              <text x="16" y="152" fill="#F6CD91" fontSize="11">Mặt Trời</text>
              <circle cx="215" cy="110" r="22" fill="#4B9CD3" stroke="#FFF8E7" strokeWidth="2" />
              <circle cx="215" cy="110" r="78" fill="none" stroke="#FFF8E7" strokeOpacity="0.25" strokeDasharray="4 4" />
              <circle
                cx={mx}
                cy={my}
                r="10"
                fill={isLunarAlign ? "#B85347" : "#E8E4DC"}
                stroke="#C99A43"
                strokeWidth="2"
              />
              {isSolarAlign && (
                <text x="180" y="24" textAnchor="middle" fill="#F6CD91" fontSize="11.5" fontWeight="bold">
                  ✦ THẲNG HÀNG NHẬT THỰC: Bóng Mặt Trăng chiếu lên Trái Đất!
                </text>
              )}
              {isLunarAlign && (
                <text x="180" y="24" textAnchor="middle" fill="#F3B8B8" fontSize="11.5" fontWeight="bold">
                  ✦ THẲNG HÀNG NGUYỆT THỰC: Mặt Trăng đi vào vùng bóng tối Trái Đất!
                </text>
              )}
            </svg>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <ParameterSlider label="Ngày trong chu kỳ Mặt Trăng" value={moonDay} min={0} max={29.5} step={0.25} unit="ngày" onChange={setMoonDay} />
            <AcademyCard className="p-4 space-y-1.5">
              <h3 className="font-serif text-xl font-bold text-[#243447]">{info.phaseNameVi}</h3>
              <div className="font-mono text-sm text-[#426B57]">Phần chiếu sáng quan sát từ Trái Đất: <strong>{info.illuminationPct}%</strong></div>
              <p className="text-sm text-[#4A433B]">{info.explanationVi}</p>
              {(isSolarAlign || isLunarAlign) && (
                <p className="text-xs text-[#8C3B47] font-medium pt-1">
                  Lưu ý thiên văn: Do mặt phẳng quỹ đạo Mặt Trăng nghiêng ~5.1° so với mặt phẳng hoàng đạo, Nhật thực / Nguyệt thực chỉ xảy ra khi Mặt Trăng đi qua gần điểm nút quỹ đạo chứ không xảy ra hằng tháng.
                </p>
              )}
            </AcademyCard>
          </div>
        </div>
      </div>
    );
  }

  if (isOrbital) {
    const trailStr = orbit.trail.map((p) => `${(180 + p.x * 75).toFixed(1)},${(125 - p.y * 75).toFixed(1)}`).join(" ");
    const px = 180 + orbit.x * 75;
    const py = 125 - orbit.y * 75;
    const speedMag = Math.hypot(orbit.vx, orbit.vy);
    const velKmS = (speedMag / (2 * Math.PI)) * 29.78;
    const distAU = Math.hypot(orbit.x, orbit.y);
    const ux = speedMag > 0 ? orbit.vx / speedMag : 0;
    const uy = speedMag > 0 ? orbit.vy / speedMag : 0;
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { s: 0.78, label: "Elip dẹt (0.78×)" },
            { s: 1.0, label: "Quỹ đạo tròn chuẩn (1.00×)" },
            { s: 1.24, label: "Elip mở rộng (1.24×)" },
            { s: 1.44, label: "Vượt tốc độ thoát ly (>√2)" },
          ].map((pr) => (
            <button
              key={pr.s}
              type="button"
              onClick={() => setSpeedFactor(pr.s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                Math.abs(speedFactor - pr.s) < 0.03 ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
              }`}
            >
              {pr.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-2xl bg-[#192636] border border-[#C99A43] p-4">
            <svg viewBox="0 0 360 250" className="w-full h-auto block" role="img" aria-label="Quỹ đạo hấp dẫn 2 vật thể RK4">
              <defs>
                <marker id="orbVelArr" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L9,3.5 L0,7 Z" fill="#B8D8B2" /></marker>
                <marker id="orbGravArr" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L9,3.5 L0,7 Z" fill="#F3B8B8" /></marker>
              </defs>
              <circle cx="180" cy="125" r={12 + starMass * 6} fill="#F6CD91" stroke="#C99A43" strokeWidth="2.5" />
              {trailStr && <polyline points={trailStr} fill="none" stroke="#A9D9EE" strokeWidth="2" strokeOpacity="0.75" />}
              {/* Gravitational force arrow pointing back to star */}
              <line x1={px} y1={py} x2={px + (180 - px) * 0.35} y2={py + (125 - py) * 0.35} stroke="#F3B8B8" strokeWidth="2.5" markerEnd="url(#orbGravArr)" />
              {/* Instantaneous orbital velocity tangent vector */}
              <line x1={px} y1={py} x2={px + ux * 28} y2={py - uy * 28} stroke="#B8D8B2" strokeWidth="2.5" markerEnd="url(#orbVelArr)" />
              <circle cx={px} cy={py} r="7" fill="#4B9CD3" stroke="#FFF8E7" strokeWidth="1.5" />
              <text x="16" y="22" fill="#B8D8B2" fontSize="9.5" fontFamily="monospace">→ v = {velKmS.toFixed(1)} km/s</text>
              <text x="16" y="36" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">→ F_hấp dẫn (r = {distAU.toFixed(2)} AU)</text>
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <ParameterSlider label="Khối lượng Ngôi sao" symbol="M" value={starMass} min={0.3} max={2.5} step={0.1} unit="M☉" onChange={setStarMass} />
            <ParameterSlider label="Tỉ số vận tốc tiếp tuyến" symbol="v/v₁" value={speedFactor} min={0.6} max={1.55} step={0.05} onChange={setSpeedFactor} />
            <AcademyCard className="p-4 text-sm space-y-1.5">
              <div className="font-serif font-bold text-[#243447]">{classifyOrbitType(1, speedFactor)}</div>
              <div className="font-mono text-xs text-[#74513C]">Tốc độ: {velKmS.toFixed(1)} km/s · r = {distAU.toFixed(2)} AU · t = {orbit.timeYears.toFixed(2)} năm</div>
              <AcademyButton variant="secondary" onClick={() => setOrbit(createInitialOrbit(1.0, speedFactor, starMass))}>
                Phóng lại hành tinh
              </AcademyButton>
            </AcademyCard>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setScaleMode("educational")}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${scaleMode === "educational" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"}`}
          >
            Tỉ lệ phóng đại giáo dục (Dễ quan sát)
          </button>
          <button
            type="button"
            onClick={() => setScaleMode("realistic")}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${scaleMode === "realistic" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"}`}
          >
            Tỉ lệ khoảng cách thực tế (AU)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl bg-[#162231] border border-[#C99A43]/80 p-3">
          <svg viewBox="0 0 420 270" className="w-full h-auto block" role="img" aria-label="Đài thiên văn Hệ Mặt Trời">
            <circle cx="210" cy="135" r="14" fill="#F6CD91" stroke="#C99A43" strokeWidth="2" />
            {SOLAR_SYSTEM_PLANETS.map((pl, idx) => {
              const orbitR =
                scaleMode === "educational"
                  ? 28 + idx * 14
                  : 18 + (pl.distanceAU / 30.5) * 114;
              const angle = (simDays / pl.orbitalPeriodDays) * Math.PI * 2 + idx;
              const px = 210 + orbitR * Math.cos(angle);
              const py = 135 + orbitR * Math.sin(angle);
              const pr = scaleMode === "educational" ? Math.max(3.8, Math.min(9.5, Math.sqrt(pl.radiusEarth) * 3.2)) : 3.2;
              return (
                <g key={pl.id} onClick={() => setSelectedPlanet(pl)} className="cursor-pointer">
                  <circle cx="210" cy="135" r={orbitR} fill="none" stroke="#FFF8E7" strokeOpacity="0.16" />
                  <circle cx={px} cy={py} r={pr} fill={pl.colorHex} stroke={selectedPlanet.id === pl.id ? "#FFF8E7" : "none"} strokeWidth="2" />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {SOLAR_SYSTEM_PLANETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPlanet(p)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${selectedPlanet.id === p.id ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/40"}`}
              >
                {p.nameVi}
              </button>
            ))}
          </div>
          <AcademyCard className="p-4 space-y-2">
            <h3 className="font-serif text-xl font-bold text-[#243447]">{selectedPlanet.nameVi} ({selectedPlanet.nameEn})</h3>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <div className="rounded-lg bg-[#FFF8E7] p-2">Khoảng cách: <strong>{selectedPlanet.distanceAU} AU</strong></div>
              <div className="rounded-lg bg-[#FFF8E7] p-2">Chu kỳ năm: <strong>{selectedPlanet.orbitalPeriodDays} ngày</strong></div>
              <div className="rounded-lg bg-[#FFF8E7] p-2">Trọng trường: <strong>{selectedPlanet.gravityMs2} m/s²</strong></div>
              <div className="rounded-lg bg-[#FFF8E7] p-2">Độ nghiêng trục: <strong>{selectedPlanet.axialTiltDeg}°</strong></div>
            </div>
            <p className="text-sm text-[#4A433B]">{selectedPlanet.factVi}</p>
            <div className="space-y-1 pt-1">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#74513C]">
                <span>Kích thước so với Trái Đất (1 R⊕)</span>
                <strong>{selectedPlanet.radiusEarth} R⊕</strong>
              </div>
              <div className="h-2 rounded-full bg-[#F4E4C1] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (selectedPlanet.radiusEarth / 11.2) * 100)}%`, backgroundColor: selectedPlanet.colorHex }}
                />
              </div>
            </div>
            <div className="rounded-xl bg-[#F4E4C1]/55 border border-[#C99A43]/45 p-2.5 font-mono text-xs text-[#243447] space-y-1">
              <div>
                <strong>Kiểm chứng Định luật III Kepler (T² / a³):</strong>{" "}
                <span className="text-[#426B57] font-bold">
                  {((Math.pow(selectedPlanet.orbitalPeriodDays / 365.25, 2)) / Math.pow(selectedPlanet.distanceAU, 3)).toFixed(3)}
                </span>{" "}
                năm²/AU³
              </div>
              <div>
                <strong>Tự quay 1 vòng:</strong> {Math.abs(selectedPlanet.rotationHours)} giờ{" "}
                {selectedPlanet.rotationHours < 0 ? "(Quay ngược chiều!)" : "(Chiều thuận)"}
              </div>
            </div>
            <p className="text-[11px] text-[#74513C]">
              * Đang hiển thị chế độ: <strong>{scaleMode === "educational" ? "Phóng đại kích thước & khoảng cách để dễ quan sát" : "Tỉ lệ khoảng cách AU trung thực (các hành tinh trong nằm rất sát Mặt Trời)"}</strong>.
            </p>
          </AcademyCard>
        </div>
      </div>
    </div>
  );
}

"use client";
import React, { useMemo, useState } from "react";
import {
  APPROVED_LAB_SCENARIOS,
  calculateMolarMass,
  CHEMICAL_EQUATIONS,
  evaluateEquationBalance,
  evaluateParametricChemistry,
  evaluatePhState,
  MOLECULE_TEMPLATES,
  PERIODIC_ELEMENTS,
  PH_INDICATORS,
  PH_SAMPLES,
  simulateLabMix,
  VIRTUAL_LAB_SUBSTANCES,
  type ChemicalElement,
  type IndicatorId,
} from "@aetheria/chemistry-engine";
import { AcademyButton, AcademyCard, MathFormula, ParameterSlider } from "@aetheria/ui";
import type { SimCallbacks } from "./PhysicsSimulations";
import { AlertTriangle, Beaker, CheckCircle2, Plus, RotateCcw, Sparkles, Trash2 } from "lucide-react";

/* ============================================================================
 * CHE03 — Interactive 118-Element Periodic Table (7 Visualization Modes)
 * ==========================================================================*/
const CATEGORY_COLORS: Record<string, string> = {
  nonmetal: "#B8D8B2",
  "noble-gas": "#C9B6E4",
  "alkali-metal": "#F3B8B8",
  "alkaline-earth": "#F6CD91",
  metalloid: "#A9D9EE",
  halogen: "#E8D39E",
  "post-transition": "#D8E2DC",
  "transition-metal": "#F4E4C1",
  lanthanide: "#F7D9C4",
  actinide: "#E9C4D0",
};

type PeriodicMode = "category" | "atomic-number" | "electronegativity" | "radius" | "state" | "discovery" | "config";

export function PeriodicTableSim({ onTelemetry }: SimCallbacks) {
  const [selected, setSelected] = useState<ChemicalElement>(PERIODIC_ELEMENTS[7]);
  const [compareEl, setCompareEl] = useState<ChemicalElement | null>(PERIODIC_ELEMENTS[0]);
  const [hovered, setHovered] = useState<ChemicalElement | null>(null);
  const [mode, setMode] = useState<PeriodicMode>("category");
  const [query, setQuery] = useState("");
  const [spinShells, setSpinShells] = useState(true);

  const mainGrid = useMemo(
    () => PERIODIC_ELEMENTS.filter((e) => !(e.number >= 57 && e.number <= 71) && !(e.number >= 89 && e.number <= 103)),
    []
  );
  const lanthanides = useMemo(() => PERIODIC_ELEMENTS.filter((e) => e.number >= 57 && e.number <= 71), []);
  const actinides = useMemo(() => PERIODIC_ELEMENTS.filter((e) => e.number >= 89 && e.number <= 103), []);

  const getCellBg = (el: ChemicalElement) => {
    if (mode === "category") return CATEGORY_COLORS[el.category] || "#F4E4C1";
    if (mode === "state") return el.state === "gas" ? "#A9D9EE" : el.state === "liquid" ? "#F3B8B8" : "#F4E4C1";
    if (mode === "electronegativity") {
      if (el.electronegativity === null) return "#E5E5E5";
      const alpha = Math.min(1, el.electronegativity / 4);
      return `rgba(140, 59, 71, ${0.15 + alpha * 0.55})`;
    }
    if (mode === "radius") {
      if (el.atomicRadiusPm === null) return "#E5E5E5";
      const alpha = Math.min(1, el.atomicRadiusPm / 350);
      return `rgba(66, 107, 87, ${0.15 + alpha * 0.55})`;
    }
    if (mode === "discovery") {
      if (!el.discoveryYear || el.discoveryYear < 1700) return "#F6CD91";
      if (el.discoveryYear < 1900) return "#A9D9EE";
      return "#C9B6E4";
    }
    return "#F4E4C1";
  };

  const active = hovered ?? selected;

  const renderTile = (el: ChemicalElement) => {
    const match =
      !query.trim() ||
      el.symbol.toLowerCase().includes(query.toLowerCase()) ||
      el.nameVi.toLowerCase().includes(query.toLowerCase()) ||
      String(el.number) === query.trim();
    const highlighted = hovered && (hovered.period === el.period || hovered.group === el.group);
    return (
      <button
        key={el.number}
        type="button"
        onMouseEnter={() => setHovered(el)}
        onMouseLeave={() => setHovered(null)}
        onClick={() => {
          setSelected(el);
          onTelemetry?.({ element: el.symbol, atomicNumber: el.number }, { atomicMass: el.atomicMass });
        }}
        style={{ backgroundColor: getCellBg(el), gridColumn: el.group, gridRow: el.period }}
        className={`rounded-lg border p-1 text-left transition-all cursor-pointer min-w-[44px] min-h-[48px] ${
          selected.number === el.number
            ? "border-[#243447] ring-2 ring-[#C99A43] scale-105 z-10"
            : highlighted
            ? "border-[#8C3B47]"
            : "border-[#74513C]/35"
        } ${match ? "opacity-100" : "opacity-25"}`}
      >
        <div className="text-[9px] font-mono text-[#243447]/80 leading-none">{el.number}</div>
        <div className="font-serif font-bold text-sm text-[#243447] leading-tight">{el.symbol}</div>
        <div className="text-[8px] truncate text-[#282622]/85">{el.nameVi}</div>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["category", "Nhóm nguyên tố"],
              ["atomic-number", "Số hiệu Z"],
              ["electronegativity", "Độ âm điện"],
              ["radius", "Bán kính nguyên tử"],
              ["state", "Trạng thái"],
              ["discovery", "Lịch sử phát hiện"],
              ["config", "Cấu hình e⁻"],
            ] as Array<[PeriodicMode, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                mode === id ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm nguyên tố (vd: O, Fe, 79, Vàng)..."
          className="rounded-xl border border-[#C99A43]/60 bg-[#FFFDF7] px-3 py-2 text-sm w-full sm:w-64"
        />
      </div>

      <AcademyCard className="p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-gradient-to-r from-[#FFFDF7] to-[#F4E4C1]/40">
        <div className="md:col-span-4 flex flex-col items-center">
          <svg viewBox="0 0 180 180" className="w-44 h-44" role="img" aria-label={`Mô hình lớp vỏ nguyên tử ${active.nameVi}`}>
            <circle cx="90" cy="90" r="18" fill="#8C3B47" stroke="#C99A43" strokeWidth="2.5" />
            <text x="90" y="95" textAnchor="middle" fill="#FFF8E7" fontSize="14" fontWeight="bold">
              {active.symbol}
            </text>
            {active.shells.map((eCount, idx) => {
              const r = 30 + idx * 12;
              return (
                <g key={idx} className={spinShells ? "animate-spin-slow" : ""} style={spinShells ? { animationDuration: `${14 + idx * 6}s` } : undefined}>
                  <circle cx="90" cy="90" r={r} fill="none" stroke="#243447" strokeOpacity="0.35" strokeDasharray="3 2" />
                  {Array.from({ length: Math.min(eCount, 12) }).map((_, ei) => {
                    const ang = (ei / Math.min(eCount, 12)) * Math.PI * 2;
                    return <circle key={ei} cx={90 + r * Math.cos(ang)} cy={90 + r * Math.sin(ang)} r="3" fill="#426B57" />;
                  })}
                </g>
              );
            })}
          </svg>
          <div className="flex items-center gap-2 mt-1">
            <button
              type="button"
              onClick={() => setSpinShells((s) => !s)}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-[#FFF8E7] border border-[#C99A43]/60 text-[#243447] font-semibold cursor-pointer"
            >
              {spinShells ? "Dừng quay e⁻" : "Quay lớp vỏ e⁻"}
            </button>
            <button
              type="button"
              onClick={() => setCompareEl(selected)}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-[#243447] text-[#F6CD91] font-semibold cursor-pointer"
            >
              Ghim so sánh ({selected.symbol})
            </button>
          </div>
          <p className="text-[11px] text-center text-[#74513C] mt-1">
            * Mô hình lớp vỏ Bohr minh họa trực quan (khác với phân bố đám mây orbital cơ học lượng tử).
          </p>
        </div>

        <div className="md:col-span-8 space-y-2">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-mono text-sm px-2.5 py-0.5 rounded bg-[#243447] text-[#FFF8E7]">Z = {active.number}</span>
            <h3 className="font-serif text-2xl font-bold text-[#243447]">
              {active.nameVi} ({active.symbol} — {active.nameEn})
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
            <div className="rounded-lg bg-[#FFF8E7] border border-[#C99A43]/40 p-2">Khối lượng: <strong>{active.atomicMass} u</strong></div>
            <div className="rounded-lg bg-[#FFF8E7] border border-[#C99A43]/40 p-2">Chu kỳ {active.period} · Nhóm {active.group}</div>
            <div className="rounded-lg bg-[#FFF8E7] border border-[#C99A43]/40 p-2">Độ âm điện: <strong>{active.electronegativity ?? "—"}</strong></div>
            <div className="rounded-lg bg-[#FFF8E7] border border-[#C99A43]/40 p-2">Phát hiện: <strong>{active.discoveryYear ? (active.discoveryYear < 0 ? `${Math.abs(active.discoveryYear)} TCN` : active.discoveryYear) : "Cổ đại"}</strong></div>
          </div>
          <div className="text-sm text-[#282622]">
            <strong>Cấu hình electron:</strong> <span className="font-mono">{active.electronConfig}</span> · Lớp vỏ: <span className="font-mono">[{active.shells.join(", ")}]</span>
          </div>
          <p className="text-sm text-[#4A433B]"><strong>Ứng dụng:</strong> {active.applicationsVi}</p>
          <p className="text-xs text-[#74513C]">{active.isotopesSummaryVi}</p>
          {compareEl && compareEl.number !== selected.number && (
            <div className="mt-2 rounded-xl bg-[#243447] text-[#FFF8E7] p-3 text-xs font-mono grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>So sánh: <strong className="text-[#F6CD91]">{selected.symbol} (Z={selected.number})</strong> vs <strong className="text-[#A9D9EE]">{compareEl.symbol} (Z={compareEl.number})</strong></div>
              <div>Khối lượng: <strong>{selected.atomicMass}u</strong> vs <strong>{compareEl.atomicMass}u</strong></div>
              <div>Độ âm điện: <strong>{selected.electronegativity ?? "—"}</strong> vs <strong>{compareEl.electronegativity ?? "—"}</strong></div>
            </div>
          )}
        </div>
      </AcademyCard>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-[880px] space-y-3">
          <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(18, minmax(0, 1fr))" }}>
            {mainGrid.map(renderTile)}
          </div>
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#74513C]">Họ Lantan (57–71)</div>
            <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}>
              {lanthanides.map((el) => (
                <button key={el.number} type="button" onClick={() => setSelected(el)} style={{ backgroundColor: getCellBg(el) }} className={`rounded-lg border p-1 text-left cursor-pointer ${selected.number === el.number ? "border-[#243447] ring-2 ring-[#C99A43]" : "border-[#74513C]/35"}`}>
                  <div className="text-[9px] font-mono">{el.number}</div>
                  <div className="font-serif font-bold text-sm text-[#243447]">{el.symbol}</div>
                  <div className="text-[8px] truncate">{el.nameVi}</div>
                </button>
              ))}
            </div>
            <div className="text-xs font-semibold text-[#74513C] pt-1">Họ Actini (89–103)</div>
            <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}>
              {actinides.map((el) => (
                <button key={el.number} type="button" onClick={() => setSelected(el)} style={{ backgroundColor: getCellBg(el) }} className={`rounded-lg border p-1 text-left cursor-pointer ${selected.number === el.number ? "border-[#243447] ring-2 ring-[#C99A43]" : "border-[#74513C]/35"}`}>
                  <div className="text-[9px] font-mono">{el.number}</div>
                  <div className="font-serif font-bold text-sm text-[#243447]">{el.symbol}</div>
                  <div className="text-[8px] truncate">{el.nameVi}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * CHE14 — Interactive pH Scale & Color Indicators
 * ==========================================================================*/
export function PhScaleSim({ onTelemetry, onSaveRequest }: SimCallbacks) {
  const [ph, setPh] = useState(7.0);
  const [indicator, setIndicator] = useState<IndicatorId>("universal");
  const state = evaluatePhState(ph, indicator);

  const handlePhChange = (val: number) => {
    setPh(val);
    onTelemetry?.({ ph: val, indicator }, { ph: val, region: evaluatePhState(val, indicator).regionVi });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(PH_INDICATORS) as IndicatorId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setIndicator(id)}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
              indicator === id ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
            }`}
          >
            {PH_INDICATORS[id].nameVi}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-4 flex flex-col items-center">
          <svg viewBox="0 0 260 220" className="w-60 h-52" role="img" aria-label={`Cốc dung dịch ở pH ${state.ph}`}>
            <path d="M 55 28 L 55 186 Q 55 200 70 200 L 190 200 Q 205 200 205 186 L 205 28" fill="none" stroke="#243447" strokeWidth="4" />
            <rect x="60" y="76" width="140" height="120" rx="10" fill={state.colorHex} fillOpacity="0.82" className="transition-colors duration-300" />
            {Array.from({ length: state.hParticles }).map((_, i) => (
              <g key={`h-${i}`} transform={`translate(${75 + (i % 5) * 26}, ${92 + Math.floor(i / 5) * 28})`}>
                <circle cx="0" cy="0" r="8" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="1.2" />
                <text x="-5" y="3" fontSize="8" fill="#FFF8E7" fontWeight="bold">H⁺</text>
              </g>
            ))}
            {Array.from({ length: state.ohParticles }).map((_, i) => (
              <g key={`oh-${i}`} transform={`translate(${185 - (i % 5) * 24}, ${180 - Math.floor(i / 5) * 26})`}>
                <circle cx="0" cy="0" r="9" fill="#243447" stroke="#A9D9EE" strokeWidth="1.2" />
                <text x="-8" y="3" fontSize="7.5" fill="#FFF8E7" fontWeight="bold">OH⁻</text>
              </g>
            ))}
            <rect x="122" y="10" width="16" height="90" rx="4" fill="#243447" stroke="#C99A43" strokeWidth="2" />
          </svg>
          <div className="text-center mt-2">
            <span className="font-mono text-2xl font-bold text-[#243447]">pH = {state.ph}</span>
            <span className="block text-sm font-semibold text-[#8C3B47]">{state.regionVi} · {state.colorNameVi}</span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <ParameterSlider label="Điều chỉnh thang pH (25 °C)" symbol="pH" value={ph} min={0} max={14} step={0.1} unit="" onChange={handlePhChange} />

          <div className="grid gap-0.5 rounded-xl overflow-hidden border border-[#C99A43]/60" style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}>
            {Array.from({ length: 15 }).map((_, val) => (
              <button
                key={val}
                type="button"
                onClick={() => handlePhChange(val)}
                style={{ backgroundColor: PH_INDICATORS[indicator].getColor(val) }}
                className="py-2 text-center text-[11px] font-mono font-bold text-[#FFF8E7] drop-shadow cursor-pointer"
              >
                {val}
              </button>
            ))}
          </div>

          <div>
            <div className="text-xs font-semibold text-[#74513C] mb-1.5">Chọn nhanh mẫu dung dịch quen thuộc:</div>
            <div className="flex flex-wrap gap-2">
              {PH_SAMPLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handlePhChange(s.ph)}
                  className="px-3 py-1.5 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/50 text-xs font-semibold text-[#243447] hover:bg-[#F4E4C1] cursor-pointer"
                >
                  {s.nameVi} (pH {s.ph})
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#F4E4C1]/50 border border-[#C99A43]/50 p-3.5 text-sm space-y-1">
            <div className="font-mono text-xs text-[#243447]">
              [H⁺] = <strong>{state.hConc.toExponential(1)} M</strong> · [OH⁻] = <strong>{state.ohConc.toExponential(1)} M</strong> · pOH = <strong>{state.pOH}</strong>
            </div>
            <p className="text-[#4A433B]">{state.transitionNoteVi}</p>
          </div>

          {onSaveRequest && (
            <AcademyButton
              variant="gold"
              onClick={() => onSaveRequest({ parameters: { ph, indicator }, results: { ph: state.ph, region: state.regionVi }, csv: `ph,indicator,region\n${state.ph},${indicator},${state.regionVi}` })}
            >
              Lưu mẫu đo pH vào Sổ thí nghiệm
            </AcademyButton>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * CHE08 — Chemical Equation Balancing with Animated Atom Counter & Molecular Spheres
 * ==========================================================================*/
export function EquationBalancerSim({ onTelemetry }: SimCallbacks) {
  const [eqIndex, setEqIndex] = useState(0);
  const eq = CHEMICAL_EQUATIONS[eqIndex];
  const totalTerms = eq.reactants.length + eq.products.length;
  const [coeffs, setCoeffs] = useState<number[]>(() => Array(totalTerms).fill(1));

  const switchEq = (idx: number) => {
    setEqIndex(idx);
    const nextEq = CHEMICAL_EQUATIONS[idx];
    setCoeffs(Array(nextEq.reactants.length + nextEq.products.length).fill(1));
  };

  const result = evaluateEquationBalance(eq, coeffs);

  const updateCoeff = (i: number, delta: number) => {
    setCoeffs((prev) => {
      const next = [...prev];
      next[i] = Math.max(1, Math.min(8, (next[i] ?? 1) + delta));
      onTelemetry?.({ equation: eq.id }, { balanced: evaluateEquationBalance(eq, next).isBalanced });
      return next;
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {CHEMICAL_EQUATIONS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => switchEq(idx)}
            className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
              idx === eqIndex ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
            }`}
          >
            {item.titleVi}
          </button>
        ))}
      </div>

      <AcademyCard className="p-6 text-center space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {eq.reactants.map((r, idx) => (
            <React.Fragment key={r.formula}>
              {idx > 0 && <span className="font-serif text-2xl font-bold text-[#74513C]">+</span>}
              <div className="rounded-2xl bg-[#FFF8E7] border border-[#C99A43]/60 px-3 py-2 flex items-center gap-2">
                <button type="button" onClick={() => updateCoeff(idx, -1)} aria-label={`Giảm hệ số ${r.formula}`} className="w-8 h-8 rounded-lg bg-[#F4E4C1] font-bold text-[#243447] cursor-pointer">−</button>
                <span className="font-mono text-xl font-bold text-[#8C3B47] w-6">{coeffs[idx]}</span>
                <button type="button" onClick={() => updateCoeff(idx, +1)} aria-label={`Tăng hệ số ${r.formula}`} className="w-8 h-8 rounded-lg bg-[#426B57] text-[#FFF8E7] font-bold cursor-pointer">+</button>
                <div className="text-left pl-1">
                  <div className="font-mono font-bold text-lg text-[#243447]">{r.formula}</div>
                  <div className="text-[11px] text-[#74513C]">{r.nameVi}</div>
                </div>
              </div>
            </React.Fragment>
          ))}

          <span className="font-serif text-3xl font-bold text-[#426B57] px-2">→</span>

          {eq.products.map((p, idx) => {
            const cIdx = eq.reactants.length + idx;
            return (
              <React.Fragment key={p.formula}>
                {idx > 0 && <span className="font-serif text-2xl font-bold text-[#74513C]">+</span>}
                <div className="rounded-2xl bg-[#FFF8E7] border border-[#C99A43]/60 px-3 py-2 flex items-center gap-2">
                  <button type="button" onClick={() => updateCoeff(cIdx, -1)} aria-label={`Giảm hệ số ${p.formula}`} className="w-8 h-8 rounded-lg bg-[#F4E4C1] font-bold text-[#243447] cursor-pointer">−</button>
                  <span className="font-mono text-xl font-bold text-[#426B57] w-6">{coeffs[cIdx]}</span>
                  <button type="button" onClick={() => updateCoeff(cIdx, +1)} aria-label={`Tăng hệ số ${p.formula}`} className="w-8 h-8 rounded-lg bg-[#426B57] text-[#FFF8E7] font-bold cursor-pointer">+</button>
                  <div className="text-left pl-1">
                    <div className="font-mono font-bold text-lg text-[#243447]">{p.formula}</div>
                    <div className="text-[11px] text-[#74513C]">{p.nameVi}</div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Visual Molecular Count Spheres */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-1.5 bg-[#FFF8E7] px-3 py-2 rounded-xl border border-[#C99A43]/40">
            <span className="text-[#74513C] font-bold mr-1">Vế trái:</span>
            {result.rows.map((r) => (
              <span key={`l-${r.symbol}`} className="px-2 py-0.5 rounded bg-[#243447] text-[#FFF8E7]">
                {r.symbol} × {r.left}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 bg-[#FFF8E7] px-3 py-2 rounded-xl border border-[#C99A43]/40">
            <span className="text-[#74513C] font-bold mr-1">Vế phải:</span>
            {result.rows.map((r) => (
              <span key={`r-${r.symbol}`} className={`px-2 py-0.5 rounded ${r.balanced ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#8C3B47] text-[#FFF8E7]"}`}>
                {r.symbol} × {r.right}
              </span>
            ))}
          </div>
        </div>

        {result.isBalanced ? (
          <div className="rounded-xl bg-[#426B57]/15 border border-[#426B57] p-3 text-[#2E5240] font-semibold flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Phương trình đã cân bằng hoàn hảo! {eq.explanationVi}
          </div>
        ) : (
          <div className="text-sm text-[#8C3B47] font-medium">
            Chưa cân bằng — hãy điều chỉnh hệ số sao cho số nguyên tử ở Vế trái và Vế phải khớp nhau!
          </div>
        )}
      </AcademyCard>

      <div className="overflow-x-auto">
        <table className="w-full rounded-2xl overflow-hidden border border-[#C99A43]/50 bg-[#FFFDF7] text-sm">
          <thead className="bg-[#243447] text-[#FFF8E7]">
            <tr>
              <th className="p-3 text-left">Nguyên tố</th>
              <th className="p-3 text-right">Vế trái (Chất tham gia)</th>
              <th className="p-3 text-right">Vế phải (Sản phẩm)</th>
              <th className="p-3 text-center">Trạng thái bảo toàn</th>
            </tr>
          </thead>
          <tbody>
            {result.rows.map((row) => (
              <tr key={row.symbol} className="border-t border-[#C99A43]/25">
                <td className="p-3 font-mono font-bold text-[#243447]">{row.symbol}</td>
                <td className="p-3 text-right font-mono">{row.left}</td>
                <td className="p-3 text-right font-mono">{row.right}</td>
                <td className="p-3 text-center font-semibold">
                  {row.balanced ? <span className="text-[#426B57]">✓ Bảo toàn</span> : <span className="text-[#8C3B47]">Chưa khớp</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================================
 * CHE07 — 3D Molecular Builder (Preset 3D Viewer + Interactive Atom/Bond Sandbox with Valence Check)
 * ==========================================================================*/
interface CustomAtom {
  id: string;
  element: "H" | "O" | "C" | "N";
  x: number;
  y: number;
}
interface CustomBond {
  from: string;
  to: string;
  order: 1 | 2;
}
const MAX_VALENCE: Record<CustomAtom["element"], number> = { H: 1, O: 2, N: 3, C: 4 };
const ATOM_COLORS: Record<CustomAtom["element"], string> = { H: "#F5F7FA", O: "#D64545", C: "#3A3F47", N: "#3B74B8" };

export function MolecularBuilderSim() {
  const [builderTab, setBuilderTab] = useState<"presets" | "sandbox">("presets");
  const [selectedId, setSelectedId] = useState("h2o");
  const [rotY, setRotY] = useState(25);
  const [rotX, setRotX] = useState(15);
  const [zoom, setZoom] = useState(1.0);
  const [customFormula, setCustomFormula] = useState("H2O");

  // Interactive Custom Atom & Bond Builder state
  const [atoms, setAtoms] = useState<CustomAtom[]>([
    { id: "c1", element: "O", x: 180, y: 110 },
    { id: "c2", element: "H", x: 115, y: 160 },
    { id: "c3", element: "H", x: 245, y: 160 },
  ]);
  const [bonds, setBonds] = useState<CustomBond[]>([
    { from: "c1", to: "c2", order: 1 },
    { from: "c1", to: "c3", order: 1 },
  ]);
  const [selectedAtomId, setSelectedAtomId] = useState<string | null>(null);

  const mol = MOLECULE_TEMPLATES.find((m) => m.id === selectedId) ?? MOLECULE_TEMPLATES[2];
  const molarInfo = calculateMolarMass(customFormula || mol.formula);

  const addAtom = (el: CustomAtom["element"]) => {
    const id = `a-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const angle = atoms.length * 1.1;
    setAtoms((prev) => [
      ...prev,
      { id, element: el, x: Math.round(180 + Math.cos(angle) * 75), y: Math.round(120 + Math.sin(angle) * 60) },
    ]);
  };

  const handleAtomClick = (id: string) => {
    if (!selectedAtomId) {
      setSelectedAtomId(id);
      return;
    }
    if (selectedAtomId === id) {
      setSelectedAtomId(null);
      return;
    }
    setBonds((prev) => {
      const existing = prev.find((b) => (b.from === selectedAtomId && b.to === id) || (b.from === id && b.to === selectedAtomId));
      if (existing) {
        if (existing.order === 1) return prev.map((b) => (b === existing ? { ...b, order: 2 } : b));
        return prev.filter((b) => b !== existing);
      }
      return [...prev, { from: selectedAtomId, to: id, order: 1 }];
    });
    setSelectedAtomId(null);
  };

  // Compute valence validation for every atom in sandbox
  const valenceReport = useMemo(() => {
    const bondOrders: Record<string, number> = {};
    for (const a of atoms) bondOrders[a.id] = 0;
    for (const b of bonds) {
      bondOrders[b.from] = (bondOrders[b.from] ?? 0) + b.order;
      bondOrders[b.to] = (bondOrders[b.to] ?? 0) + b.order;
    }
    const invalidAtoms = atoms.filter((a) => bondOrders[a.id] > MAX_VALENCE[a.element]);
    const unsatisfied = atoms.filter((a) => bondOrders[a.id] < MAX_VALENCE[a.element]);
    const counts: Record<string, number> = {};
    atoms.forEach((a) => { counts[a.element] = (counts[a.element] ?? 0) + 1; });
    const formulaStr = ["C", "H", "N", "O"]
      .filter((k) => counts[k])
      .map((k) => `${k}${counts[k] > 1 ? counts[k] : ""}`)
      .join("");
    return { bondOrders, invalidAtoms, unsatisfied, formulaStr, molar: calculateMolarMass(formulaStr) };
  }, [atoms, bonds]);

  const project = (x: number, y: number, z: number) => {
    const ry = (rotY * Math.PI) / 180;
    const rx = (rotX * Math.PI) / 180;
    const x1 = x * Math.cos(ry) - z * Math.sin(ry);
    const z1 = x * Math.sin(ry) + z * Math.cos(ry);
    const y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
    const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
    const scale = (68 * zoom) / (3.8 - z2 * 0.45);
    return { sx: 180 + x1 * scale, sy: 120 - y2 * scale, depth: z2, scale };
  };

  const projectedAtoms = mol.atoms.map((a) => ({ ...a, ...project(a.x, a.y, a.z) })).sort((a, b) => a.depth - b.depth);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setBuilderTab("presets")}
          className={`px-4 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${builderTab === "presets" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"}`}
        >
          Thư viện Phân tử 3D (7 phân tử chuẩn)
        </button>
        <button
          type="button"
          onClick={() => setBuilderTab("sandbox")}
          className={`px-4 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${builderTab === "sandbox" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"}`}
        >
          Xưởng Tự Lắp Ghép Nguyên Tử & Kiểm tra Hóa trị
        </button>
      </div>

      {builderTab === "sandbox" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/70 bg-[#1F3044] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(["H", "O", "C", "N"] as const).map((el) => (
                  <button
                    key={el}
                    type="button"
                    onClick={() => addAtom(el)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFF8E7] text-[#243447] text-xs font-bold cursor-pointer hover:bg-[#F6CD91]"
                  >
                    <Plus className="w-3.5 h-3.5" /> Thêm {el} (Hóa trị {MAX_VALENCE[el]})
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => { setAtoms([]); setBonds([]); setSelectedAtomId(null); }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#8C3B47] text-[#FFF8E7] text-xs font-semibold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Xóa bàn
              </button>
            </div>
            <p className="text-xs text-[#F4E4C1]/85">
              Cách nối liên kết: Nhấp chọn nguyên tử thứ 1, sau đó nhấp nguyên tử thứ 2 để tạo liên kết đơn (nhấp lại lần nữa thành liên kết đôi, lần 3 sẽ tháo liên kết).
            </p>
            <svg viewBox="0 0 360 230" className="w-full h-auto block rounded-xl bg-[#162333]" role="img" aria-label="Bàn lắp ghép nguyên tử">
              {bonds.map((b, idx) => {
                const a1 = atoms.find((x) => x.id === b.from);
                const a2 = atoms.find((x) => x.id === b.to);
                if (!a1 || !a2) return null;
                return (
                  <g key={idx}>
                    <line x1={a1.x} y1={a1.y} x2={a2.x} y2={a2.y} stroke="#F6CD91" strokeWidth={b.order === 2 ? 9 : 4.5} strokeLinecap="round" />
                    {b.order === 2 && <line x1={a1.x} y1={a1.y} x2={a2.x} y2={a2.y} stroke="#162333" strokeWidth="3" />}
                  </g>
                );
              })}
              {atoms.map((a) => {
                const used = valenceReport.bondOrders[a.id] ?? 0;
                const invalid = used > MAX_VALENCE[a.element];
                return (
                  <g key={a.id} onClick={() => handleAtomClick(a.id)} className="cursor-pointer">
                    <circle
                      cx={a.x}
                      cy={a.y}
                      r={a.element === "H" ? 16 : 21}
                      fill={ATOM_COLORS[a.element]}
                      stroke={invalid ? "#FF4D4D" : selectedAtomId === a.id ? "#F6CD91" : "#243447"}
                      strokeWidth={invalid || selectedAtomId === a.id ? 4 : 2}
                    />
                    <text x={a.x} y={a.y + 5} textAnchor="middle" fontSize="13" fontWeight="bold" fill={a.element === "H" ? "#243447" : "#FFF8E7"}>
                      {a.element}
                    </text>
                    <text x={a.x + 17} y={a.y - 12} fontSize="10" fill={invalid ? "#FF7B7B" : "#B8D8B2"} fontFamily="monospace">
                      {used}/{MAX_VALENCE[a.element]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <AcademyCard className="p-5 space-y-3">
              <h3 className="font-serif text-xl font-bold text-[#243447]">Kiểm định Cấu trúc & Hóa trị</h3>
              <div className="font-mono text-sm bg-[#FFF8E7] p-3 rounded-xl border border-[#C99A43]/40">
                Công thức gộp: <strong>{valenceReport.formulaStr || "(Trống)"}</strong> · M ={" "}
                <strong>{valenceReport.molar.valid ? `${valenceReport.molar.molarMass} g/mol` : "0 g/mol"}</strong>
              </div>
              {valenceReport.invalidAtoms.length > 0 ? (
                <div className="rounded-xl bg-[#8C3B47]/15 border border-[#8C3B47] p-3 text-sm text-[#8C3B47] flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>
                    <strong>Cấu trúc vượt hóa trị!</strong> Nguyên tử {valenceReport.invalidAtoms.map((a) => `${a.element} (${valenceReport.bondOrders[a.id]}/${MAX_VALENCE[a.element]})`).join(", ")} có quá nhiều liên kết so với quy tắc hóa trị cơ bản (H=I, O=II, N=III, C=IV).
                  </span>
                </div>
              ) : atoms.length > 0 && valenceReport.unsatisfied.length === 0 ? (
                <div className="rounded-xl bg-[#426B57]/15 border border-[#426B57] p-3 text-sm text-[#2E5240] flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  Phân tử thỏa mãn đầy đủ hóa trị cơ bản (H=I, O=II, N=III, C=IV)!
                </div>
              ) : (
                <p className="text-sm text-[#5A4636]">Một số nguyên tử vẫn còn hóa trị tự do chưa nối đủ liên kết.</p>
              )}
              <p className="text-xs text-[#74513C] leading-relaxed">
                Lưu ý học thuật: Quy tắc hóa trị cố định (octet đơn giản) đúng với đa số phân tử phổ thông như H₂O, CO₂, CH₄, NH₃, nhưng có ngoại lệ ở các hợp chất mở rộng lớp vỏ (như SF₆, PCl₅).
              </p>
            </AcademyCard>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {MOLECULE_TEMPLATES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => { setSelectedId(m.id); setCustomFormula(m.formula); }}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
                  selectedId === m.id ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
                }`}
              >
                {m.nameVi}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 rounded-2xl border border-[#C99A43]/60 bg-gradient-to-br from-[#1F3044] to-[#2F4660] p-4">
              <svg viewBox="0 0 360 240" className="w-full h-auto block" role="img" aria-label={`Mô hình phân tử ${mol.nameVi}`}>
                {mol.bonds.map((b, i) => {
                  const a1 = mol.atoms.find((a) => a.id === b.from)!;
                  const a2 = mol.atoms.find((a) => a.id === b.to)!;
                  const p1 = project(a1.x, a1.y, a1.z);
                  const p2 = project(a2.x, a2.y, a2.z);
                  return (
                    <g key={i}>
                      <line x1={p1.sx} y1={p1.sy} x2={p2.sx} y2={p2.sy} stroke="#F4E4C1" strokeWidth={b.order === 1 ? 5 : b.order === 2 ? 9 : 13} strokeLinecap="round" />
                      {b.order >= 2 && <line x1={p1.sx} y1={p1.sy} x2={p2.sx} y2={p2.sy} stroke="#243447" strokeWidth="3" />}
                    </g>
                  );
                })}
                {projectedAtoms.map((a) => (
                  <g key={a.id}>
                    <circle cx={a.sx} cy={a.sy} r={a.radius * 46 * zoom} fill={a.color} stroke="#243447" strokeWidth="2.5" />
                    <text x={a.sx} y={a.sy + 5} textAnchor="middle" fontSize="14" fontWeight="bold" fill={a.element === "H" ? "#243447" : "#FFF8E7"}>
                      {a.element}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="grid grid-cols-3 gap-2 mt-3">
                <ParameterSlider label="Xoay Y" value={rotY} min={-180} max={180} step={5} unit="°" onChange={setRotY} />
                <ParameterSlider label="Xoay X" value={rotX} min={-90} max={90} step={5} unit="°" onChange={setRotX} />
                <ParameterSlider label="Phóng đại" value={zoom} min={0.6} max={1.5} step={0.1} unit="×" onChange={setZoom} />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <AcademyCard className="p-5 space-y-2.5">
                <h3 className="font-serif text-xl font-bold text-[#243447]">{mol.nameVi}</h3>
                <div className="grid grid-cols-2 gap-2 text-sm font-mono">
                  <div className="rounded-lg bg-[#FFF8E7] p-2.5 border border-[#C99A43]/35">Hình học: <strong>{mol.geometryVi}</strong></div>
                  <div className="rounded-lg bg-[#FFF8E7] p-2.5 border border-[#C99A43]/35">Góc liên kết: <strong>{mol.bondAngleDeg ?? "—"}°</strong></div>
                  <div className="rounded-lg bg-[#FFF8E7] p-2.5 border border-[#C99A43]/35">Phân cực: <strong>{mol.polarityVi}</strong></div>
                  <div className="rounded-lg bg-[#FFF8E7] p-2.5 border border-[#C99A43]/35">Khối lượng mol: <strong>{calculateMolarMass(mol.formula).molarMass} g/mol</strong></div>
                </div>
                <p className="text-sm text-[#4A433B] leading-relaxed">{mol.valenceNoteVi}</p>
              </AcademyCard>

              <AcademyCard className="p-5 space-y-3">
                <h4 className="font-serif font-bold text-[#243447]">Máy tính Khối lượng Mol bất kỳ</h4>
                <input
                  value={customFormula}
                  onChange={(e) => setCustomFormula(e.target.value)}
                  placeholder="Nhập công thức: H2O, CO2, Ca(OH)2, NaCl..."
                  className="w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-3 py-2 font-mono text-sm"
                />
                {molarInfo.valid ? (
                  <div className="text-sm font-mono text-[#243447] bg-[#426B57]/12 rounded-xl p-3">
                    M({customFormula}) = <strong>{molarInfo.molarMass} g/mol</strong> (
                    {molarInfo.composition.map((c) => `${c.count}×${c.symbol}(${c.atomicMass})`).join(" + ")})
                  </div>
                ) : (
                  <div className="text-xs text-[#8C3B47]">Nhập công thức hóa học hợp lệ (vd: H2O, CH4, NaOH, Ca(OH)2).</div>
                )}
              </AcademyCard>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ============================================================================
 * CHE17 — Virtual Chemistry Laboratory with Drag-and-Drop Beaker Mixing
 * ==========================================================================*/
export function VirtualChemistryLabSim() {
  const [beakerContents, setBeakerContents] = useState<string[]>(["vinegar", "baking-soda"]);
  const [dragOver, setDragOver] = useState(false);

  const addSubstance = (id: string) => {
    setBeakerContents((prev) => {
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const outcome = beakerContents.length === 2 ? simulateLabMix(beakerContents[0], beakerContents[1]) : null;
  const subA = VIRTUAL_LAB_SUBSTANCES.find((s) => s.id === beakerContents[0]);
  const subB = VIRTUAL_LAB_SUBSTANCES.find((s) => s.id === beakerContents[1]);

  return (
    <div className="space-y-5">
      <div className="rounded-xl bg-[#426B57]/12 border border-[#426B57]/40 p-3.5 text-sm text-[#2E5240]">
        <strong>Phòng thí nghiệm Hóa học Ảo An toàn:</strong> Kéo thả (hoặc bấm chọn) 2 lọ hóa chất vào cốc thủy tinh để quan sát sủi bọt CO₂, kết tủa xanh Cu(OH)₂, đổi màu chỉ thị và nhiệt kế theo kịch bản đã thẩm định.
      </div>

      {/* Draggable Reagent Shelf */}
      <div>
        <div className="text-xs font-bold text-[#74513C] mb-2">Kệ Hóa chất Giáo dục (Kéo thả vào cốc hoặc bấm để rót):</div>
        <div className="flex flex-wrap gap-2">
          {VIRTUAL_LAB_SUBSTANCES.map((s) => (
            <button
              key={s.id}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData("text/plain", s.id)}
              onClick={() => addSubstance(s.id)}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold cursor-grab active:cursor-grabbing transition-all ${
                beakerContents.includes(s.id)
                  ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]"
                  : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/60 hover:bg-[#F4E4C1]"
              }`}
            >
              <span className="font-mono font-bold mr-1">{s.formula}</span> · {s.nameVi.split("(")[0].trim()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Drop-zone Virtual Beaker & Instruments */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const id = e.dataTransfer.getData("text/plain");
            if (id) addSubstance(id);
          }}
          className={`lg:col-span-5 rounded-2xl border-2 border-dashed p-5 flex flex-col items-center justify-between transition-colors ${
            dragOver ? "border-[#426B57] bg-[#426B57]/10" : "border-[#C99A43]/80 bg-[#FFFDF7]"
          }`}
        >
          <div className="text-xs font-mono text-[#74513C]">
            Trong cốc: {beakerContents.length === 0 ? "Trống (Thả hóa chất vào đây)" : [subA?.formula, subB?.formula].filter(Boolean).join(" + ")}
          </div>
          <svg viewBox="0 0 250 205" className="w-56 h-44 my-2" role="img" aria-label="Cốc thí nghiệm kéo thả cùng nhiệt kế và đầu đo pH">
            {/* Digital pH Probe dipped on left */}
            <rect x="8" y="22" width="44" height="28" rx="6" fill="#243447" stroke="#C99A43" strokeWidth="1.8" />
            <text x="30" y="34" textAnchor="middle" fill="#A9D9EE" fontSize="8" fontFamily="monospace">pH</text>
            <text x="30" y="45" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace" fontWeight="bold">
              {outcome && !("unsupported" in outcome)
                ? outcome.resultingPh
                : subA?.ph ?? "—"}
            </text>
            <path d="M 30 50 L 30 62 L 66 62 L 66 146" fill="none" stroke="#243447" strokeWidth="2.5" />
            <circle cx="66" cy="148" r="4" fill="#426B57" />

            {/* Thermometer on right */}
            <rect x="204" y="18" width="12" height="120" rx="6" fill="#EDF2F7" stroke="#243447" strokeWidth="2" />
            <circle cx="210" cy="144" r="9" fill="#8C3B47" />
            <rect
              x="207"
              y={outcome && !("unsupported" in outcome) ? 70 - outcome.tempDeltaC * 5 : 70}
              width="6"
              height={outcome && !("unsupported" in outcome) ? 74 + outcome.tempDeltaC * 5 : 74}
              fill="#8C3B47"
            />
            <text x="210" y="168" textAnchor="middle" fill="#8C3B47" fontSize="10" fontFamily="monospace" fontWeight="bold">
              {outcome && !("unsupported" in outcome) ? `${(25 + outcome.tempDeltaC).toFixed(1)}°C` : "25.0°C"}
            </text>

            {/* Beaker */}
            <path d="M 55 28 L 55 168 Q 55 182 70 182 L 166 182 Q 181 182 181 168 L 181 28" fill="none" stroke="#243447" strokeWidth="4" />
            {[60, 95, 130].map((gy, gi) => (
              <line key={gi} x1="58" y1={gy} x2="68" y2={gy} stroke="#243447" strokeOpacity="0.4" strokeWidth="1.5" />
            ))}
            {beakerContents.length > 0 && (
              <rect
                x="60"
                y={beakerContents.length === 2 ? 78 : 118}
                width="116"
                height={beakerContents.length === 2 ? 98 : 58}
                rx="8"
                fill={outcome && !("unsupported" in outcome) ? outcome.resultColorHex : subA?.colorHex || "#E8F4FA"}
                stroke="#C99A43"
                strokeOpacity="0.45"
              />
            )}
            {outcome && !("unsupported" in outcome) && outcome.phenomena.includes("bubbles") && (
              <>
                <circle cx="88" cy="148" r="5" fill="#FFF8E7" className="animate-bubble-rise" />
                <circle cx="118" cy="155" r="7" fill="#FFF8E7" className="animate-bubble-rise" style={{ animationDelay: "0.4s" }} />
                <circle cx="144" cy="145" r="5" fill="#FFF8E7" className="animate-bubble-rise" style={{ animationDelay: "0.8s" }} />
                <circle cx="104" cy="138" r="4" fill="#FFF8E7" className="animate-bubble-rise" style={{ animationDelay: "1.2s" }} />
              </>
            )}
            {outcome && !("unsupported" in outcome) && outcome.precipitateColorHex && (
              <g>
                <ellipse cx="118" cy="167" rx="52" ry="11" fill={outcome.precipitateColorHex} />
                <circle cx="96" cy="166" r="3" fill="#FFF8E7" opacity="0.5" />
                <circle cx="122" cy="168" r="3.5" fill="#FFF8E7" opacity="0.5" />
                <circle cx="142" cy="165" r="2.8" fill="#FFF8E7" opacity="0.5" />
              </g>
            )}
          </svg>
          <div className="flex gap-2 w-full">
            <AcademyButton variant="secondary" onClick={() => setBeakerContents([])} className="flex-1">
              <RotateCcw className="w-4 h-4" /> Rửa sạch cốc
            </AcademyButton>
            <AcademyButton variant="primary" onClick={() => setBeakerContents(["cuso4", "naoh"])} className="flex-1">
              <Beaker className="w-4 h-4" /> Thử kết tủa Cu(OH)₂
            </AcademyButton>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-5 flex flex-col justify-between gap-4">
          {beakerContents.length < 2 ? (
            <p className="text-sm text-[#5A4636]">
              Hãy thả hoặc chọn đủ <strong>2 hóa chất</strong> vào cốc để xem hiện tượng, phương trình hóa học, nhiệt kế và chỉ số pH!
            </p>
          ) : outcome && "unsupported" in outcome ? (
            <div className="rounded-xl bg-[#F4E4C1]/65 border border-[#C99A43] p-4 text-sm text-[#243447]">
              {outcome.messageVi}
            </div>
          ) : outcome ? (
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#426B57]/15 text-[#2E5240]">
                <Sparkles className="w-3.5 h-3.5" /> Kịch bản giáo dục đã thẩm định
              </div>
              <h4 className="font-serif text-xl font-bold text-[#243447]">{outcome.titleVi}</h4>
              <div className="font-mono text-sm bg-[#243447] text-[#F6CD91] px-3.5 py-2.5 rounded-xl">{outcome.equation}</div>
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                <span className="px-2.5 py-1 rounded-lg bg-[#FFF8E7] border border-[#C99A43]/40">
                  Nhiệt kế: {(25 + outcome.tempDeltaC).toFixed(1)} °C ({outcome.tempDeltaC >= 0 ? "+" : ""}{outcome.tempDeltaC} °C)
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#FFF8E7] border border-[#C99A43]/40">
                  pH sau phản ứng: {outcome.resultingPh}
                </span>
              </div>
              <p className="text-sm text-[#4A433B] leading-relaxed">{outcome.explanationVi}</p>
            </div>
          ) : null}

          <div className="border-t border-[#C99A43]/30 pt-3 text-xs text-[#74513C] space-y-1">
            {subA && <div><strong>{subA.nameVi}:</strong> M = {subA.molarMass} g/mol · pH {subA.ph} · {subA.safetyVi}</div>}
            {subB && <div><strong>{subB.nameVi}:</strong> M = {subB.molarMass} g/mol · pH {subB.ph} · {subB.safetyVi}</div>}
            <div className="pt-1">Gợi ý kịch bản: {APPROVED_LAB_SCENARIOS.map((sc) => sc.titleVi).join(" · ")}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * Parametric Chemistry Simulation (Dedicated SVG Visuals for all 6 visualKinds)
 * ==========================================================================*/
function ParametricChemistryDiagram({
  visualKind,
  params,
  primaryValue,
}: {
  visualKind: "atom" | "particles" | "solution" | "galvanic" | "enthalpy" | "equilibrium";
  params: Record<string, number>;
  primaryValue: number;
}) {
  if (visualKind === "atom") {
    const p = Math.max(1, Math.min(18, Math.round(params.p ?? 6)));
    const n = Math.max(0, Math.min(22, Math.round(params.n ?? 6)));
    const e = Math.max(0, Math.min(18, Math.round(params.e ?? 6)));
    const shells = e <= 2 ? [e] : e <= 10 ? [2, e - 2] : [2, 8, e - 10];
    const charge = p - e;
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Mô hình nguyên tử Proton, Neutron, Electron">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {/* Bohr shells */}
        {shells.map((count, si) => {
          const r = 34 + si * 22;
          return (
            <g key={si} className="animate-spin-slow" style={{ animationDuration: `${12 + si * 6}s` }}>
              <circle cx="150" cy="95" r={r} fill="none" stroke="#F4E4C1" strokeOpacity="0.32" strokeDasharray="4 3" />
              {Array.from({ length: count }).map((_, ei) => {
                const ang = (ei / Math.max(1, count)) * Math.PI * 2;
                return <circle key={ei} cx={150 + r * Math.cos(ang)} cy={95 + r * Math.sin(ang)} r="4" fill="#A9D9EE" stroke="#FFF8E7" strokeWidth="1" />;
              })}
            </g>
          );
        })}
        {/* Nucleus */}
        <circle cx="150" cy="95" r="20" fill="#8C3B47" stroke="#C99A43" strokeWidth="2.5" />
        <text x="150" y="93" textAnchor="middle" fill="#FFF8E7" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          {p}p⁺
        </text>
        <text x="150" y="105" textAnchor="middle" fill="#F4E4C1" fontSize="9" fontFamily="monospace">
          {n}n⁰
        </text>
        {/* Legend */}
        <g transform="translate(242, 42)" fontSize="10.5" fontFamily="monospace">
          <circle cx="0" cy="0" r="5" fill="#8C3B47" /><text x="10" y="4" fill="#FFF8E7">p⁺ = {p}</text>
          <circle cx="0" cy="24" r="5" fill="#9BA5B4" /><text x="10" y="28" fill="#FFF8E7">n⁰ = {n}</text>
          <circle cx="0" cy="48" r="5" fill="#A9D9EE" /><text x="10" y="52" fill="#FFF8E7">e⁻ = {e}</text>
          <text x="-4" y="84" fill="#F6CD91" fontWeight="bold">
            q = {charge === 0 ? "0" : charge > 0 ? `+${charge}` : charge}
          </text>
        </g>
      </svg>
    );
  }

  if (visualKind === "galvanic") {
    const emf = primaryValue;
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Sơ đồ pin điện hóa Galvani">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {/* Left Beaker Anode (-) */}
        <rect x="34" y="76" width="96" height="92" rx="8" fill="#A9D9EE" fillOpacity="0.22" stroke="#FFF8E7" strokeWidth="2.5" />
        <rect x="38" y="104" width="88" height="60" rx="4" fill="#A9D9EE" fillOpacity="0.45" />
        <rect x="60" y="58" width="16" height="86" rx="3" fill="#B8C4CC" stroke="#FFF8E7" strokeWidth="1.5" />
        <text x="82" y="180" textAnchor="middle" fill="#F3B8B8" fontSize="10" fontFamily="monospace" fontWeight="bold">Anode (−)</text>
        {/* Right Beaker Cathode (+) */}
        <rect x="210" y="76" width="96" height="92" rx="8" fill="#5CA4C9" fillOpacity="0.25" stroke="#FFF8E7" strokeWidth="2.5" />
        <rect x="214" y="104" width="88" height="60" rx="4" fill="#3B74B8" fillOpacity="0.55" />
        <rect x="264" y="58" width="16" height="86" rx="3" fill="#C97A43" stroke="#FFF8E7" strokeWidth="1.5" />
        <text x="258" y="180" textAnchor="middle" fill="#B8D8B2" fontSize="10" fontFamily="monospace" fontWeight="bold">Cathode (+)</text>
        {/* Salt Bridge */}
        <path d="M 104 128 L 104 72 Q 104 58 118 58 L 222 58 Q 236 58 236 72 L 236 128" fill="none" stroke="#F4E4C1" strokeWidth="10" strokeLinecap="round" strokeOpacity="0.7" />
        <text x="170" y="76" textAnchor="middle" fill="#F4E4C1" fontSize="9.5" fontFamily="monospace">Cầu muối</text>
        {/* External Wire & Voltmeter */}
        <path d="M 68 58 L 68 26 L 272 26 L 272 58" fill="none" stroke="#C99A43" strokeWidth="3" />
        <circle cx="170" cy="26" r="18" fill="#FFF8E7" stroke="#C99A43" strokeWidth="2.5" />
        <text x="170" y="30" textAnchor="middle" fill="#243447" fontSize="10" fontFamily="monospace" fontWeight="bold">
          {emf.toFixed(2)}V
        </text>
        <text x="112" y="20" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace">e⁻ →</text>
        <text x="210" y="20" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace">e⁻ →</text>
      </svg>
    );
  }

  if (visualKind === "enthalpy") {
    const hR = params.hReact ?? 300;
    const hP = params.hProd ?? 180;
    const yR = 165 - ((hR - 50) / 450) * 115;
    const yP = 165 - ((hP - 50) / 450) * 115;
    const peakY = Math.max(22, Math.min(yR, yP) - 34);
    const isExo = hP < hR;
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Biểu đồ năng lượng phản ứng Enthalpy">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        <line x1="36" y1="20" x2="36" y2="170" stroke="#FFF8E7" strokeOpacity="0.5" strokeWidth="2" />
        <line x1="36" y1="170" x2="320" y2="170" stroke="#FFF8E7" strokeOpacity="0.5" strokeWidth="2" />
        {/* Energy curve */}
        <path
          d={`M 48 ${yR} L 112 ${yR} C 145 ${yR}, 150 ${peakY}, 178 ${peakY} C 206 ${peakY}, 212 ${yP}, 244 ${yP} L 308 ${yP}`}
          fill="none"
          stroke="#F6CD91"
          strokeWidth="3.5"
        />
        {/* Delta H arrow */}
        <line x1="256" y1={yR} x2="256" y2={yP} stroke={isExo ? "#F3B8B8" : "#A9D9EE"} strokeWidth="3" strokeDasharray="4 2" />
        <line x1="112" y1={yR} x2="262" y2={yR} stroke="#FFF8E7" strokeOpacity="0.25" strokeDasharray="3 3" />
        <text x="52" y={yR - 8} fill="#FFF8E7" fontSize="10" fontFamily="monospace">Tham gia ({hR} kJ)</text>
        <text x="220" y={yP - 8} fill="#B8D8B2" fontSize="10" fontFamily="monospace">Sản phẩm ({hP} kJ)</text>
        <text x="178" y={peakY - 6} textAnchor="middle" fill="#C9B6E4" fontSize="9.5" fontFamily="monospace">E_a</text>
        <text x="264" y={(yR + yP) / 2 + 4} fill={isExo ? "#F3B8B8" : "#A9D9EE"} fontSize="11" fontFamily="monospace" fontWeight="bold">
          ΔH={hP - hR}
        </text>
      </svg>
    );
  }

  if (visualKind === "solution") {
    const v = params.V ?? 1;
    const n = params.n ?? (params.m ? params.m / Math.max(1, params.M ?? 18) : 1);
    const cm = n / Math.max(0.1, v);
    const fillH = Math.min(110, Math.max(30, (v / 5) * 110));
    const opacity = Math.min(0.92, Math.max(0.2, cm * 0.28));
    const dots = Math.min(28, Math.max(4, Math.round(n * 6)));
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Bình dung dịch theo số mol và thể tích">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        <path d="M 105 26 L 105 162 Q 105 174 118 174 L 222 174 Q 235 174 235 162 L 235 26" fill="none" stroke="#FFF8E7" strokeWidth="3.5" />
        <rect x="109" y={170 - fillH} width="122" height={fillH} rx="6" fill="#4B9CD3" fillOpacity={opacity} />
        {Array.from({ length: dots }).map((_, i) => (
          <circle
            key={i}
            cx={120 + ((i * 23) % 100)}
            cy={164 - ((i * 19) % Math.max(20, Math.round(fillH - 12)))}
            r="3.2"
            fill="#F6CD91"
          />
        ))}
        <text x="170" y="20" textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace">
          {dots} cụm hạt biểu trưng · Độ đậm màu tỉ lệ với nồng độ
        </text>
      </svg>
    );
  }

  // particles / equilibrium
  const temp = params.tempC ?? 25;
  const isSolid = temp < 0;
  const isGas = temp >= 100;
  const particleCount = Math.min(24, Math.max(8, Math.round((params.conc ?? 1.2) * 10)));
  return (
    <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Mô hình chuyển động và va chạm hạt vi mô">
      <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
      <rect x="44" y="26" width="252" height="138" rx="12" fill="#14202C" stroke="#C99A43" strokeWidth="2.5" />
      {Array.from({ length: particleCount }).map((_, i) => {
        const cx = isSolid
          ? 110 + (i % 5) * 26
          : isGas
          ? 64 + ((i * 47) % 210)
          : 64 + ((i * 31) % 210);
        const cy = isSolid
          ? 100 + Math.floor(i / 5) * 22
          : isGas
          ? 42 + ((i * 37) % 108)
          : 98 + ((i * 23) % 52);
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="6"
            fill={i % 2 === 0 ? "#A9D9EE" : "#F6CD91"}
            stroke="#FFF8E7"
            strokeWidth="1.2"
          />
        );
      })}
      <text x="170" y="181" textAnchor="middle" fill="#F4E4C1" fontSize="10.5" fontFamily="monospace">
        {isSolid ? "Mạng tinh thể trật tự (Thể Rắn)" : isGas ? "Hạt chuyển động tự do khắp bình (Thể Khí)" : "Hạt trượt linh hoạt & va chạm hiệu quả (Thể Lỏng/Dung dịch)"}
      </text>
    </svg>
  );
}

export function ParametricChemistrySim({ slug }: { slug: string }) {
  const initial = evaluateParametricChemistry(slug);
  const [params, setParams] = useState<Record<string, number>>(initial.params);
  const { spec, output } = evaluateParametricChemistry(slug, params);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-5 space-y-4">
        <h3 className="font-serif text-lg font-bold text-[#243447]">{spec.titleVi}</h3>
        <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3 text-center">
          <MathFormula latex={spec.formulaLatex} displayMode />
        </div>
        <ParametricChemistryDiagram
          visualKind={spec.visualKind}
          params={params}
          primaryValue={output.primaryValue}
        />
        <div className="rounded-2xl bg-[#243447] text-[#FFF8E7] p-4 flex items-center justify-between gap-2">
          <div className="text-xs text-[#F4E4C1]/85">{output.primaryLabelVi}</div>
          <div className="font-mono text-2xl font-bold text-[#F6CD91]">
            {output.primaryValue} {output.primaryUnit}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
          {output.metrics.map((m) => (
            <div key={m.labelVi} className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3">
              <div className="text-[#74513C]">{m.labelVi}</div>
              <div className="font-bold text-sm text-[#243447] mt-0.5">{m.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

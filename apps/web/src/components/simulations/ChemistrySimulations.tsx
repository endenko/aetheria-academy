"use client";
import React, { useEffect, useMemo, useState } from "react";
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
  type ChemistryVisualKind,
  type IndicatorId,
} from "@aetheria/chemistry-engine";
import { AcademyButton, AcademyCard, MathFormula, ParameterSlider } from "@aetheria/ui";
import type { SimCallbacks } from "./PhysicsSimulations";
import { AlertTriangle, Beaker, CheckCircle2, Download, Plus, RotateCcw, Sparkles, Trash2 } from "lucide-react";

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

  const getQuantumBlock = (el: ChemicalElement): "s" | "p" | "d" | "f" => {
    if ((el.number >= 57 && el.number <= 71) || (el.number >= 89 && el.number <= 103)) return "f";
    if (el.group <= 2 || el.number === 2) return "s";
    if (el.group >= 13) return "p";
    return "d";
  };

  const getCellBg = (el: ChemicalElement) => {
    if (mode === "category") return CATEGORY_COLORS[el.category] || "#F4E4C1";
    if (mode === "atomic-number") {
      const frac = el.number / 118;
      // Smooth vintage parchment -> sky -> gold -> rose progression
      const hue = Math.round(205 - frac * 165);
      return `hsl(${hue}, 58%, 84%)`;
    }
    if (mode === "config") {
      const blk = getQuantumBlock(el);
      return blk === "s" ? "#A9D9EE" : blk === "p" ? "#F6CD91" : blk === "d" ? "#F3B8B8" : "#C9B6E4";
    }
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

  const modeLegend: Array<{ color: string; label: string }> =
    mode === "config"
      ? [
          { color: "#A9D9EE", label: "Khối s (Nhóm 1–2, He)" },
          { color: "#F6CD91", label: "Khối p (Nhóm 13–18)" },
          { color: "#F3B8B8", label: "Khối d (Kim loại chuyển tiếp)" },
          { color: "#C9B6E4", label: "Khối f (Lantan & Actini)" },
        ]
      : mode === "state"
      ? [
          { color: "#F4E4C1", label: "Thể Rắn (25°C)" },
          { color: "#F3B8B8", label: "Thể Lỏng (Hg, Br)" },
          { color: "#A9D9EE", label: "Thể Khí" },
        ]
      : mode === "discovery"
      ? [
          { color: "#F6CD91", label: "Cổ đại – Trước 1700" },
          { color: "#A9D9EE", label: "1700 – 1899 (Kỷ nguyên Hóa học cổ điển)" },
          { color: "#C9B6E4", label: "Từ 1900 đến nay (Nguyên tố hiện đại)" },
        ]
      : mode === "atomic-number"
      ? [
          { color: "hsl(204, 58%, 84%)", label: "Nhẹ (Z = 1–30)" },
          { color: "hsl(120, 58%, 84%)", label: "Trung bình (Z = 31–70)" },
          { color: "hsl(40, 58%, 84%)", label: "Nặng & Siêu nặng (Z = 71–118)" },
        ]
      : mode === "electronegativity"
      ? [
          { color: "rgba(140, 59, 71, 0.2)", label: "Độ âm điện thấp (< 1.5)" },
          { color: "rgba(140, 59, 71, 0.45)", label: "Trung bình (1.5 – 2.8)" },
          { color: "rgba(140, 59, 71, 0.7)", label: "Rất cao (> 2.8 — F = 3.98)" },
          { color: "#E5E5E5", label: "Khí hiếm / Chưa xác định" },
        ]
      : mode === "radius"
      ? [
          { color: "rgba(66, 107, 87, 0.2)", label: "Bán kính nhỏ (< 100 pm)" },
          { color: "rgba(66, 107, 87, 0.45)", label: "Trung bình (100 – 200 pm)" },
          { color: "rgba(66, 107, 87, 0.7)", label: "Lớn (> 200 pm — Kim loại kiềm)" },
        ]
      : [
          { color: "#F3B8B8", label: "Kim loại kiềm" },
          { color: "#F6CD91", label: "Kiềm thổ" },
          { color: "#F4E4C1", label: "Chuyển tiếp" },
          { color: "#A9D9EE", label: "Á kim" },
          { color: "#B8D8B2", label: "Phi kim" },
          { color: "#E8D39E", label: "Halogen" },
          { color: "#C9B6E4", label: "Khí hiếm" },
        ];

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

      {/* Dynamic Color Legend for Active Visualization Mode */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/45 px-3.5 py-2 text-xs">
        <span className="font-mono font-bold text-[#74513C] mr-1">Chú giải màu:</span>
        {modeLegend.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-[#FFF8E7] border border-[#C99A43]/30 text-[#243447]">
            <span className="w-3 h-3 rounded-sm border border-[#243447]/30 shrink-0" style={{ backgroundColor: item.color }} />
            {item.label}
          </span>
        ))}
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
          <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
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
            <button
              type="button"
              onClick={() => {
                const lines = [
                  "\uFEFFso_hieu_Z,ky_hieu,ten_viet,ten_anh,khoi_luong_u,chu_ky,nhom,cau_hinh_e,do_am_dien,trang_thai",
                  ...PERIODIC_ELEMENTS.map(
                    (el) =>
                      `${el.number},"${el.symbol}","${el.nameVi}","${el.nameEn}",${el.atomicMass},${el.period},${el.group},"${el.electronConfig}",${el.electronegativity ?? ""},"${el.state}"`
                  ),
                ];
                const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "aetheria-bang-tuan-hoan-118-nguyen-to.csv";
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-[#426B57] text-[#FFF8E7] font-semibold cursor-pointer hover:brightness-110"
            >
              <Download className="w-3 h-3" /> Tải 118 NT (.CSV)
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
          <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
            <div className="rounded-lg bg-[#A9D9EE]/25 border border-[#3B74B8]/35 px-2.5 py-1.5 text-[#243447]">
              Proton: <strong>{active.number} p⁺</strong>
            </div>
            <div className="rounded-lg bg-[#C9B6E4]/25 border border-[#6D5694]/35 px-2.5 py-1.5 text-[#243447]">
              Neutron ≈ <strong>{Math.max(0, Math.round(active.atomicMass) - active.number)} n⁰</strong>
            </div>
            <div className="rounded-lg bg-[#B8D8B2]/30 border border-[#426B57]/35 px-2.5 py-1.5 text-[#243447]">
              Lớp ngoài: <strong>{active.shells[active.shells.length - 1] ?? active.number} e⁻</strong>
            </div>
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
              {lanthanides.map((el) => {
                const match =
                  !query.trim() ||
                  el.symbol.toLowerCase().includes(query.toLowerCase()) ||
                  el.nameVi.toLowerCase().includes(query.toLowerCase()) ||
                  String(el.number) === query.trim();
                return (
                  <button
                    key={el.number}
                    type="button"
                    onMouseEnter={() => setHovered(el)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => setSelected(el)}
                    style={{ backgroundColor: getCellBg(el) }}
                    className={`rounded-lg border p-1 text-left transition-all cursor-pointer ${
                      selected.number === el.number ? "border-[#243447] ring-2 ring-[#C99A43]" : "border-[#74513C]/35"
                    } ${match ? "opacity-100" : "opacity-25"}`}
                  >
                    <div className="text-[9px] font-mono">{el.number}</div>
                    <div className="font-serif font-bold text-sm text-[#243447]">{el.symbol}</div>
                    <div className="text-[8px] truncate">{el.nameVi}</div>
                  </button>
                );
              })}
            </div>
            <div className="text-xs font-semibold text-[#74513C] pt-1">Họ Actini (89–103)</div>
            <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}>
              {actinides.map((el) => {
                const match =
                  !query.trim() ||
                  el.symbol.toLowerCase().includes(query.toLowerCase()) ||
                  el.nameVi.toLowerCase().includes(query.toLowerCase()) ||
                  String(el.number) === query.trim();
                return (
                  <button
                    key={el.number}
                    type="button"
                    onMouseEnter={() => setHovered(el)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => setSelected(el)}
                    style={{ backgroundColor: getCellBg(el) }}
                    className={`rounded-lg border p-1 text-left transition-all cursor-pointer ${
                      selected.number === el.number ? "border-[#243447] ring-2 ring-[#C99A43]" : "border-[#74513C]/35"
                    } ${match ? "opacity-100" : "opacity-25"}`}
                  >
                    <div className="text-[9px] font-mono">{el.number}</div>
                    <div className="font-serif font-bold text-sm text-[#243447]">{el.symbol}</div>
                    <div className="text-[8px] truncate">{el.nameVi}</div>
                  </button>
                );
              })}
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

          <div className="rounded-xl bg-[#F4E4C1]/50 border border-[#C99A43]/50 p-3.5 text-sm space-y-2">
            <div className="font-mono text-xs text-[#243447]">
              [H⁺] = <strong>{state.hConc.toExponential(1)} M</strong> · [OH⁻] = <strong>{state.ohConc.toExponential(1)} M</strong> · pOH = <strong>{state.pOH}</strong>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono text-[#74513C]">
                <span>Tỉ lệ ion H⁺ (Axit)</span>
                <span>Cân bằng pH 7</span>
                <span>Ion OH⁻ (Kiềm)</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#243447] overflow-hidden flex">
                <div className="h-full bg-[#8C3B47] transition-all" style={{ width: `${Math.max(4, Math.min(96, ((14 - state.ph) / 14) * 100))}%` }} />
                <div className="h-full bg-[#4A90B8] flex-1" />
              </div>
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
          <div className="flex flex-wrap items-center gap-2 bg-[#FFF8E7] px-3 py-2 rounded-xl border border-[#C99A43]/40">
            <span className="text-[#74513C] font-bold mr-1">Vế trái (Nguyên tử):</span>
            {result.rows.map((r) => (
              <span key={`l-${r.symbol}`} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#243447] text-[#FFF8E7]">
                <span>{r.symbol}×{r.left}</span>
                <span className="inline-flex gap-0.5">
                  {Array.from({ length: Math.min(8, r.left) }).map((_, i) => (
                    <span key={i} className="w-2 h-2 rounded-full inline-block bg-[#F6CD91]" />
                  ))}
                </span>
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 bg-[#FFF8E7] px-3 py-2 rounded-xl border border-[#C99A43]/40">
            <span className="text-[#74513C] font-bold mr-1">Vế phải (Nguyên tử):</span>
            {result.rows.map((r) => (
              <span key={`r-${r.symbol}`} className={`inline-flex items-center gap-1 px-2 py-0.5 rounded ${r.balanced ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#8C3B47] text-[#FFF8E7]"}`}>
                <span>{r.symbol}×{r.right}</span>
                <span className="inline-flex gap-0.5">
                  {Array.from({ length: Math.min(8, r.right) }).map((_, i) => (
                    <span key={i} className="w-2 h-2 rounded-full inline-block bg-[#A9D9EE]" />
                  ))}
                </span>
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
  const [stirring, setStirring] = useState(false);
  const [litmusAdded, setLitmusAdded] = useState(false);
  const [burnerOn, setBurnerOn] = useState(false);
  const [labLogs, setLabLogs] = useState<Array<{ id: number; mix: string; title: string; ph: number; tempDelta: number }>>([]);
  const [savedToast, setSavedToast] = useState(false);

  const addSubstance = (id: string) => {
    setBeakerContents((prev) => {
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const outcome = beakerContents.length === 2 ? simulateLabMix(beakerContents[0], beakerContents[1]) : null;
  const subA = VIRTUAL_LAB_SUBSTANCES.find((s) => s.id === beakerContents[0]);
  const subB = VIRTUAL_LAB_SUBSTANCES.find((s) => s.id === beakerContents[1]);

  useEffect(() => {
    if (!outcome || "unsupported" in outcome || !subA || !subB) return;
    const mixKey = `${subA.formula} + ${subB.formula}`;
    setLabLogs((prev) => {
      if (prev[0]?.mix === mixKey) return prev;
      return [
        { id: Date.now(), mix: mixKey, title: outcome.titleVi, ph: outcome.resultingPh, tempDelta: outcome.tempDeltaC },
        ...prev.slice(0, 4),
      ];
    });
  }, [outcome, subA, subB]);

  const saveOutcomeToNotebook = async () => {
    if (!outcome || "unsupported" in outcome || !subA || !subB) return;
    const res = await fetch("/api/notebooks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `Phản ứng ảo: ${subA.formula} + ${subB.formula}`,
        folder: "Phòng thí nghiệm Hóa ảo",
        subject: "chemistry",
        content: `${outcome.titleVi}\nPhương trình: ${outcome.equation}\npH sau phản ứng: ${outcome.resultingPh} · ΔT = ${outcome.tempDeltaC >= 0 ? "+" : ""}${outcome.tempDeltaC} °C\nGiải thích: ${outcome.explanationVi}`,
        formulas: [outcome.equation],
        tags: ["hoa-hoc", "thuc-nghiem-ao"],
      }),
    });
    if (res.ok) {
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    }
  };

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

            {/* Thermometer on right (responds to reaction ΔT AND Spirit Lamp +22°C) */}
            {(() => {
              const effTemp = (outcome && !("unsupported" in outcome) ? 25 + outcome.tempDeltaC : 25) + (burnerOn ? 22 : 0);
              const mercTop = Math.max(22, Math.min(126, 72 - (effTemp - 25) * 1.6));
              return (
                <>
                  <rect x="204" y="18" width="12" height="120" rx="6" fill="#EDF2F7" stroke="#243447" strokeWidth="2" />
                  <circle cx="210" cy="144" r="9" fill="#8C3B47" />
                  <rect x="207" y={mercTop} width="6" height={144 - mercTop} fill="#8C3B47" />
                  <text x="210" y="168" textAnchor="middle" fill="#8C3B47" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    {effTemp.toFixed(1)}°C
                  </text>
                </>
              );
            })()}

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
            {/* Interactive Glass Stirring Rod */}
            {stirring && (
              <g className="animate-tilt-soft" style={{ transformOrigin: "120px 100px" }}>
                <line x1="94" y1="16" x2="132" y2="164" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" />
                <line x1="94" y1="16" x2="132" y2="164" stroke="#243447" strokeOpacity="0.45" strokeWidth="1.5" />
              </g>
            )}
            {/* Interactive Litmus Indicator Pipette Droplets */}
            {litmusAdded && (
              <g>
                <rect x="111" y="4" width="12" height="22" rx="3" fill="#6D5694" stroke="#243447" strokeWidth="1.5" />
                <polygon points="113,26 121,26 117,36" fill="#6D5694" />
                <circle cx="117" cy="48" r="3.5" fill={((outcome && !("unsupported" in outcome) ? outcome.resultingPh : subA?.ph ?? 7) < 6.5) ? "#E05260" : ((outcome && !("unsupported" in outcome) ? outcome.resultingPh : subA?.ph ?? 7) > 7.5) ? "#3B82F6" : "#8B5CF6"} />
              </g>
            )}
            {/* Spirit Lamp Heater Flame underneath */}
            {burnerOn && (
              <g>
                <path d="M 102 199 Q 118 176 134 199 Z" fill="#F97316" opacity="0.85" />
                <path d="M 110 199 Q 118 184 126 199 Z" fill="#FACC15" />
              </g>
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
          {/* Hands-on Instrument Bar: Stirrer, Litmus Pipette, Spirit Lamp */}
          <div className="flex flex-wrap gap-1.5 w-full mb-2">
            <button
              type="button"
              onClick={() => setStirring((s) => !s)}
              className={`flex-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${stirring ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/60"}`}
            >
              {stirring ? "Đang khuấy đều" : "Khuấy đũa thủy tinh"}
            </button>
            <button
              type="button"
              onClick={() => setLitmusAdded((l) => !l)}
              className={`flex-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${litmusAdded ? "bg-[#6D5694] text-[#FFF8E7] border-[#C9B6E4]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/60"}`}
            >
              {litmusAdded ? "Đã nhỏ Quỳ tím" : "Nhỏ Quỳ tím (Pipet)"}
            </button>
            <button
              type="button"
              onClick={() => setBurnerOn((b) => !b)}
              className={`flex-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${burnerOn ? "bg-[#8C3B47] text-[#FFF8E7] border-[#F3B8B8]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/60"}`}
            >
              {burnerOn ? "Tắt Đèn cồn (+22°C)" : "Bật Đèn cồn đun nhẹ"}
            </button>
          </div>
          {litmusAdded && (
            <div className="w-full rounded-xl bg-[#F4E4C1]/65 border border-[#C99A43]/50 px-3 py-1.5 text-xs font-semibold text-[#243447] mb-2 text-center">
              Quỳ tím chuyển màu:{" "}
              {(() => {
                const effPh = outcome && !("unsupported" in outcome) ? outcome.resultingPh : subA?.ph ?? 7;
                return effPh < 6.5 ? "Đỏ hồng (Môi trường Axit)" : effPh > 7.5 ? "Xanh dương (Môi trường Bazơ/Kiềm)" : "Tím chuẩn (Môi trường Trung tính)";
              })()}
            </div>
          )}
          <div className="flex gap-2 w-full">
            <AcademyButton variant="secondary" onClick={() => { setBeakerContents([]); setStirring(false); setLitmusAdded(false); setBurnerOn(false); }} className="flex-1">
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
                  Nhiệt kế: {(25 + outcome.tempDeltaC + (burnerOn ? 22 : 0)).toFixed(1)} °C ({outcome.tempDeltaC >= 0 ? "+" : ""}{outcome.tempDeltaC} °C{burnerOn ? " + 22°C đèn cồn" : ""})
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#FFF8E7] border border-[#C99A43]/40">
                  pH sau phản ứng: {outcome.resultingPh}
                </span>
              </div>
              <p className="text-sm text-[#4A433B] leading-relaxed">{outcome.explanationVi}</p>
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <AcademyButton variant="secondary" onClick={saveOutcomeToNotebook}>
                  {savedToast ? "✓ Đã ghi vào Sổ tay!" : "Lưu kết quả phản ứng vào Sổ tay"}
                </AcademyButton>
              </div>
            </div>
          ) : null}

          {labLogs.length > 0 && (
            <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3 space-y-1.5">
              <div className="text-xs font-bold text-[#74513C]">Nhật ký quan sát trong buổi thực hành:</div>
              <div className="space-y-1 text-xs font-mono">
                {labLogs.map((log) => (
                  <div key={log.id} className="flex flex-wrap items-center justify-between gap-2 text-[#243447]">
                    <span><strong>{log.mix}</strong> · {log.title}</span>
                    <span className="text-[#426B57]">pH {log.ph} · {log.tempDelta >= 0 ? "+" : ""}{log.tempDelta}°C</span>
                  </div>
                ))}
              </div>
            </div>
          )}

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
 * Parametric Chemistry Simulation (Dedicated SVG Visuals for all 13 visualKinds)
 * ==========================================================================*/
function ParametricChemistryDiagram({
  slug,
  visualKind,
  params,
  primaryValue,
  t,
}: {
  slug: string;
  visualKind: ChemistryVisualKind;
  params: Record<string, number>;
  primaryValue: number;
  t: number;
}) {
  if (visualKind === "orbitals") {
    const z = Math.max(1, Math.min(20, Math.round(params.Z ?? 8)));
    const subshells = [
      { label: "1s", boxes: 1, cap: 2, y: 152, x0: 36 },
      { label: "2s", boxes: 1, cap: 2, y: 118, x0: 36 },
      { label: "2p", boxes: 3, cap: 6, y: 118, x0: 112 },
      { label: "3s", boxes: 1, cap: 2, y: 78, x0: 36 },
      { label: "3p", boxes: 3, cap: 6, y: 78, x0: 112 },
      { label: "4s", boxes: 1, cap: 2, y: 38, x0: 36 },
    ];
    let rem = z;
    const filled = subshells.map((s) => {
      const count = Math.min(s.cap, Math.max(0, rem));
      rem -= count;
      // Hund's rule: first fill spin-up in every box, then spin-down
      const boxArrows = Array.from({ length: s.boxes }).map((_, bi) => {
        const up = bi < count;
        const down = bi + s.boxes < count;
        return { up, down };
      });
      return { ...s, count, boxArrows };
    });
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Giản đồ ô lượng tử phân bố electron Aufbau và Hund">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {/* Energy vertical arrow on far left */}
        <line x1="18" y1="168" x2="18" y2="24" stroke="#F6CD91" strokeWidth="2" />
        <polygon points="18,16 13,26 23,26" fill="#F6CD91" />
        <text x="275" y="34" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
          Z = {z} electron
        </text>
        <text x="275" y="52" textAnchor="middle" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace">
          ↑ spin +½ · ↓ spin −½
        </text>
        {filled.map((s) => (
          <g key={s.label}>
            <text x={s.x0} y={s.y + 16} fill="#F4E4C1" fontSize="11" fontFamily="monospace" fontWeight="bold">{s.label}</text>
            {s.boxArrows.map((a, bi) => {
              const bx = s.x0 + 24 + bi * 28;
              return (
                <g key={bi}>
                  <rect
                    x={bx}
                    y={s.y}
                    width="24"
                    height="24"
                    rx="4"
                    fill={a.up ? "#2B3F56" : "#15202D"}
                    stroke={a.up ? "#C99A43" : "#FFF8E7"}
                    strokeOpacity={a.up ? 0.95 : 0.3}
                    strokeWidth="1.8"
                  />
                  {a.up && <text x={bx + 7} y={s.y + 17} textAnchor="middle" fill="#A9D9EE" fontSize="14" fontWeight="bold">↑</text>}
                  {a.down && <text x={bx + 17} y={s.y + 17} textAnchor="middle" fill="#F3B8B8" fontSize="14" fontWeight="bold">↓</text>}
                </g>
              );
            })}
          </g>
        ))}
        <text x="275" y="168" textAnchor="middle" fill="#B8D8B2" fontSize="9.5" fontFamily="monospace">Quy tắc Hund &amp; Pauli</text>
      </svg>
    );
  }

  if (visualKind === "mass-balance") {
    const isSealed = Math.round(params.sealed ?? 1) === 1;
    const mBefore = (params.mSolid ?? 10) + (params.mAcid ?? 100);
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Bình phản ứng trên cân điện tử kiểm chứng bảo toàn khối lượng">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {/* Digital Scale Base */}
        <rect x="85" y="138" width="170" height="36" rx="8" fill="#2E3F52" stroke="#C99A43" strokeWidth="2.2" />
        <rect x="115" y="145" width="110" height="22" rx="4" fill="#111A24" />
        <text x="170" y="160" textAnchor="middle" fill={isSealed ? "#B8D8B2" : "#F3B8B8"} fontSize="12" fontFamily="monospace" fontWeight="bold">
          {primaryValue.toFixed(2)} g
        </text>
        {/* Scale pan */}
        <rect x="108" y="130" width="124" height="8" rx="3" fill="#C99A43" />
        {/* Conical Erlenmeyer Flask */}
        <path d="M 152 54 L 152 78 L 122 128 L 218 128 L 188 78 L 188 54" fill="#A9D9EE" fillOpacity="0.16" stroke="#FFF8E7" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="134,110 206,110 214,126 126,126" fill="#5CA4C9" fillOpacity="0.58" />
        {/* Bubbles inside flask */}
        {[154, 170, 184].map((bx, i) => (
          <circle key={bx} cx={bx} cy={104 - ((t * 28 + i * 16) % 28)} r="3.5" fill="#FFF8E7" fillOpacity="0.8" />
        ))}
        {/* Stopper OR escaping CO2 gas */}
        {isSealed ? (
          <>
            <rect x="150" y="42" width="40" height="14" rx="3" fill="#8C3B47" stroke="#F6CD91" strokeWidth="1.8" />
            <text x="170" y="28" textAnchor="middle" fill="#B8D8B2" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
              Bình ĐẬY KÍN: Khí CO₂ giữ lại ⇒ m = {mBefore.toFixed(1)} g
            </text>
          </>
        ) : (
          <>
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={158 + i * 12} cy={44 - ((t * 24 + i * 12) % 28)} r="4" fill="#F3B8B8" fillOpacity="0.75" />
            ))}
            <text x="170" y="22" textAnchor="middle" fill="#F3B8B8" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
              Bình MỞ NẮP: CO₂ bay ra ⇒ cân giảm còn {primaryValue.toFixed(1)} g
            </text>
          </>
        )}
      </svg>
    );
  }

  if (visualKind === "electrolyte") {
    const solType = Math.round(params.solType ?? 3);
    const bright = primaryValue / 100;
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Thiết bị thử độ dẫn điện của dung dịch chất điện li">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {/* Beaker & Solution */}
        <path d="M 96 78 L 96 164 Q 96 174 108 174 L 232 174 Q 244 174 244 164 L 244 78" fill="none" stroke="#FFF8E7" strokeWidth="2.8" />
        <rect x="100" y="102" width="140" height="68" rx="6" fill="#5CA4C9" fillOpacity="0.38" />
        {/* Electrodes & Wire to Bulb */}
        <rect x="128" y="64" width="10" height="82" rx="2" fill="#9BA5B4" />
        <rect x="202" y="64" width="10" height="82" rx="2" fill="#9BA5B4" />
        <path d="M 133 64 L 133 34 L 207 34 L 207 64" fill="none" stroke="#C99A43" strokeWidth="2.8" />
        {/* Test Lightbulb */}
        {bright > 0.04 && <circle cx="170" cy="34" r={16 + bright * 16} fill="#F6CD91" opacity={0.18 + bright * 0.52} />}
        <circle cx="170" cy="34" r="13" fill={bright > 0.5 ? "#FFE599" : bright > 0.04 ? "#C99A43" : "#37475A"} stroke="#FFF8E7" strokeWidth="2" />
        {/* Dissolved Species: Sugar molecules (1), Weak acid (2), Strong NaCl ions (3) */}
        {solType === 1 ? (
          [120, 152, 186, 214].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={126 + (i % 2) * 24} r="8" fill="#F4E4C1" stroke="#243447" strokeWidth="1.5" />
              <text x={x} y={130 + (i % 2) * 24} textAnchor="middle" fill="#243447" fontSize="7.5" fontWeight="bold">S</text>
            </g>
          ))
        ) : (
          Array.from({ length: solType === 3 ? 10 : 4 }).map((_, i) => {
            const isPos = i % 2 === 0;
            const drift = Math.sin(t * 2.5 + i) * 6;
            const ix = 114 + (i % 5) * 28 + (isPos ? drift : -drift);
            const iy = 118 + Math.floor(i / 5) * 32;
            return (
              <g key={i}>
                <circle cx={ix} cy={iy} r="8.5" fill={isPos ? "#F3B8B8" : "#B8D8B2"} stroke="#243447" strokeWidth="1.5" />
                <text x={ix} y={iy + 3.5} textAnchor="middle" fill="#243447" fontSize="9.5" fontWeight="bold">{isPos ? "+" : "−"}</text>
              </g>
            );
          })
        )}
        <text x="170" y="186" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace">
          {solType === 1 ? "Không có ion tự do → Đèn TẮT" : solType === 2 ? "Ít ion tự do (α ≈ 6%) → Đèn sáng MỜ" : "Phân li hoàn toàn Na⁺, Cl⁻ → Đèn sáng RỰC!"}
        </text>
      </svg>
    );
  }

  if (visualKind === "dissolution") {
    const prog = Math.max(0, Math.min(1, (params.progress ?? 60) / 100));
    const detachedCount = Math.round(prog * 6);
    const crystalNodes = [
      { r: 0, c: 0, pos: true }, { r: 0, c: 1, pos: false }, { r: 0, c: 2, pos: true },
      { r: 1, c: 0, pos: false }, { r: 1, c: 1, pos: true }, { r: 1, c: 2, pos: false },
      { r: 2, c: 0, pos: true }, { r: 2, c: 1, pos: false }, { r: 2, c: 2, pos: true },
    ];
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Cơ chế hòa tan tinh thể muối bởi phân tử nước phân cực">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {/* Water solvent backdrop */}
        <rect x="18" y="24" width="304" height="142" rx="12" fill="#3B74B8" fillOpacity="0.22" stroke="#A9D9EE" strokeOpacity="0.4" />
        {/* Crystal lattice & detached solvated ions */}
        {crystalNodes.map((nd, idx) => {
          const detached = idx < detachedCount;
          const baseX = 52 + nd.c * 24;
          const baseY = 98 + nd.r * 22;
          const cx = detached ? 168 + (idx % 3) * 48 + Math.sin(t * 2 + idx) * 5 : baseX;
          const cy = detached ? 58 + Math.floor(idx / 3) * 66 + Math.cos(t * 2 + idx) * 5 : baseY;
          return (
            <g key={idx}>
              {detached && (
                /* Surrounding polar H2O hydration shell dots */
                [0, 1, 2, 3].map((k) => {
                  const a = (k * Math.PI) / 2 + t * 0.8;
                  return <circle key={k} cx={cx + Math.cos(a) * 16} cy={cy + Math.sin(a) * 16} r="3.5" fill={nd.pos ? "#F3B8B8" : "#A9D9EE"} />;
                })
              )}
              <circle cx={cx} cy={cy} r="9" fill={nd.pos ? "#F6CD91" : "#B8D8B2"} stroke="#243447" strokeWidth="1.6" />
              <text x={cx} y={cy + 3.5} textAnchor="middle" fill="#243447" fontSize="9" fontWeight="bold">{nd.pos ? "Na⁺" : "Cl⁻"}</text>
            </g>
          );
        })}
        <text x="170" y="181" textAnchor="middle" fill="#A9D9EE" fontSize="10" fontFamily="monospace">
          Phân tử H₂O bao bọc (solvat hóa) &amp; tách ion ({primaryValue}% đã tan)
        </text>
      </svg>
    );
  }

  if (visualKind === "redox-ladder") {
    const r = Math.round(params.rxn ?? 1);
    const items =
      r === 1
        ? { redSym: "Zn", redFrom: 0, redTo: 2, oxSym: "Cu", oxFrom: 2, oxTo: 0 }
        : r === 2
        ? { redSym: "Mg", redFrom: 0, redTo: 2, oxSym: "O", oxFrom: 0, oxTo: -2 }
        : { redSym: "Fe", redFrom: 0, redTo: 3, oxSym: "Cl", oxFrom: 0, oxTo: -1 };
    const toX = (ox: number) => 170 + ox * 42;
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Thang số oxi hóa và chiều nhường nhận electron">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {/* Oxidation number axis -3..+3 */}
        <line x1="26" y1="98" x2="314" y2="98" stroke="#FFF8E7" strokeOpacity="0.6" strokeWidth="2.5" />
        {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
          <g key={v}>
            <line x1={toX(v)} y1="92" x2={toX(v)} y2="104" stroke="#FFF8E7" strokeWidth="2" />
            <text x={toX(v)} y="118" textAnchor="middle" fill="#F4E4C1" fontSize="10.5" fontFamily="monospace" fontWeight={v === 0 ? "bold" : "normal"}>
              {v > 0 ? `+${v}` : v}
            </text>
          </g>
        ))}
        {/* Reducing agent arc (increasing oxidation number — above axis) */}
        <path d={`M ${toX(items.redFrom)} 86 Q ${(toX(items.redFrom) + toX(items.redTo)) / 2} 28 ${toX(items.redTo)} 86`} fill="none" stroke="#B8D8B2" strokeWidth="3.2" />
        <circle cx={toX(items.redTo)} cy="86" r="5" fill="#B8D8B2" />
        <text x={(toX(items.redFrom) + toX(items.redTo)) / 2} y="40" textAnchor="middle" fill="#B8D8B2" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
          {items.redSym}: {items.redFrom} → +{items.redTo} (Nhường e⁻)
        </text>
        {/* Oxidizing agent arc (decreasing oxidation number — below axis) */}
        <path d={`M ${toX(items.oxFrom)} 124 Q ${(toX(items.oxFrom) + toX(items.oxTo)) / 2} 174 ${toX(items.oxTo)} 124`} fill="none" stroke="#F3B8B8" strokeWidth="3.2" />
        <circle cx={toX(items.oxTo)} cy="124" r="5" fill="#F3B8B8" />
        <text x={(toX(items.oxFrom) + toX(items.oxTo)) / 2} y="176" textAnchor="middle" fill="#F3B8B8" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
          {items.oxSym}: {items.oxFrom > 0 ? `+${items.oxFrom}` : items.oxFrom} → {items.oxTo} (Nhận e⁻)
        </text>
      </svg>
    );
  }

  if (visualKind === "thermal-motion") {
    const vNorm = Math.min(2.2, Math.max(0.35, primaryValue / 500));
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Chuyển động nhiệt hỗn loạn của các phân tử khí">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        <rect x="26" y="22" width="288" height="136" rx="10" fill="#131E2A" stroke="#C99A43" strokeWidth="2.2" />
        {Array.from({ length: 14 }).map((_, i) => {
          const vx = Math.cos(i * 1.7 + 0.4) * vNorm;
          const vy = Math.sin(i * 2.3 + 0.9) * vNorm;
          const px = 42 + ((((i * 43 + t * 85 * vx) % 256) + 256) % 256);
          const py = 36 + ((((i * 31 + t * 85 * vy) % 108) + 108) % 108);
          return (
            <g key={i}>
              <line x1={px} y1={py} x2={px + vx * 14} y2={py + vy * 14} stroke="#F6CD91" strokeWidth="1.8" strokeOpacity="0.7" />
              <circle cx={px} cy={py} r="5.5" fill={i % 2 === 0 ? "#A9D9EE" : "#F3B8B8"} stroke="#FFF8E7" strokeWidth="1" />
            </g>
          );
        })}
        <text x="170" y="176" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
          v_rms ≈ {primaryValue} m/s (T = {params.tempC ?? 25}°C · M = {params.molarG ?? 28} g/mol)
        </text>
      </svg>
    );
  }

  if (visualKind === "ionic-bond") {
    const f = Math.max(0, Math.min(1, (params.transfer ?? 100) / 100));
    const isMgO = Math.round(params.pairType ?? 1) === 2;
    const metal = isMgO ? "Mg" : "Na";
    const nonMetal = isMgO ? "O" : "Cl";
    const mCharge = f >= 0.8 ? (isMgO ? "²⁺" : "⁺") : "";
    const nmCharge = f >= 0.8 ? (isMgO ? "²⁻" : "⁻") : "";
    const eX = 128 + f * 84;
    const eY = 74 - Math.sin(f * Math.PI) * 30;
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Sơ đồ hình thành liên kết ion">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {/* Metal atom / cation */}
        <circle cx={96 + f * 16} cy="95" r={38 - f * 8} fill="none" stroke="#F6CD91" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx={96 + f * 16} cy="95" r="22" fill="#C99A43" stroke="#FFF8E7" strokeWidth="2" />
        <text x={96 + f * 16} y="100" textAnchor="middle" fill="#243447" fontSize="13" fontWeight="bold">
          {metal}{mCharge}
        </text>
        {/* Nonmetal atom / anion */}
        <circle cx={244 - f * 16} cy="95" r={34 + f * 7} fill="none" stroke="#B8D8B2" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx={244 - f * 16} cy="95" r="22" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
        <text x={244 - f * 16} y="100" textAnchor="middle" fill="#FFF8E7" fontSize="13" fontWeight="bold">
          {nonMetal}{nmCharge}
        </text>
        {/* Electron transfer arc */}
        <path d="M 128 74 Q 170 36 212 74" fill="none" stroke="#A9D9EE" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx={eX} cy={eY} r="6.5" fill="#A9D9EE" stroke="#FFF8E7" strokeWidth="1.5" />
        <text x={eX} y={eY + 3} textAnchor="middle" fill="#243447" fontSize="8" fontWeight="bold">e⁻</text>
        {isMgO && (
          <circle cx={eX} cy={eY + 18} r="5.5" fill="#A9D9EE" stroke="#FFF8E7" strokeWidth="1.5" />
        )}
        <text x="170" y="168" textAnchor="middle" fill="#F4E4C1" fontSize="10.5" fontFamily="monospace">
          {f >= 0.8 ? `Lực hút tĩnh điện tạo tinh thể ${metal}${nonMetal}!` : `Đang nhường ${isMgO ? "2" : "1"} electron lớp ngoài cùng (${Math.round(f * 100)}%)`}
        </text>
      </svg>
    );
  }

  if (visualKind === "covalent-bond") {
    const order = Math.max(1, Math.min(3, Math.round(params.bondOrder ?? 2)));
    const sym = order === 1 ? "H" : order === 2 ? "O" : "N";
    const dyList = order === 1 ? [0] : order === 2 ? [-12, 12] : [-18, 0, 18];
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Sơ đồ liên kết cộng hóa trị dùng chung cặp electron">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {/* Overlapping electron clouds */}
        <circle cx="132" cy="92" r="54" fill="#A9D9EE" fillOpacity="0.16" stroke="#A9D9EE" strokeWidth="2" />
        <circle cx="208" cy="92" r="54" fill="#F6CD91" fillOpacity="0.16" stroke="#F6CD91" strokeWidth="2" />
        {/* Nuclei */}
        <circle cx="112" cy="92" r="19" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
        <text x="112" y="97" textAnchor="middle" fill="#FFF8E7" fontSize="14" fontWeight="bold">{sym}</text>
        <circle cx="228" cy="92" r="19" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
        <text x="228" y="97" textAnchor="middle" fill="#FFF8E7" fontSize="14" fontWeight="bold">{sym}</text>
        {/* Shared electron pairs in overlap region */}
        {dyList.map((dy, idx) => (
          <g key={idx}>
            <circle cx="163" cy={92 + dy} r="4.5" fill="#A9D9EE" stroke="#FFF8E7" strokeWidth="1" />
            <circle cx="177" cy={92 + dy} r="4.5" fill="#F6CD91" stroke="#FFF8E7" strokeWidth="1" />
          </g>
        ))}
        <text x="170" y="172" textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace" fontWeight="bold">
          {sym}{order === 1 ? " — " : order === 2 ? " = " : " ≡ "}{sym} ({order} cặp electron dùng chung)
        </text>
      </svg>
    );
  }

  if (visualKind === "spectra") {
    const n2 = Math.max(2, Math.round(params.nHigh ?? 3));
    const n1 = Math.round(params.nLow ?? 2);
    const col = n1 === 1 ? "#C9B6E4" : n2 === 3 ? "#FF4E4E" : n2 === 4 ? "#38BDF8" : n2 === 5 ? "#6366F1" : "#A855F7";
    const rMap = (n: number) => 16 + n * 10;
    const balmerLines = [
      { n: 3, nm: 656, x: 292, c: "#FF4E4E" },
      { n: 4, nm: 486, x: 242, c: "#38BDF8" },
      { n: 5, nm: 434, x: 214, c: "#6366F1" },
      { n: 6, nm: 410, x: 196, c: "#A855F7" },
    ];
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Phổ vạch phát xạ nguyên tử Hydro Bohr">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#141E2B" />
        {/* Bohr energy levels */}
        {[1, 2, 3, 4, 5, 6].map((lv) => (
          <circle
            key={lv}
            cx="94"
            cy="95"
            r={rMap(lv)}
            fill="none"
            stroke={lv === n1 || lv === n2 ? col : "#FFF8E7"}
            strokeOpacity={lv === n1 || lv === n2 ? 0.9 : 0.2}
            strokeWidth={lv === n1 || lv === n2 ? 2 : 1}
          />
        ))}
        <circle cx="94" cy="95" r="7" fill="#8C3B47" />
        {/* Electron jump arrow */}
        <line x1={94 + rMap(n2)} y1="95" x2={94 + rMap(n1) + 4} y2="95" stroke={col} strokeWidth="3.5" />
        <circle cx={94 + rMap(n2)} cy="95" r="4.5" fill="#F6CD91" />
        {/* Emitted photon wave */}
        <path d={`M ${94 + rMap(n1) + 12} 76 Q ${116 + rMap(n1)} 64 ${132 + rMap(n1)} 76 T ${164 + rMap(n1)} 76`} fill="none" stroke={col} strokeWidth="2.5" />
        <text x="252" y="42" textAnchor="middle" fill="#F4E4C1" fontSize="10" fontFamily="monospace">Quang phổ vạch Hydro</text>
        {/* Dark emission spectrum bar */}
        <rect x="182" y="54" width="140" height="54" rx="6" fill="#090D14" stroke="#C99A43" strokeWidth="1.5" />
        {balmerLines.map((ln) => (
          <g key={ln.n}>
            <line
              x1={ln.x}
              y1="56"
              x2={ln.x}
              y2="106"
              stroke={ln.c}
              strokeWidth={n1 === 2 && n2 === ln.n ? 4.5 : 1.5}
              strokeOpacity={n1 === 2 && n2 === ln.n ? 1 : 0.35}
            />
            <text x={ln.x} y="122" textAnchor="middle" fill={ln.c} fontSize="8.5" fontFamily="monospace">{ln.nm}</text>
          </g>
        ))}
        <text x="252" y="148" textAnchor="middle" fill={col} fontSize="11" fontFamily="monospace" fontWeight="bold">
          λ = {primaryValue} nm (n={n2}→{n1})
        </text>
      </svg>
    );
  }

  if (visualKind === "solubility") {
    const temp = params.tempC ?? 40;
    const solG = params.soluteG ?? 80;
    const toX = (t: number) => 46 + (t / 95) * 268;
    const toY = (g: number) => 160 - (Math.min(180, g) / 180) * 130;
    const curvePts = Array.from({ length: 19 })
      .map((_, i) => {
        const ti = i * 5;
        const si = 13.3 * Math.exp(0.0325 * ti);
        return `${toX(ti).toFixed(1)},${toY(si).toFixed(1)}`;
      })
      .join(" ");
    const maxAtT = 13.3 * Math.exp(0.0325 * temp);
    const over = solG > maxAtT + 0.5;
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Đường cong độ tan KNO3 theo nhiệt độ">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        <line x1="46" y1="22" x2="46" y2="160" stroke="#FFF8E7" strokeOpacity="0.6" strokeWidth="2" />
        <line x1="46" y1="160" x2="320" y2="160" stroke="#FFF8E7" strokeOpacity="0.6" strokeWidth="2" />
        <polyline points={curvePts} fill="none" stroke="#A9D9EE" strokeWidth="3.2" />
        <line x1={toX(temp)} y1="160" x2={toX(temp)} y2={toY(solG)} stroke="#F6CD91" strokeDasharray="3 3" strokeWidth="1.5" />
        <circle cx={toX(temp)} cy={toY(solG)} r="6.5" fill={over ? "#F3B8B8" : "#B8D8B2"} stroke="#FFF8E7" strokeWidth="2" />
        <text x="120" y="42" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">Vùng Quá bão hòa (Kết tinh)</text>
        <text x="200" y="148" fill="#B8D8B2" fontSize="9.5" fontFamily="monospace">Chưa bão hòa</text>
        <text x="180" y="178" textAnchor="middle" fill="#F6CD91" fontSize="10" fontFamily="monospace">
          t = {temp}°C · Cho vào: {solG}g · Tối đa S = {maxAtT.toFixed(1)}g/100g H₂O
        </text>
      </svg>
    );
  }

  if (visualKind === "indicators") {
    const ph = params.ph ?? 7;
    const tubes = [
      { name: "Quỳ tím", col: ph < 5.5 ? "#E05263" : ph > 8 ? "#3B82F6" : "#8B5CF6" },
      { name: "Phenolpht.", col: ph < 8.2 ? "#E8F4FA" : ph < 10 ? "#F9A8D4" : "#EC4899" },
      { name: "Metyl cam", col: ph < 3.1 ? "#EF4444" : ph < 4.4 ? "#F97316" : "#FACC15" },
      { name: "Bắp cải tím", col: ph < 3 ? "#DC2626" : ph < 6 ? "#9333EA" : ph < 8.5 ? "#3B82F6" : ph < 11 ? "#10B981" : "#EAB308" },
    ];
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="4 ống nghiệm so sánh chất chỉ thị màu ở cùng pH">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {tubes.map((tb, idx) => {
          const x = 44 + idx * 74;
          return (
            <g key={tb.name}>
              <rect x={x} y="34" width="34" height="110" rx="17" fill="#FFF8E7" fillOpacity="0.1" stroke="#FFF8E7" strokeWidth="2.2" />
              <rect x={x + 3} y="74" width="28" height="67" rx="13" fill={tb.col} className="transition-colors duration-300" />
              <text x={x + 17} y="166" textAnchor="middle" fill="#F4E4C1" fontSize="9.5" fontWeight="bold">{tb.name}</text>
            </g>
          );
        })}
        <text x="170" y="22" textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace" fontWeight="bold">
          Cùng dung dịch pH = {ph} → 4 sắc màu chỉ thị khác nhau
        </text>
      </svg>
    );
  }

  if (visualKind === "mole-scale") {
    const m = params.m ?? 36;
    const M = Math.max(1, params.M ?? 18);
    const n = m / M;
    const vol = n * 24.79;
    const tiltDeg = Math.max(-14, Math.min(14, (1 - Math.min(2, n)) * 12));
    const balloonR = Math.max(16, Math.min(44, 16 + Math.sqrt(Math.max(0.05, n)) * 9));
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Cân mol hóa học và bóng khí thể tích chuẩn ĐKC">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {/* Brass Stoichiometry Balance on Left */}
        <polygon points="108,112 94,162 122,162" fill="#C99A43" stroke="#FFF8E7" strokeWidth="1.5" />
        <g transform={`translate(108, 112) rotate(${tiltDeg})`}>
          <line x1="-68" y1="0" x2="68" y2="0" stroke="#F6CD91" strokeWidth="3.5" />
          {/* Left Pan: m grams */}
          <rect x="-82" y="8" width="44" height="24" rx="5" fill="#426B57" stroke="#FFF8E7" strokeWidth="1.5" />
          <text x="-60" y="24" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontFamily="monospace" fontWeight="bold">{m} g</text>
          {/* Right Pan: n mol x M g/mol */}
          <rect x="38" y="8" width="46" height="24" rx="5" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="1.5" />
          <text x="61" y="24" textAnchor="middle" fill="#FFF8E7" fontSize="9.5" fontFamily="monospace" fontWeight="bold">{n.toFixed(2)}mol</text>
        </g>
        <text x="108" y="32" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
          M = {M} g/mol ⇒ n = {n.toFixed(2)} mol
        </text>
        {/* 24.79L/mol Gas Balloon at STP on Right */}
        <line x1="268" y1="154" x2="268" y2={92 + balloonR} stroke="#F4E4C1" strokeWidth="2" />
        <circle cx="268" cy={88} r={balloonR} fill="#A9D9EE" fillOpacity="0.65" stroke="#FFF8E7" strokeWidth="2" />
        <text x="268" y="86" textAnchor="middle" fill="#1D2B3B" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          {vol.toFixed(1)} L
        </text>
        <text x="268" y="99" textAnchor="middle" fill="#1D2B3B" fontSize="8" fontFamily="monospace">
          ĐKC 25°C
        </text>
        <text x="170" y="178" textAnchor="middle" fill="#B8D8B2" fontSize="10" fontFamily="monospace">
          Số hạt Avogadro: {(n * 6.022).toFixed(2)} × 10²³ hạt · V = {vol.toFixed(1)} L
        </text>
      </svg>
    );
  }

  if (visualKind === "equilibrium") {
    const yieldPct = primaryValue;
    const fwdLen = 35 + (yieldPct / 100) * 65;
    const revLen = 35 + ((100 - yieldPct) / 100) * 65;
    const nh3Count = Math.max(1, Math.min(8, Math.round((yieldPct / 100) * 8)));
    const reactCount = Math.max(1, 9 - nh3Count);
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Cân bằng hóa học thuận nghịch Le Chatelier">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        <rect x="18" y="24" width="106" height="68" rx="10" fill="#2B3E54" stroke="#A9D9EE" strokeWidth="2" />
        <text x="71" y="42" textAnchor="middle" fill="#A9D9EE" fontSize="11" fontWeight="bold">N₂ + 3H₂ ({100 - yieldPct}%)</text>
        {Array.from({ length: reactCount }).map((_, i) => (
          <circle
            key={`r-${i}`}
            cx={34 + ((i * 23 + t * 8) % 76)}
            cy={56 + ((i * 17) % 24)}
            r="4"
            fill={i % 2 === 0 ? "#A9D9EE" : "#FFF8E7"}
          />
        ))}

        {/* Forward & Reverse arrows scaled by shift */}
        <line x1={170 - fwdLen / 2} y1="48" x2={170 + fwdLen / 2} y2="48" stroke="#B8D8B2" strokeWidth="4" />
        <polygon points={`${170 + fwdLen / 2 + 8},48 ${170 + fwdLen / 2 - 2},42 ${170 + fwdLen / 2 - 2},54`} fill="#B8D8B2" />
        <line x1={170 + revLen / 2} y1="68" x2={170 - revLen / 2} y2="68" stroke="#F3B8B8" strokeWidth="4" />
        <polygon points={`${170 - revLen / 2 - 8},68 ${170 - revLen / 2 + 2},62 ${170 - revLen / 2 + 2},74`} fill="#F3B8B8" />

        <rect x="216" y="24" width="106" height="68" rx="10" fill="#2B3E54" stroke="#B8D8B2" strokeWidth="2" />
        <text x="269" y="42" textAnchor="middle" fill="#B8D8B2" fontSize="11" fontWeight="bold">2NH₃ ({yieldPct}%)</text>
        {Array.from({ length: nh3Count }).map((_, i) => (
          <circle
            key={`p-${i}`}
            cx={232 + ((i * 27 + t * 10) % 74)}
            cy={56 + ((i * 19) % 24)}
            r="4.5"
            fill="#C9B6E4"
            stroke="#FFF8E7"
            strokeWidth="1"
          />
        ))}

        {/* Yield Progress Bar */}
        <rect x="30" y="114" width="280" height="22" rx="11" fill="#A9D9EE" fillOpacity="0.3" />
        <rect x="30" y="114" width={Math.max(14, (280 * yieldPct) / 100)} height="22" rx="11" fill="#426B57" />
        <text x="170" y="129" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Hiệu suất cân bằng NH₃: {yieldPct}%
        </text>
        <text x="170" y="166" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace">
          T = {params.tempC ?? 400}°C · P = {params.pressureAtm ?? 150} atm (4 mol khí → 2 mol khí)
        </text>
      </svg>
    );
  }

  if (visualKind === "organic") {
    const n = Math.max(2, Math.min(6, Math.round(params.carbons ?? 4)));
    const isBranched = Math.round(params.branched ?? 0) === 1 && n >= 4;
    const isPolymer = slug === "polymer-chains";
    const mainLen = isBranched ? n - 1 : n;
    const stepX = Math.min(54, 240 / Math.max(2, mainLen));
    const startX = 170 - ((mainLen - 1) * stepX) / 2;
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Cấu tạo mạch Cacbon hữu cơ và đồng phân">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {isPolymer && (
          <>
            <path d="M 38 56 L 26 56 L 26 130 L 38 130" fill="none" stroke="#F6CD91" strokeWidth="3" />
            <path d="M 302 56 L 314 56 L 314 130 L 302 130" fill="none" stroke="#F6CD91" strokeWidth="3" />
            <text x="322" y="138" fill="#F6CD91" fontSize="14" fontWeight="bold" fontFamily="monospace">n</text>
          </>
        )}
        {Array.from({ length: mainLen }).map((_, i) => {
          const cx = startX + i * stepX;
          const cy = i % 2 === 0 ? 86 : 104;
          const nx = startX + (i + 1) * stepX;
          const ny = (i + 1) % 2 === 0 ? 86 : 104;
          return (
            <g key={i}>
              {i < mainLen - 1 && <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#F4E4C1" strokeWidth="4" />}
              <circle cx={cx} cy={cy} r="14" fill="#3A3F47" stroke="#C99A43" strokeWidth="2.2" />
              <text x={cx} y={cy + 4} textAnchor="middle" fill="#FFF8E7" fontSize="11" fontWeight="bold">C</text>
            </g>
          );
        })}
        {isBranched && (
          <g>
            <line x1={startX + stepX} y1="104" x2={startX + stepX} y2="146" stroke="#F4E4C1" strokeWidth="4" />
            <circle cx={startX + stepX} cy="146" r="14" fill="#8C3B47" stroke="#F6CD91" strokeWidth="2.2" />
            <text x={startX + stepX} y="150" textAnchor="middle" fill="#FFF8E7" fontSize="11" fontWeight="bold">CH₃</text>
          </g>
        )}
        <text x="170" y="176" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace">
          {isPolymer ? `Chuỗi Polymer trùng hợp n = ${n} mắt xích` : isBranched ? `Đồng phân mạch nhánh (${n} Cacbon)` : `Khung mạch Cacbon thẳng (${n} Cacbon)`}
        </text>
      </svg>
    );
  }

  if (visualKind === "vsepr") {
    const t = Math.round(params.shapeType ?? 2);
    const configs: Record<number, { center: string; ligands: Array<{ x: number; y: number; sym: string }>; polarDir: boolean }> = {
      1: { center: "C", ligands: [{ x: 96, y: 95, sym: "O" }, { x: 244, y: 95, sym: "O" }], polarDir: false },
      2: { center: "O", ligands: [{ x: 112, y: 138, sym: "H" }, { x: 228, y: 138, sym: "H" }], polarDir: true },
      3: { center: "B", ligands: [{ x: 170, y: 34, sym: "F" }, { x: 110, y: 136, sym: "F" }, { x: 230, y: 136, sym: "F" }], polarDir: false },
      4: { center: "N", ligands: [{ x: 108, y: 136, sym: "H" }, { x: 170, y: 150, sym: "H" }, { x: 232, y: 136, sym: "H" }], polarDir: true },
      5: { center: "C", ligands: [{ x: 170, y: 32, sym: "H" }, { x: 106, y: 132, sym: "H" }, { x: 170, y: 146, sym: "H" }, { x: 234, y: 132, sym: "H" }], polarDir: false },
    };
    const cfg = configs[t] ?? configs[2];
    return (
      <svg viewBox="0 0 340 190" className="w-full h-auto block" role="img" aria-label="Hình học phân tử VSEPR và vector lưỡng cực">
        <rect x="0" y="0" width="340" height="190" rx="14" fill="#1D2B3B" />
        {cfg.ligands.map((l, idx) => (
          <g key={idx}>
            <line x1="170" y1="95" x2={l.x} y2={l.y} stroke="#F4E4C1" strokeWidth="5" />
            <circle cx={l.x} cy={l.y} r="15" fill={l.sym === "H" ? "#F5F7FA" : l.sym === "O" ? "#D64545" : "#426B57"} stroke="#243447" strokeWidth="2" />
            <text x={l.x} y={l.y + 4} textAnchor="middle" fill={l.sym === "H" ? "#243447" : "#FFF8E7"} fontSize="11" fontWeight="bold">{l.sym}</text>
          </g>
        ))}
        <circle cx="170" cy="95" r="20" fill="#3B74B8" stroke="#FFF8E7" strokeWidth="2.2" />
        <text x="170" y="100" textAnchor="middle" fill="#FFF8E7" fontSize="13" fontWeight="bold">{cfg.center}</text>
        {/* Net dipole arrow when polar */}
        {cfg.polarDir ? (
          <g>
            <line x1="286" y1="125" x2="286" y2="55" stroke="#F6CD91" strokeWidth="3.5" />
            <polygon points="286,45 280,58 292,58" fill="#F6CD91" />
            <text x="286" y="144" textAnchor="middle" fill="#F6CD91" fontSize="9.5" fontFamily="monospace">μ ≠ 0 (Có cực)</text>
          </g>
        ) : (
          <text x="284" y="100" textAnchor="middle" fill="#B8D8B2" fontSize="9.5" fontFamily="monospace">μ = 0 (Đối xứng)</text>
        )}
        <text x="170" y="178" textAnchor="middle" fill="#F4E4C1" fontSize="10.5" fontFamily="monospace">
          Góc liên kết VSEPR: {primaryValue}°
        </text>
      </svg>
    );
  }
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
  const [params, setParams] = useState<Record<string, number>>(() => evaluateParametricChemistry(slug).params);
  const [t, setT] = useState(0);

  useEffect(() => {
    setParams(evaluateParametricChemistry(slug).params);
  }, [slug]);

  const { spec, output } = evaluateParametricChemistry(slug, params);
  const needsAnim = ["thermal-motion", "mass-balance", "electrolyte", "dissolution", "equilibrium"].includes(spec.visualKind);

  useEffect(() => {
    if (!needsAnim) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!document.hidden) {
        setT((prev) => (prev + (now - last) / 1000) % 60);
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [needsAnim]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 rounded-2xl border border-[#C99A43]/60 bg-[#FFFDF7] p-5 space-y-4">
        <h3 className="font-serif text-lg font-bold text-[#243447]">{spec.titleVi}</h3>
        <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3 text-center">
          <MathFormula latex={spec.formulaLatex} displayMode />
        </div>
        <ParametricChemistryDiagram
          slug={slug}
          visualKind={spec.visualKind}
          params={params}
          primaryValue={output.primaryValue}
          t={t}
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

"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { FormulaDefinition, FormulaVariable } from "@aetheria/shared-types";
import { describeScenarioChange, evaluateFormula } from "@aetheria/formula-engine";
import { AcademyButton, AcademyCard, MathFormula, ParameterSlider } from "@aetheria/ui";
import { FormulaPhenomenonStage } from "./FormulaPhenomenonStage";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceDot,
} from "recharts";
import {
  ArrowRight,
  CheckCircle2,
  GitCompare,
  Lock,
  RotateCcw,
  Save,
  Share2,
  Shuffle,
  Sparkles,
  Unlock,
} from "lucide-react";

interface UnitOption {
  unit: string;
  factorToSI: number;
  offsetToSI?: number;
}

const DEFAULT_UNIT_CONVERSIONS: Record<string, UnitOption[]> = {
  kg: [
    { unit: "kg", factorToSI: 1 },
    { unit: "g", factorToSI: 0.001 },
  ],
  N: [
    { unit: "N", factorToSI: 1 },
    { unit: "kN", factorToSI: 1000 },
  ],
  m: [
    { unit: "m", factorToSI: 1 },
    { unit: "cm", factorToSI: 0.01 },
    { unit: "km", factorToSI: 1000 },
  ],
  s: [
    { unit: "s", factorToSI: 1 },
    { unit: "phút", factorToSI: 60 },
  ],
  "m/s": [
    { unit: "m/s", factorToSI: 1 },
    { unit: "km/h", factorToSI: 1 / 3.6 },
  ],
  A: [
    { unit: "A", factorToSI: 1 },
    { unit: "mA", factorToSI: 0.001 },
  ],
  V: [
    { unit: "V", factorToSI: 1 },
    { unit: "mV", factorToSI: 0.001 },
  ],
  Ω: [
    { unit: "Ω", factorToSI: 1 },
    { unit: "kΩ", factorToSI: 1000 },
  ],
  J: [
    { unit: "J", factorToSI: 1 },
    { unit: "kJ", factorToSI: 1000 },
  ],
  W: [
    { unit: "W", factorToSI: 1 },
    { unit: "kW", factorToSI: 1000 },
  ],
  L: [
    { unit: "L", factorToSI: 1 },
    { unit: "mL", factorToSI: 0.001 },
  ],
  K: [
    { unit: "K", factorToSI: 1, offsetToSI: 0 },
    { unit: "°C", factorToSI: 1, offsetToSI: 273.15 },
  ],
};

function getUnitOptions(v: FormulaVariable): UnitOption[] {
  if (v.convertibleUnits && v.convertibleUnits.length > 0) return v.convertibleUnits;
  return DEFAULT_UNIT_CONVERSIONS[v.unit] ?? [{ unit: v.unit || "", factorToSI: 1 }];
}

function siToDisplay(siVal: number, opt: UnitOption): number {
  const offset = opt.offsetToSI ?? 0;
  return Number(((siVal - offset) / opt.factorToSI).toFixed(4));
}

function displayToSI(dispVal: number, opt: UnitOption): number {
  const offset = opt.offsetToSI ?? 0;
  return Number((dispVal * opt.factorToSI + offset).toFixed(6));
}

export function InteractiveFormulaPlayground({ formula }: { formula: FormulaDefinition }) {
  const defaultMap = useMemo(
    () => Object.fromEntries(formula.variables.map((v) => [v.symbol, v.defaultValue])),
    [formula]
  );

  const [values, setValues] = useState<Record<string, number>>(defaultMap);
  const [baseline, setBaseline] = useState<Record<string, number>>(defaultMap);
  const [solveFor, setSolveFor] = useState<string>(formula.primaryOutput);
  const [selectedSymbol, setSelectedSymbol] = useState<string>(formula.variables[0]?.symbol ?? "");
  const [lockedVars, setLockedVars] = useState<Record<string, boolean>>({});
  const [activeUnits, setActiveUnits] = useState<Record<string, string>>(() =>
    Object.fromEntries(formula.variables.map((v) => [v.symbol, v.unit]))
  );
  const [showCompare, setShowCompare] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Practice generator state
  const [practiceProblem, setPracticeProblem] = useState<{
    given: Record<string, number>;
    targetSymbol: string;
    expected: number;
    unit: string;
    steps: string[];
  } | null>(null);
  const [practiceInput, setPracticeInput] = useState("");
  const [practiceFeedback, setPracticeFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Restore shared config from query params (?solve=...&v_m=10...)
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const s = sp.get("solve");
    if (s && formula.rearrangements.some((r) => r.solveFor === s)) {
      setSolveFor(s);
    }
    const restored: Record<string, number> = {};
    let changed = false;
    for (const v of formula.variables) {
      const raw = sp.get(`v_${v.symbol}`);
      if (raw !== null && Number.isFinite(Number(raw))) {
        restored[v.symbol] = Number(raw);
        changed = true;
      }
    }
    if (changed) {
      setValues((prev) => ({ ...prev, ...restored }));
    }
  }, [formula]);

  const evalResult = useMemo(() => evaluateFormula(formula, values, solveFor), [formula, values, solveFor]);
  const comparisonText = useMemo(
    () => describeScenarioChange(formula, baseline, values, solveFor),
    [formula, baseline, values, solveFor]
  );

  const selectedVar = formula.variables.find((v) => v.symbol === selectedSymbol);
  const plotVar = useMemo(() => {
    const chosen = formula.variables.find((v) => v.symbol === selectedSymbol && v.symbol !== solveFor);
    return chosen ?? formula.variables.find((v) => v.symbol !== solveFor) ?? null;
  }, [formula, selectedSymbol, solveFor]);

  // Sensitivity curve: vary plotVar from min -> max holding other variables constant
  const sensitivityData = useMemo(() => {
    if (!plotVar) return [];
    const points: Array<{ x: number; y: number }> = [];
    const steps = 20;
    for (let i = 0; i <= steps; i++) {
      const xv = Number((plotVar.min + ((plotVar.max - plotVar.min) * i) / steps).toFixed(3));
      const res = evaluateFormula(formula, { ...values, [plotVar.symbol]: xv }, solveFor);
      if (res.valid && res.value !== null && Math.abs(res.value) < 1e6) {
        points.push({ x: xv, y: res.value });
      }
    }
    return points;
  }, [formula, plotVar, values, solveFor]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleSaveExperiment = async () => {
    const res = await fetch("/api/experiments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: `Công thức ${formula.nameVi} (Tìm ${solveFor})`,
        simulationId: formula.linkedSimulationSlug || formula.slug,
        subject: formula.subject,
        hypothesis: `Khảo sát công thức ${formula.nameVi} khi giải tìm ${solveFor}`,
        initialParameters: baseline,
        finalParameters: values,
        results: evalResult.valid ? { [solveFor]: evalResult.value ?? 0 } : { error: evalResult.errorVi ?? "Lỗi" },
        relatedFormulas: [formula.slug],
      }),
    });
    if (res.ok) notify("Đã lưu cấu hình công thức vào Kho thí nghiệm!");
  };

  const handleShareConfig = async () => {
    const sp = new URLSearchParams();
    sp.set("solve", solveFor);
    for (const v of formula.variables) {
      if (v.symbol !== solveFor) sp.set(`v_${v.symbol}`, String(values[v.symbol]));
    }
    const shareUrl = `${window.location.origin}${window.location.pathname}?${sp.toString()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      notify("Đã sao chép đường dẫn chia sẻ cấu hình công thức!");
    } catch {
      window.history.replaceState({}, "", `?${sp.toString()}`);
      notify("Đã cập nhật URL thanh địa chỉ để chia sẻ!");
    }
  };

  const generatePractice = () => {
    const given: Record<string, number> = {};
    for (const v of formula.variables) {
      if (v.symbol === solveFor) continue;
      const safeMin = v.mustBePositive ? Math.max(v.min, v.step || 0.5) : v.min;
      const span = Math.max(v.step || 1, v.max - safeMin);
      const stepsCount = Math.max(1, Math.floor(span / (v.step || 1)));
      const pick = safeMin + Math.floor(Math.random() * (stepsCount + 1)) * (v.step || 1);
      given[v.symbol] = Number(pick.toFixed(2));
      if (v.nonZero && Math.abs(given[v.symbol]) < 1e-6) {
        given[v.symbol] = v.defaultValue || 1;
      }
    }
    const res = evaluateFormula(formula, given, solveFor);
    if (res.valid && res.value !== null) {
      setPracticeProblem({
        given,
        targetSymbol: solveFor,
        expected: res.value,
        unit: res.unit,
        steps: res.stepsVi,
      });
      setPracticeInput("");
      setPracticeFeedback(null);
    }
  };

  const checkPractice = () => {
    if (!practiceProblem) return;
    const parsed = Number(practiceInput.replace(",", "."));
    if (!Number.isFinite(parsed)) {
      setPracticeFeedback({ ok: false, msg: "Vui lòng nhập một số hợp lệ." });
      return;
    }
    const tol = Math.max(0.05, Math.abs(practiceProblem.expected) * 0.02);
    if (Math.abs(parsed - practiceProblem.expected) <= tol) {
      setPracticeFeedback({
        ok: true,
        msg: `Chính xác! ${practiceProblem.targetSymbol} = ${practiceProblem.expected} ${practiceProblem.unit}.`,
      });
    } else {
      setPracticeFeedback({
        ok: false,
        msg: `Chưa chính xác. Đáp án đúng là ${practiceProblem.expected} ${practiceProblem.unit}. Xem lời giải từng bước bên dưới!`,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Clickable Interactive Formula Banner */}
      <AcademyCard className="p-6 bg-gradient-to-br from-[#FFFDF7] to-[#F4E4C1]/45">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-mono font-semibold text-[#8C3B47] bg-[#F3B8B8]/35 px-2.5 py-1 rounded-full">
              Công thức tương tác — Chạm vào từng ký hiệu để khám phá
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447] mt-1">{formula.nameVi}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {formula.rearrangements.map((r) => (
              <button
                key={r.solveFor}
                type="button"
                onClick={() => {
                  setSolveFor(r.solveFor);
                  setSelectedSymbol(r.solveFor);
                }}
                className={`min-h-[40px] px-3.5 rounded-xl text-sm font-semibold border cursor-pointer transition-colors ${
                  solveFor === r.solveFor
                    ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]"
                    : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/50 hover:bg-[#F4E4C1]"
                }`}
              >
                Tìm {r.solveFor}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFF8E7] border-2 border-[#C99A43]/70 p-5 text-center">
          <MathFormula latex={evalResult.latexUsed} displayMode className="text-xl sm:text-2xl" />
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {formula.variables.map((v) => (
              <button
                key={v.symbol}
                type="button"
                onClick={() => setSelectedSymbol(v.symbol)}
                className={`px-3.5 py-2 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                  selectedSymbol === v.symbol
                    ? "bg-[#C99A43] text-[#243447] border-[#74513C] shadow-sm scale-105"
                    : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/50 hover:bg-[#F4E4C1]"
                }`}
              >
                <span className="font-mono font-bold mr-1.5">{v.symbol}</span>
                <span>{v.nameVi}</span>
                {v.symbol === solveFor && (
                  <span className="ml-1.5 text-[11px] px-1.5 py-0.5 rounded bg-[#426B57] text-[#FFF8E7]">
                    Đang tính
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {selectedVar && (
          <div className="mt-4 rounded-xl bg-[#243447] text-[#FFF8E7] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-[#F6CD91]">
                Ký hiệu {selectedVar.symbol} · Đơn vị chuẩn SI: {selectedVar.unit || "Không thứ nguyên"}
              </div>
              <div className="font-serif font-bold text-lg">{selectedVar.nameVi}</div>
              <p className="text-sm text-[#F4E4C1]/90 mt-0.5">{selectedVar.descriptionVi}</p>
            </div>
            <div className="text-right font-mono">
              <div className="text-xs text-[#F4E4C1]/75">Giá trị hiện tại</div>
              <div className="text-2xl font-bold text-[#F6CD91]">
                {selectedVar.symbol === solveFor
                  ? evalResult.valid
                    ? `${evalResult.value} ${evalResult.unit}`
                    : "Lỗi miền xác định"
                  : `${values[selectedVar.symbol]} ${selectedVar.unit}`}
              </div>
            </div>
          </div>
        )}

        {toast && (
          <div className="mt-3 rounded-xl bg-[#426B57] text-[#FFF8E7] px-4 py-2 text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {toast}
          </div>
        )}

        {/* Complete Variable Definitions & SI Units Reference Table */}
        <div className="mt-4 overflow-x-auto rounded-2xl border border-[#C99A43]/50 bg-[#FFFDF7]">
          <table className="w-full text-xs">
            <thead className="bg-[#243447] text-[#FFF8E7]">
              <tr>
                <th className="p-2.5 text-left">Ký hiệu</th>
                <th className="p-2.5 text-left">Tên đại lượng</th>
                <th className="p-2.5 text-center">Đơn vị SI</th>
                <th className="p-2.5 text-left">Ý nghĩa &amp; Điều kiện</th>
                <th className="p-2.5 text-right">Giá trị hiện tại</th>
              </tr>
            </thead>
            <tbody>
              {formula.variables.map((v) => {
                const curVal =
                  v.symbol === solveFor
                    ? evalResult.valid
                      ? evalResult.value
                      : "Lỗi"
                    : values[v.symbol];
                return (
                  <tr
                    key={v.symbol}
                    onClick={() => setSelectedSymbol(v.symbol)}
                    className={`border-t border-[#C99A43]/25 cursor-pointer transition-colors ${
                      selectedSymbol === v.symbol ? "bg-[#F4E4C1]/65" : "hover:bg-[#FFF8E7]"
                    }`}
                  >
                    <td className="p-2.5 font-mono font-bold text-[#8C3B47]">{v.symbol}</td>
                    <td className="p-2.5 font-semibold text-[#243447]">{v.nameVi}</td>
                    <td className="p-2.5 text-center font-mono text-[#426B57]">{v.unit || "—"}</td>
                    <td className="p-2.5 text-[#4A433B]">
                      {v.descriptionVi}
                      {v.mustBePositive ? " (Phải > 0)" : v.nonZero ? " (Phải ≠ 0)" : ""}
                    </td>
                    <td className="p-2.5 text-right font-mono font-bold text-[#243447]">
                      {curVal} {v.unit}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </AcademyCard>

      {/* Sliders with Unit Conversion & Locks + Live Result & Sensitivity Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <AcademyCard className="lg:col-span-7 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-lg font-bold text-[#243447]">Điều chỉnh từng đại lượng (Có đổi đơn vị & khóa biến)</h2>
            <div className="flex flex-wrap gap-1.5">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setBaseline({ ...values });
                  setShowCompare(true);
                }}
              >
                <GitCompare className="w-4 h-4" /> So sánh
              </AcademyButton>
              <AcademyButton variant="secondary" onClick={handleSaveExperiment}>
                <Save className="w-4 h-4" /> Lưu
              </AcademyButton>
              <AcademyButton variant="ghost" onClick={handleShareConfig}>
                <Share2 className="w-4 h-4" /> Chia sẻ
              </AcademyButton>
              <AcademyButton
                variant="ghost"
                onClick={() => {
                  setValues(defaultMap);
                  setBaseline(defaultMap);
                  setLockedVars({});
                }}
              >
                <RotateCcw className="w-4 h-4" /> Đặt lại
              </AcademyButton>
            </div>
          </div>

          <div className="space-y-3">
            {formula.variables
              .filter((v) => v.symbol !== solveFor)
              .map((v) => {
                const unitOpts = getUnitOptions(v);
                const chosenUnitName = activeUnits[v.symbol] ?? unitOpts[0].unit;
                const chosenOpt = unitOpts.find((u) => u.unit === chosenUnitName) ?? unitOpts[0];
                const siVal = values[v.symbol] ?? v.defaultValue;
                const dispVal = siToDisplay(siVal, chosenOpt);
                const isLocked = Boolean(lockedVars[v.symbol]);

                return (
                  <div key={v.symbol} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                      <button
                        type="button"
                        onClick={() => setLockedVars((prev) => ({ ...prev, [v.symbol]: !prev[v.symbol] }))}
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg border cursor-pointer ${
                          isLocked
                            ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]"
                            : "bg-[#FFF8E7] text-[#74513C] border-[#C99A43]/40"
                        }`}
                      >
                        {isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                        {isLocked ? `Đang khóa ${v.symbol}` : `Khóa biến ${v.symbol}`}
                      </button>

                      {unitOpts.length > 1 && (
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="text-[#74513C]">Đơn vị:</span>
                          <select
                            aria-label={`Đổi đơn vị cho ${v.nameVi}`}
                            value={chosenOpt.unit}
                            onChange={(e) => setActiveUnits((prev) => ({ ...prev, [v.symbol]: e.target.value }))}
                            className="rounded-lg border border-[#C99A43] bg-[#FFFDF7] px-2 py-1 font-mono text-xs font-bold text-[#243447]"
                          >
                            {unitOpts.map((uo) => (
                              <option key={uo.unit} value={uo.unit}>{uo.unit}</option>
                            ))}
                          </select>
                          <span className="font-mono text-[#426B57] font-semibold">
                            = {dispVal} {chosenOpt.unit}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className={isLocked ? "opacity-60 pointer-events-none" : ""}>
                      <ParameterSlider
                        label={v.nameVi}
                        symbol={v.symbol}
                        value={siVal}
                        min={v.min}
                        max={v.max}
                        step={v.step}
                        unit={v.unit}
                        highlighted={selectedSymbol === v.symbol}
                        onChange={(val) => setValues((prev) => ({ ...prev, [v.symbol]: val }))}
                      />
                    </div>

                    {unitOpts.length > 1 && chosenOpt.unit !== v.unit && !isLocked && (
                      <div className="flex items-center gap-2 px-2 text-xs font-mono">
                        <span className="text-[#74513C]">Nhập nhanh theo {chosenOpt.unit}:</span>
                        <input
                          type="number"
                          aria-label={`Nhập giá trị ${v.nameVi} theo ${chosenOpt.unit}`}
                          value={dispVal}
                          onChange={(e) => {
                            const n = Number(e.target.value);
                            if (Number.isFinite(n)) {
                              setValues((prev) => ({ ...prev, [v.symbol]: displayToSI(n, chosenOpt) }));
                            }
                          }}
                          className="w-28 rounded-lg border border-[#C99A43] bg-[#FFFDF7] px-2 py-1 font-mono"
                        />
                        <span>→ chuẩn SI: <strong>{siVal} {v.unit}</strong></span>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>

          {/* Live Dynamic Phenomenon Stage */}
          <FormulaPhenomenonStage
            formula={formula}
            values={values}
            solveFor={solveFor}
            resultValue={evalResult.valid ? evalResult.value : null}
            selectedSymbol={selectedSymbol}
          />

          {/* Live Sensitivity Graph */}
          {plotVar && sensitivityData.length > 1 && (
            <div className="rounded-2xl bg-[#FFF8E7] border border-[#C99A43]/45 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-serif font-bold text-sm text-[#243447]">
                  Đồ thị phụ thuộc: {solveFor} theo {plotVar.nameVi} ({plotVar.symbol})
                </span>
                <span className="text-xs font-mono text-[#74513C]">Giữ nguyên các biến còn lại</span>
              </div>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sensitivityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8D8B5" />
                    <XAxis dataKey="x" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="y" name={`${solveFor} (${evalResult.unit})`} stroke="#426B57" strokeWidth={2.5} dot={false} isAnimationActive={false} />
                    {evalResult.valid && evalResult.value !== null && (
                      <ReferenceDot x={values[plotVar.symbol]} y={evalResult.value} r={5.5} fill="#8C3B47" stroke="#FFF8E7" />
                    )}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </AcademyCard>

        <AcademyCard className="lg:col-span-5 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <h2 className="font-serif text-lg font-bold text-[#243447]">Kết quả & Lời giải từng bước</h2>
            {evalResult.valid ? (
              <div className="rounded-2xl bg-[#426B57]/12 border border-[#426B57]/45 p-4">
                <div className="text-xs font-semibold text-[#2E5240]">
                  Kết quả xác định cho {evalResult.solveFor}
                </div>
                <div className="font-mono text-3xl font-bold text-[#243447] mt-1">
                  {evalResult.solveFor} = {evalResult.value} {evalResult.unit}
                </div>
                <ol className="mt-3 space-y-1.5 text-sm text-[#282622]">
                  {evalResult.stepsVi.map((st, idx) => (
                    <li key={idx} className="leading-relaxed">{st}</li>
                  ))}
                </ol>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#8C3B47]/12 border border-[#8C3B47]/50 p-4 text-sm text-[#8C3B47] font-medium">
                {evalResult.errorVi}
              </div>
            )}

            {showCompare && (
              <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/60 p-3.5 text-sm text-[#243447] space-y-2.5">
                <div className="font-serif font-bold">Phân tích so sánh hai kịch bản (Ban đầu vs Thay đổi)</div>
                <p className="text-xs leading-relaxed">{comparisonText}</p>
                <div className="overflow-x-auto rounded-lg border border-[#C99A43]/40 bg-[#FFFDF7]">
                  <table className="w-full text-[11px] font-mono">
                    <thead className="bg-[#243447] text-[#FFF8E7]">
                      <tr>
                        <th className="p-1.5 text-left">Đại lượng</th>
                        <th className="p-1.5 text-right">Ban đầu</th>
                        <th className="p-1.5 text-right">Thay đổi</th>
                        <th className="p-1.5 text-right">Tỉ lệ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {formula.variables
                        .filter((v) => v.symbol !== solveFor)
                        .map((v) => {
                          const b = baseline[v.symbol] ?? v.defaultValue;
                          const c = values[v.symbol] ?? v.defaultValue;
                          const ratio = b !== 0 ? (c / b).toFixed(2) : "—";
                          return (
                            <tr key={v.symbol} className="border-t border-[#C99A43]/25">
                              <td className="p-1.5 font-bold">{v.symbol}</td>
                              <td className="p-1.5 text-right">{b} {v.unit}</td>
                              <td className="p-1.5 text-right text-[#426B57] font-bold">{c} {v.unit}</td>
                              <td className="p-1.5 text-right">{ratio}×</td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Dynamic Practice Problem Generator */}
            <div className="rounded-2xl bg-[#F4E4C1]/45 border border-[#C99A43]/55 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif font-bold text-sm text-[#243447]">Bài tập tự luyện ngẫu nhiên</span>
                <AcademyButton variant="gold" onClick={generatePractice}>
                  <Shuffle className="w-3.5 h-3.5" /> Tạo bài tập mới
                </AcademyButton>
              </div>
              {practiceProblem ? (
                <div className="space-y-2 text-sm">
                  <p className="text-[#282622]">
                    Cho{" "}
                    <strong>
                      {Object.entries(practiceProblem.given)
                        .map(([k, v]) => {
                          const fv = formula.variables.find((x) => x.symbol === k);
                          return `${k} = ${v} ${fv?.unit ?? ""}`.trim();
                        })
                        .join(", ")}
                    </strong>
                    . Hãy tính <strong>{practiceProblem.targetSymbol}</strong> ({practiceProblem.unit || "đơn vị chuẩn"}):
                  </p>
                  <div className="flex gap-2">
                    <input
                      value={practiceInput}
                      onChange={(e) => setPracticeInput(e.target.value)}
                      placeholder={`Nhập giá trị ${practiceProblem.targetSymbol}...`}
                      className="flex-1 rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 font-mono text-sm"
                    />
                    <AcademyButton variant="primary" onClick={checkPractice}>Kiểm tra</AcademyButton>
                  </div>
                  {practiceFeedback && (
                    <div
                      className={`rounded-xl p-3 text-xs space-y-1 ${
                        practiceFeedback.ok ? "bg-[#426B57]/15 text-[#2E5240]" : "bg-[#8C3B47]/12 text-[#8C3B47]"
                      }`}
                    >
                      <div className="font-bold">{practiceFeedback.msg}</div>
                      {!practiceFeedback.ok &&
                        practiceProblem.steps.map((s, i) => <div key={i}>{s}</div>)}
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-[#5A4636]">
                  Nhấn &ldquo;Tạo bài tập mới&rdquo; để sinh đề toán tính {solveFor} xác định bằng bộ tính chuẩn SI!
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-[#C99A43]/30">
            <Link
              href={`/tutor?subject=${encodeURIComponent(formula.subject)}&q=${encodeURIComponent(`Giải thích giúp em ý nghĩa và cách vận dụng công thức "${formula.nameVi}"`)}`}
              className="block"
            >
              <AcademyButton variant="secondary" className="w-full">
                Hỏi Lumi AI giải thích công thức này
              </AcademyButton>
            </Link>
            {formula.linkedSimulationSlug && (
              <Link href={`/simulations/${formula.linkedSimulationSlug}`} className="block">
                <AcademyButton variant="primary" className="w-full">
                  Mở mô phỏng trực quan tương ứng <ArrowRight className="w-4 h-4" />
                </AcademyButton>
              </Link>
            )}
            {formula.supportsFormulaToWorld && (
              <Link href={`/explore/formula-to-world?formula=${encodeURIComponent(formula.slug)}`} className="block">
                <AcademyButton variant="gold" className="w-full">
                  <Sparkles className="w-4 h-4" /> Biến công thức này thành Thế giới
                </AcademyButton>
              </Link>
            )}
          </div>
        </AcademyCard>
      </div>
    </div>
  );
}

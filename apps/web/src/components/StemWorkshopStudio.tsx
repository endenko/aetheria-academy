"use client";
import React, { useEffect, useMemo, useState } from "react";
import {
  BRIDGE_MATERIALS,
  FILTER_LAYERS,
  evaluateSolarWindTurbine,
  evaluateStemBridge,
  evaluateStemFiltration,
  evaluateWaterRocket,
  type BridgeMaterialKey,
  type FilterLayerId,
  type NoseConeShape,
} from "@aetheria/physics-engine";
import { AcademyButton, CharacterDialogue, MathFormula, ParameterSlider, ParchmentPanel } from "@aetheria/ui";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  BookmarkPlus,
  CheckCircle2,
  Droplets,
  Fan,
  Hammer,
  Rocket,
  RotateCcw,
  Sparkles,
  Wrench,
} from "lucide-react";

type KitId = "bridge" | "rocket" | "filtration" | "wind";

const DEFAULT_FILTER_ORDER: FilterLayerId[] = [
  "gravel",
  "coarse-sand",
  "fine-sand",
  "activated-charcoal",
  "cotton",
];

const KIT_TABS: Array<{ id: KitId; title: string; subtitle: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "bridge", title: "1. Cầu Giàn Chịu Lực", subtitle: "Cơ học kết cấu & Mô-men uốn", icon: Hammer },
  { id: "rocket", title: "2. Tên Lửa Nước Áp Suất", subtitle: "Phản lực Newton III & Khí động", icon: Rocket },
  { id: "filtration", title: "3. Cột Lọc Nước 5 Tầng", subtitle: "Hóa học dung dịch & Độ đục pH", icon: Droplets },
  { id: "wind", title: "4. Tuabin Gió Phát Điện", subtitle: "Chuyển hóa cơ năng → Điện năng", icon: Fan },
];

export function StemWorkshopStudio() {
  const [activeKit, setActiveKit] = useState<KitId>("bridge");
  const [saveFeedback, setSaveFeedback] = useState<string>("");

  // Kit 1 — Bridge state
  const [spanM, setSpanM] = useState(4.0);
  const [thicknessCm, setThicknessCm] = useState(5);
  const [material, setMaterial] = useState<BridgeMaterialKey>("bamboo");
  const [trussTriangles, setTrussTriangles] = useState(4);
  const [truckMassKg, setTruckMassKg] = useState(260);

  // Kit 2 — Water rocket state
  const [waterPct, setWaterPct] = useState(36);
  const [pressurePsi, setPressurePsi] = useState(65);
  const [noseShape, setNoseShape] = useState<NoseConeShape>("cone");
  const [angleDeg, setAngleDeg] = useState(72);
  const [rocketProgress, setRocketProgress] = useState(1);
  const [rocketFlying, setRocketFlying] = useState(false);

  // Kit 3 — Water filtration column state
  const [layers, setLayers] = useState<FilterLayerId[]>(DEFAULT_FILTER_ORDER);
  const [inputTurbidityNtu, setInputTurbidityNtu] = useState(140);
  const [inputPh, setInputPh] = useState(5.1);

  // Kit 4 — Wind turbine generator state
  const [bladeCount, setBladeCount] = useState(3);
  const [bladePitchDeg, setBladePitchDeg] = useState(16);
  const [windSpeedMs, setWindSpeedMs] = useState(10.5);
  const [gearRatio, setGearRatio] = useState(5);
  const [rotorAngle, setRotorAngle] = useState(0);

  const bridgeRes = useMemo(
    () => evaluateStemBridge({ spanM, thicknessCm, material, trussTriangles, truckMassKg }),
    [spanM, thicknessCm, material, trussTriangles, truckMassKg]
  );

  const rocketRes = useMemo(
    () => evaluateWaterRocket({ waterPct, pressurePsi, noseShape, angleDeg }),
    [waterPct, pressurePsi, noseShape, angleDeg]
  );

  const filtrationRes = useMemo(
    () => evaluateStemFiltration({ layersTopToBottom: layers, inputTurbidityNtu, inputPh }),
    [layers, inputTurbidityNtu, inputPh]
  );

  const windRes = useMemo(
    () => evaluateSolarWindTurbine({ bladeCount, bladePitchDeg, windSpeedMs, gearRatio }),
    [bladeCount, bladePitchDeg, windSpeedMs, gearRatio]
  );

  // Continuous rotation for Wind Turbine rotor proportional to RPM
  useEffect(() => {
    if (activeKit !== "wind" || windRes.rotorRpm <= 0) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) {
        setRotorAngle((a) => (a + (windRes.rotorRpm * 6) * dt) % 360);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [activeKit, windRes.rotorRpm]);

  // Animated water rocket launch sequence
  useEffect(() => {
    if (!rocketFlying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setRocketProgress((prev) => {
        const next = prev + dt * 0.55;
        if (next >= 1) {
          setRocketFlying(false);
          return 1;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [rocketFlying]);

  const moveLayer = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= layers.length) return;
    const copy = [...layers];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setLayers(copy);
  };

  const toggleLayerPresence = (id: FilterLayerId) => {
    if (layers.includes(id)) {
      if (layers.length <= 1) return;
      setLayers(layers.filter((l) => l !== id));
    } else {
      setLayers([...layers, id]);
    }
  };

  const saveReport = async () => {
    const summaries: Record<KitId, { title: string; content: string }> = {
      bridge: {
        title: `Báo cáo STEM Cầu Giàn (${BRIDGE_MATERIALS[material].nameVi})`,
        content: `Nhịp L=${spanM}m, Dày h=${thicknessCm}cm, Số nhịp tam giác=${trussTriangles}, Tải xe=${truckMassKg}kg -> Độ võng=${bridgeRes.deflectionMm}mm, Hệ số an toàn SF=${bridgeRes.safetyFactor}. Nhận xét: ${bridgeRes.explanationVi}`,
      },
      rocket: {
        title: "Báo cáo STEM Tên Lửa Nước Áp Suất",
        content: `Nước=${waterPct}%, Áp suất=${pressurePsi} PSI, Mũi=${noseShape}, Góc=${angleDeg}° -> Đỉnh Hmax=${rocketRes.apogeeM}m, Tầm xa R=${rocketRes.rangeM}m. ${rocketRes.verdictVi}`,
      },
      filtration: {
        title: "Báo cáo STEM Cột Lọc Nước 5 Tầng",
        content: `Thứ tự từ trên xuống: ${layers.map((l) => FILTER_LAYERS[l].nameVi).join(" -> ")}. Độ đục đầu vào ${inputTurbidityNtu} NTU -> đầu ra ${filtrationRes.outputTurbidityNtu} NTU (Độ trong ${filtrationRes.clarityPct}%), pH ${inputPh} -> ${filtrationRes.outputPh}. ${filtrationRes.diagnosisVi}`,
      },
      wind: {
        title: "Báo cáo STEM Tuabin Gió Phát Điện",
        content: `${bladeCount} cánh, Góc nghiêng ${bladePitchDeg}°, Gió ${windSpeedMs} m/s, Hộp số 1:${gearRatio} -> Công suất ${windRes.electricalPowerW} W (Cp=${windRes.cpEfficiencyPct}%), Sáng ${windRes.bulbsLitCount}/12 LED. ${windRes.statusVi}`,
      },
    };
    const report = summaries[activeKit];
    try {
      const res = await fetch("/api/notebooks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: report.title,
          folder: "Xưởng Thực hành STEM",
          subject: activeKit === "filtration" ? "chemistry" : "physics",
          content: report.content,
          tags: ["STEM", activeKit],
        }),
      });
      if (res.ok) {
        setSaveFeedback("Đã lưu bản vẽ & kết quả đo STEM vào Sổ tay cá nhân!");
      } else {
        setSaveFeedback("Đã ghi nhận kết quả thiết kế trên phiên trình duyệt hiện tại.");
      }
    } catch {
      setSaveFeedback("Đã ghi nhận kết quả thiết kế trên phiên trình duyệt hiện tại.");
    }
  };

  // Helper values for SVG Bridge rendering
  const bridgeSagPx = bridgeRes.collapsed ? 42 : Math.min(28, bridgeRes.deflectionMm * 0.45);
  const deckStrokeColor =
    bridgeRes.statusVi === "sap-cau"
      ? "#B91C1C"
      : bridgeRes.statusVi === "canh-bao"
      ? "#D97706"
      : BRIDGE_MATERIALS[material].color;

  // Rocket animation sample along trajectory
  const rIdx = Math.min(
    rocketRes.trajectory.length - 1,
    Math.floor(rocketProgress * (rocketRes.trajectory.length - 1))
  );
  const curPt = rocketRes.trajectory[rIdx] ?? { x: 0, y: 0 };
  const maxTrackX = Math.max(40, rocketRes.rangeM * 1.15);
  const maxTrackY = Math.max(36, rocketRes.apogeeM * 1.25);
  const toRocketSvgX = (x: number) => 70 + (x / maxTrackX) * 480;
  const toRocketSvgY = (y: number) => 228 - (y / maxTrackY) * 188;

  // Solution tint color by filtration output clarity
  const cleanWaterColor =
    filtrationRes.clarityPct >= 92
      ? "#CBEBF9"
      : filtrationRes.clarityPct >= 75
      ? "#D8E4D3"
      : "#B69C74";

  const phStripColor =
    filtrationRes.outputPh < 5.8
      ? "#F08A7B"
      : filtrationRes.outputPh > 7.8
      ? "#7DAEE0"
      : "#6DB888";

  return (
    <div className="space-y-6">
      {/* KIT SELECTOR TABS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {KIT_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeKit === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveKit(tab.id);
                setSaveFeedback("");
              }}
              className={`text-left rounded-2xl border-2 p-4 transition-all cursor-pointer ${
                active
                  ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43] shadow-md"
                  : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45 hover:border-[#243447]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    active ? "bg-[#C99A43] text-[#243447]" : "bg-[#F4E4C1] text-[#74513C]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-serif font-bold text-sm sm:text-base leading-tight">{tab.title}</div>
                  <div className={`text-xs mt-0.5 ${active ? "text-[#F4E4C1]/85" : "text-[#74513C]"}`}>
                    {tab.subtitle}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {saveFeedback && (
        <div className="rounded-xl bg-[#426B57]/15 border border-[#426B57]/40 px-4 py-2.5 text-sm font-semibold text-[#2E5240] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{saveFeedback}</span>
        </div>
      )}

      {/* =====================================================================
       * KIT 1: CẦU GIÀN CHỊU LỰC
       * ===================================================================== */}
      {activeKit === "bridge" && (
        <ParchmentPanel
          title="Kit 1: Xưởng Chế Tạo Cầu Giàn & Phân Tích Ứng Suất"
          subtitle="Thiết kế cầu mô hình STEM: chọn vật liệu, số nhịp giàn tam giác và kiểm thử xe tải trọng lớn."
          action={
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setSpanM(4.0);
                  setThicknessCm(5);
                  setMaterial("balsa");
                  setTrussTriangles(0);
                  setTruckMassKg(320);
                }}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Thử lỗi: Không dùng giàn
              </AcademyButton>
              <AcademyButton
                variant="gold"
                onClick={() => {
                  setSpanM(4.0);
                  setThicknessCm(7);
                  setMaterial("bamboo");
                  setTrussTriangles(6);
                  setTruckMassKg(300);
                }}
              >
                <Sparkles className="w-3.5 h-3.5" /> Cấu hình Chuẩn Kỹ sư
              </AcademyButton>
              <AcademyButton variant="primary" onClick={saveReport}>
                <BookmarkPlus className="w-3.5 h-3.5" /> Lưu Báo cáo
              </AcademyButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-2xl border-2 border-[#C99A43]/70 stem-blueprint-grid p-3 overflow-hidden">
                <svg viewBox="0 0 600 265" className="w-full h-auto block" role="img" aria-label="Mô hình kiểm thử cầu giàn STEM">
                  <defs>
                    <marker id="bridgeForceArrow" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
                      <polygon points="0 0, 10 5, 0 10" fill="#F3B8B8" />
                    </marker>
                  </defs>
                  {/* River water below */}
                  <path d="M0 225 Q150 215 300 225 T600 225 L600 265 L0 265 Z" fill="#2A5878" opacity="0.65" />
                  {/* Left & Right stone abutments */}
                  <rect x="20" y="135" width="76" height="96" rx="4" fill="#6F675E" stroke="#C99A43" strokeWidth="2" />
                  <rect x="504" y="135" width="76" height="96" rx="4" fill="#6F675E" stroke="#C99A43" strokeWidth="2" />
                  <text x="58" y="218" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontFamily="monospace">MỐ TRÁI</text>
                  <text x="542" y="218" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontFamily="monospace">MỐ PHẢI</text>

                  {/* Span dimension ruler */}
                  <line x1="96" y1="248" x2="504" y2="248" stroke="#A9D9EE" strokeWidth="1.2" strokeDasharray="4 3" />
                  <text x="300" y="244" textAnchor="middle" fill="#A9D9EE" fontSize="11" fontFamily="monospace">
                    Nhịp cầu L = {spanM.toFixed(1)} m · Võng tâm δ = {bridgeRes.deflectionMm} mm
                  </text>

                  {/* Bridge Deck (Bends downward smoothly in midspan or snaps when collapsed) */}
                  {!bridgeRes.collapsed ? (
                    <path
                      d={`M 92 138 Q 300 ${138 + bridgeSagPx * 2} 508 138`}
                      fill="none"
                      stroke={deckStrokeColor}
                      strokeWidth={Math.max(6, thicknessCm * 1.15)}
                      strokeLinecap="round"
                    />
                  ) : (
                    <g>
                      <line x1="92" y1="138" x2="285" y2="195" stroke="#B91C1C" strokeWidth={Math.max(6, thicknessCm * 1.1)} strokeLinecap="round" />
                      <line x1="508" y1="138" x2="315" y2="195" stroke="#B91C1C" strokeWidth={Math.max(6, thicknessCm * 1.1)} strokeLinecap="round" />
                      <text x="300" y="212" textAnchor="middle" fill="#FCA5A5" fontSize="13" fontWeight="bold">
                        GÃY DẦM GIỮA NHỊP (Vượt ngưỡng bền {bridgeRes.yieldLimitMpa} MPa!)
                      </text>
                    </g>
                  )}

                  {/* Warren Truss Triangles above deck */}
                  {trussTriangles > 0 && !bridgeRes.collapsed && (
                    <g stroke="#F6CD91" strokeWidth="2.5" fill="none">
                      <line x1="125" y1={90 + bridgeSagPx * 0.45} x2="475" y2={90 + bridgeSagPx * 0.45} />
                      {Array.from({ length: trussTriangles }).map((_, idx) => {
                        const segW = 408 / trussTriangles;
                        const x1 = 96 + idx * segW;
                        const x2 = x1 + segW;
                        const xMid = (x1 + x2) / 2;
                        const sagFactor = 1 - Math.abs((xMid - 300) / 204);
                        const yDeck1 = 138 + bridgeSagPx * (1 - Math.abs((x1 - 300) / 204));
                        const yDeck2 = 138 + bridgeSagPx * (1 - Math.abs((x2 - 300) / 204));
                        const yApex = 90 + bridgeSagPx * sagFactor;
                        return (
                          <g key={idx}>
                            <line x1={x1} y1={yDeck1} x2={xMid} y2={yApex} />
                            <line x1={xMid} y1={yApex} x2={x2} y2={yDeck2} />
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {/* Loaded Truck centered on bridge + Force Vector */}
                  <g transform={`translate(256, ${98 + (bridgeRes.collapsed ? 42 : bridgeSagPx)})`}>
                    <rect x="0" y="10" width="88" height="24" rx="4" fill="#F4E4C1" stroke="#243447" strokeWidth="2" />
                    <rect x="64" y="0" width="24" height="24" rx="3" fill="#C99A43" stroke="#243447" strokeWidth="2" />
                    <circle cx="18" cy="36" r="6" fill="#1F2E40" stroke="#FFF8E7" strokeWidth="1.5" />
                    <circle cx="70" cy="36" r="6" fill="#1F2E40" stroke="#FFF8E7" strokeWidth="1.5" />
                    <text x="32" y="26" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#243447" fontFamily="monospace">
                      {truckMassKg}kg
                    </text>
                    <line x1="44" y1="38" x2="44" y2="74" stroke="#F3B8B8" strokeWidth="3" markerEnd="url(#bridgeForceArrow)" />
                    <text x="52" y="66" fill="#F3B8B8" fontSize="10" fontFamily="monospace">
                      P={bridgeRes.loadNewton}N
                    </text>
                  </g>
                </svg>
              </div>

              <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#243447] flex items-center gap-1.5">
                    <Wrench className="w-4 h-4 text-[#8C3B47]" />
                    Chẩn đoán Kỹ sư Kết cấu (Tại sao lại xảy ra?)
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      bridgeRes.challengePassed
                        ? "bg-[#426B57] text-[#FFF8E7]"
                        : "bg-[#F4E4C1] text-[#74513C] border border-[#C99A43]"
                    }`}
                  >
                    {bridgeRes.challengePassed
                      ? "✓ Vượt Thử thách: Tải ≥ 250kg, nhịp ≥ 3.5m!"
                      : "Thử thách: Đạt tải ≥ 250 kg qua nhịp ≥ 3.5 m (SF ≥ 1.8)"}
                  </span>
                </div>
                <p className="text-sm text-[#3B2D1F] leading-relaxed">{bridgeRes.explanationVi}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div>
                <div className="text-xs font-semibold text-[#74513C] mb-1.5">Vật liệu chế tạo cầu</div>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(BRIDGE_MATERIALS) as BridgeMaterialKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMaterial(key)}
                      className={`px-2.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                        material === key
                          ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]"
                          : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45"
                      }`}
                    >
                      {BRIDGE_MATERIALS[key].nameVi.split(" (")[0]}
                    </button>
                  ))}
                </div>
              </div>

              <ParameterSlider label="Chiều dài nhịp cầu" symbol="L" value={spanM} min={1.5} max={6.0} step={0.5} unit="m" onChange={setSpanM} />
              <ParameterSlider label="Độ dày dầm cầu" symbol="h" value={thicknessCm} min={2} max={12} step={0.5} unit="cm" onChange={setThicknessCm} />
              <ParameterSlider label="Số nhịp giàn tam giác" symbol="n" value={trussTriangles} min={0} max={8} step={1} unit="ô" onChange={setTrussTriangles} />
              <ParameterSlider label="Tải trọng xe kiểm thử" symbol="m" value={truckMassKg} min={40} max={500} step={10} unit="kg" onChange={setTruckMassKg} />

              <div className="rounded-2xl bg-[#243447] text-[#FFF8E7] p-4 space-y-2">
                <MathFormula latex="\sigma = \frac{M}{W_z}, \quad \delta \propto \frac{P \cdot L^3}{E \cdot I}" displayMode />
                <div className="grid grid-cols-2 gap-2 font-mono text-xs pt-1">
                  <div>Ứng suất uốn: <strong className="text-[#F6CD91]">{bridgeRes.stressMpa} / {bridgeRes.yieldLimitMpa} MPa</strong></div>
                  <div>Hệ số an toàn SF: <strong className={bridgeRes.safetyFactor >= 1.8 ? "text-[#B8D8B2]" : "text-[#F3B8B8]"}>{bridgeRes.safetyFactor}</strong></div>
                  <div>Mô-men uốn M: <strong>{bridgeRes.bendingMomentNm} N·m</strong></div>
                  <div>Độ võng tâm: <strong>{bridgeRes.deflectionMm} mm</strong></div>
                </div>
              </div>
            </div>
          </div>
        </ParchmentPanel>
      )}

      {/* =====================================================================
       * KIT 2: TÊN LỬA NƯỚC ÁP SUẤT
       * ===================================================================== */}
      {activeKit === "rocket" && (
        <ParchmentPanel
          title="Kit 2: Bệ Phóng Tên Lửa Nước & Khí Động Học"
          subtitle="Tìm tỷ lệ vàng giữa thể tích nước làm chất đẩy và thể tích khí nén trong chai PET."
          action={
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setWaterPct(78);
                  setPressurePsi(45);
                  setNoseShape("blunt");
                  setAngleDeg(60);
                  setRocketProgress(1);
                }}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Thử lỗi: Đổ quá nhiều nước
              </AcademyButton>
              <AcademyButton
                variant="gold"
                onClick={() => {
                  setWaterPct(36);
                  setPressurePsi(80);
                  setNoseShape("cone");
                  setAngleDeg(75);
                  setRocketProgress(0);
                  setRocketFlying(true);
                }}
              >
                <Rocket className="w-3.5 h-3.5" /> Phóng tối ưu!
              </AcademyButton>
              <AcademyButton variant="primary" onClick={saveReport}>
                <BookmarkPlus className="w-3.5 h-3.5" /> Lưu Báo cáo
              </AcademyButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-2xl border-2 border-[#C99A43]/70 bg-gradient-to-b from-[#1E3349] via-[#2B4B6B] to-[#3B6253] p-3 overflow-hidden">
                <svg viewBox="0 0 600 260" className="w-full h-auto block" role="img" aria-label="Mô phỏng phóng tên lửa nước STEM">
                  {/* Left Cutaway Bottle Inspector */}
                  <rect x="14" y="14" width="66" height="196" rx="12" fill="#182534" stroke="#C99A43" strokeWidth="1.5" />
                  <text x="47" y="30" textAnchor="middle" fill="#F6CD91" fontSize="9" fontFamily="monospace">MẶT CẮT</text>
                  {/* Nose cone indicator */}
                  {noseShape === "cone" ? (
                    <polygon points="47,42 31,66 63,66" fill="#C99A43" stroke="#FFF8E7" strokeWidth="1" />
                  ) : (
                    <rect x="31" y="54" width="32" height="12" rx="2" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="1" />
                  )}
                  {/* PET Bottle Body showing Air + Water Split */}
                  <rect x="31" y="66" width="32" height="106" rx="5" fill="#A9D9EE" fillOpacity="0.22" stroke="#FFF8E7" strokeWidth="1.5" />
                  <rect
                    x="32"
                    y={66 + 105 * (1 - waterPct / 100)}
                    width="30"
                    height={105 * (waterPct / 100)}
                    rx="3"
                    fill="#61B7DC"
                  />
                  <text x="47" y="190" textAnchor="middle" fill="#A9D9EE" fontSize="9" fontFamily="monospace">Nước {waterPct}%</text>
                  <text x="47" y="202" textAnchor="middle" fill="#F6CD91" fontSize="9" fontFamily="monospace">Khí {100 - waterPct}%</text>

                  {/* Ground + Scale Grid */}
                  <rect x="86" y="228" width="500" height="22" rx="4" fill="#426B57" />
                  <line x1="90" y1="60" x2="570" y2="60" stroke="#FFF8E7" strokeOpacity="0.15" strokeDasharray="4 4" />
                  <text x="565" y="56" textAnchor="end" fill="#F4E4C1" fontSize="10" fontFamily="monospace">
                    Đỉnh Hmax = {rocketRes.apogeeM} m
                  </text>

                  {/* Launch Trajectory */}
                  <polyline
                    points={rocketRes.trajectory.map((pt) => `${toRocketSvgX(pt.x)},${toRocketSvgY(pt.y)}`).join(" ")}
                    fill="none"
                    stroke="#F6CD91"
                    strokeWidth="2.8"
                    strokeDasharray="6 4"
                  />

                  {/* Moving Rocket Sprite */}
                  <g transform={`translate(${toRocketSvgX(curPt.x)}, ${toRocketSvgY(curPt.y)}) rotate(${90 - angleDeg * (1 - rocketProgress * 0.7)})`}>
                    <rect x="-5" y="-14" width="10" height="22" rx="3" fill="#FFF8E7" stroke="#243447" strokeWidth="1.5" />
                    <polygon points="0,-24 -5,-14 5,-14" fill={noseShape === "cone" ? "#C99A43" : "#8C3B47"} />
                    {rocketFlying && <polygon points="-4,9 4,9 0,20" fill="#61B7DC" opacity="0.85" />}
                  </g>

                  <text x="330" y="244" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontFamily="monospace">
                    Tầm bay R = {rocketRes.rangeM} m · Thời gian bay = {rocketRes.flightTimeS} s · Vận tốc phụt Δv ≈ {rocketRes.effectiveDeltaV} m/s
                  </text>
                </svg>
              </div>

              <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#243447]">Phân tích Định luật III Newton &amp; Lực cản:</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      rocketRes.challengePassed ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#F4E4C1] text-[#74513C] border border-[#C99A43]"
                    }`}
                  >
                    {rocketRes.challengePassed ? "✓ Vượt Thử thách: Hmax ≥ 32 m!" : "Thử thách: Đạt đỉnh Hmax ≥ 32 m với chóp nhọn"}
                  </span>
                </div>
                <p className="text-sm text-[#3B2D1F] leading-relaxed">{rocketRes.verdictVi}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNoseShape("cone")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border cursor-pointer ${
                    noseShape === "cone" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45"
                  }`}
                >
                  Chóp nón nhọn (Cd = 0.28)
                </button>
                <button
                  type="button"
                  onClick={() => setNoseShape("blunt")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border cursor-pointer ${
                    noseShape === "blunt" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45"
                  }`}
                >
                  Đầu phẳng không chóp (Cd = 0.72)
                </button>
              </div>

              <ParameterSlider label="Lượng nước nạp chai" symbol="V_n" value={waterPct} min={5} max={85} step={1} unit="%" onChange={setWaterPct} />
              <ParameterSlider label="Áp suất bơm khí nén" symbol="P" value={pressurePsi} min={20} max={90} step={5} unit="PSI" onChange={setPressurePsi} />
              <ParameterSlider label="Góc phóng bệ phóng" symbol="α" value={angleDeg} min={30} max={90} step={1} unit="°" onChange={setAngleDeg} />

              <div className="flex gap-2">
                <AcademyButton
                  variant="primary"
                  className="flex-1"
                  onClick={() => {
                    setRocketProgress(0);
                    setRocketFlying(true);
                  }}
                >
                  <Rocket className="w-4 h-4" /> Bấm Phóng Thí nghiệm
                </AcademyButton>
                <AcademyButton
                  variant="secondary"
                  onClick={() => {
                    setWaterPct(36);
                    setPressurePsi(65);
                    setNoseShape("cone");
                    setAngleDeg(72);
                    setRocketProgress(1);
                    setRocketFlying(false);
                  }}
                >
                  <RotateCcw className="w-4 h-4" />
                </AcademyButton>
              </div>

              <div className="rounded-xl bg-[#F4E4C1]/60 border border-[#C99A43]/60 p-3 text-xs text-[#3B2D1F]">
                <strong>Bí quyết STEM thực tế:</strong> Không phải càng nhiều nước càng bay cao! Mức tối ưu thường nằm ở khoảng <strong>30%–40%</strong> nước để 60%–70% khí nén đủ giãn nở đẩy hết toàn bộ khối nước qua vòi phun.
              </div>
            </div>
          </div>
        </ParchmentPanel>
      )}

      {/* =====================================================================
       * KIT 3: CỘT LỌC NƯỚC 5 TẦNG & CÂN BẰNG pH
       * ===================================================================== */}
      {activeKit === "filtration" && (
        <ParchmentPanel
          title="Kit 3: Tháp Lọc Nước Đa Tầng & Kiểm Định Độ Đục / pH"
          subtitle="Sắp xếp đúng thứ tự vật liệu từ thô đến mịn (Sỏi → Cát to → Cát mịn → Than hoạt tính → Bông y tế)."
          action={
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="secondary"
                onClick={() => setLayers(["cotton", "fine-sand", "gravel", "coarse-sand"])}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Thử lỗi: Xếp ngược tầng
              </AcademyButton>
              <AcademyButton
                variant="gold"
                onClick={() => setLayers(DEFAULT_FILTER_ORDER)}
              >
                <Sparkles className="w-3.5 h-3.5" /> Sắp xếp Chuẩn STEM
              </AcademyButton>
              <AcademyButton variant="primary" onClick={saveReport}>
                <BookmarkPlus className="w-3.5 h-3.5" /> Lưu Báo cáo
              </AcademyButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-2xl border-2 border-[#C99A43]/70 bg-[#243447] p-3">
                <svg viewBox="0 0 380 285" className="w-full h-auto block" role="img" aria-label="Sơ đồ mặt cắt cột lọc nước STEM 5 tầng">
                  {/* Dirty Input Pour at Top */}
                  <rect x="125" y="10" width="130" height="24" rx="6" fill="#9E7E52" stroke="#FFF8E7" strokeWidth="1.5" />
                  <text x="190" y="26" textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                    Nước thô: {inputTurbidityNtu} NTU · pH {inputPh.toFixed(1)}
                  </text>

                  {/* Outer Filter Bottle Cylinder */}
                  <rect x="100" y="42" width="180" height="172" rx="14" fill="#1C2938" stroke="#A9D9EE" strokeWidth="2.5" />

                  {/* Stacked Dynamic Filter Layers */}
                  {layers.map((id, idx) => {
                    const layer = FILTER_LAYERS[id];
                    const h = 156 / Math.max(1, layers.length);
                    const y = 50 + idx * h;
                    return (
                      <g key={`${id}-${idx}`}>
                        <rect x="108" y={y} width="164" height={h - 2} rx="4" fill={layer.color} stroke="#FFF8E7" strokeOpacity="0.35" strokeWidth="1" />
                        <text x="190" y={y + h / 2 + 4} textAnchor="middle" fill={id === "activated-charcoal" ? "#FFF8E7" : "#1F2E40"} fontSize="10.5" fontWeight="bold">
                          {idx + 1}. {layer.nameVi}
                        </text>
                      </g>
                    );
                  })}

                  {/* Outlet Drops & Collector Beaker */}
                  <circle cx="190" cy="222" r="4" fill={cleanWaterColor} />
                  <circle cx="190" cy="233" r="3" fill={cleanWaterColor} />
                  <rect x="115" y="236" width="150" height="40" rx="8" fill={cleanWaterColor} stroke="#FFF8E7" strokeWidth="2" />
                  <text x="190" y="253" textAnchor="middle" fill="#1F2E40" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    Đầu ra: {filtrationRes.outputTurbidityNtu} NTU · Trong {filtrationRes.clarityPct}%
                  </text>
                  <text x="190" y="269" textAnchor="middle" fill="#1F2E40" fontSize="10" fontFamily="monospace">
                    pH sau lọc = {filtrationRes.outputPh} · Lưu lượng {filtrationRes.flowRateLpm} L/ph
                  </text>

                  {/* Litmus paper strip on right */}
                  <rect x="305" y="185" width="24" height="82" rx="5" fill="#FFF8E7" stroke="#C99A43" strokeWidth="1.5" />
                  <rect x="308" y="232" width="18" height="32" rx="3" fill={phStripColor} />
                  <text x="317" y="205" textAnchor="middle" fill="#243447" fontSize="8.5" fontWeight="bold">QUỲ</text>
                  <text x="317" y="217" textAnchor="middle" fill="#243447" fontSize="8.5" fontWeight="bold">TÍM</text>
                </svg>
              </div>
              <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/55 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#243447]">{filtrationRes.potableGradeVi}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      filtrationRes.challengePassed ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#F4E4C1] text-[#74513C]"
                    }`}
                  >
                    {filtrationRes.challengePassed ? "✓ Đạt chuẩn STEM!" : "Chưa tối ưu"}
                  </span>
                </div>
                <p className="text-sm text-[#3B2D1F]">{filtrationRes.diagnosisVi}</p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="text-sm font-serif font-bold text-[#243447]">
                Kéo lên / xuống để sắp xếp thứ tự tầng lọc (từ trên xuống dưới):
              </div>
              <div className="space-y-2">
                {layers.map((id, idx) => (
                  <div key={`${id}-${idx}`} className="flex items-center justify-between gap-2 rounded-xl bg-[#FFFDF7] border border-[#C99A43]/55 px-3 py-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full border border-[#243447]/30 shrink-0" style={{ backgroundColor: FILTER_LAYERS[id].color }} />
                      <div>
                        <div className="text-sm font-semibold text-[#243447]">Tầng {idx + 1}: {FILTER_LAYERS[id].nameVi}</div>
                        <div className="text-xs text-[#74513C]">{FILTER_LAYERS[id].roleVi}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        aria-label={`Đưa ${FILTER_LAYERS[id].nameVi} lên`}
                        onClick={() => moveLayer(idx, -1)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg border border-[#C99A43]/50 bg-[#F4E4C1]/60 disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5 text-[#243447]" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Đưa ${FILTER_LAYERS[id].nameVi} xuống`}
                        onClick={() => moveLayer(idx, 1)}
                        disabled={idx === layers.length - 1}
                        className="p-1.5 rounded-lg border border-[#C99A43]/50 bg-[#F4E4C1]/60 disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5 text-[#243447]" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {(Object.keys(FILTER_LAYERS) as FilterLayerId[]).map((id) => {
                  const included = layers.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleLayerPresence(id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                        included ? "bg-[#426B57] text-[#FFF8E7] border-[#2E5240]" : "bg-[#FFFDF7] text-[#74513C] border-[#C99A43]/45"
                      }`}
                    >
                      {included ? "✓ " : "+ "}
                      {FILTER_LAYERS[id].nameVi}
                    </button>
                  );
                })}
              </div>

              <ParameterSlider label="Độ đục nước ban đầu" symbol="NTU" value={inputTurbidityNtu} min={30} max={200} step={10} unit="NTU" onChange={setInputTurbidityNtu} />
              <ParameterSlider label="Độ pH nước thô" symbol="pH" value={inputPh} min={4.0} max={9.5} step={0.1} unit="" onChange={setInputPh} />
            </div>
          </div>
        </ParchmentPanel>
      )}

      {/* =====================================================================
       * KIT 4: TUABIN GIÓ PHÁT ĐIỆN
       * ===================================================================== */}
      {activeKit === "wind" && (
        <ParchmentPanel
          title="Kit 4: Tuabin Gió Khí Động & Hệ Thống Đèn LED Mô Hình"
          subtitle="Tối ưu số cánh, góc nghiêng đón gió (Pitch) và tỷ số truyền hộp số để thắp sáng cả khu phố STEM."
          action={
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setBladeCount(6);
                  setBladePitchDeg(42);
                  setWindSpeedMs(9);
                  setGearRatio(11);
                }}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Thử lỗi: Cánh thất tốc
              </AcademyButton>
              <AcademyButton
                variant="gold"
                onClick={() => {
                  setBladeCount(3);
                  setBladePitchDeg(16);
                  setWindSpeedMs(12);
                  setGearRatio(6);
                }}
              >
                <Sparkles className="w-3.5 h-3.5" /> Cấu hình Hiệu suất cao
              </AcademyButton>
              <AcademyButton variant="primary" onClick={saveReport}>
                <BookmarkPlus className="w-3.5 h-3.5" /> Lưu Báo cáo
              </AcademyButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-2xl border-2 border-[#C99A43]/70 bg-gradient-to-b from-[#1B2A3A] to-[#263C52] p-3">
                <svg viewBox="0 0 600 255" className="w-full h-auto block" role="img" aria-label="Mô hình Tuabin gió STEM thắp sáng đèn LED">
                  {/* Wind flow lines */}
                  {[45, 95, 145].map((wy, i) => (
                    <line
                      key={i}
                      x1="18"
                      y1={wy}
                      x2={45 + windSpeedMs * 7}
                      y2={wy}
                      stroke="#A9D9EE"
                      strokeWidth="2"
                      strokeOpacity="0.6"
                      strokeDasharray="10 6"
                    />
                  ))}
                  <text x="18" y="28" fill="#A9D9EE" fontSize="11" fontFamily="monospace">
                    Gió v = {windSpeedMs} m/s · P_gió = {windRes.sweptPowerW} W
                  </text>

                  {/* Tower & Nacelle */}
                  <polygon points="158,215 178,215 172,102 164,102" fill="#D5D0C5" stroke="#243447" strokeWidth="1.5" />
                  <rect x="148" y="92" width="44" height="18" rx="6" fill="#C99A43" stroke="#FFF8E7" strokeWidth="1.5" />

                  {/* Rotating Rotor Blades */}
                  <g transform={`translate(168, 101) rotate(${rotorAngle})`}>
                    {Array.from({ length: bladeCount }).map((_, idx) => {
                      const deg = (360 / bladeCount) * idx;
                      const bladeWidth = Math.max(6, 13 - Math.abs(bladePitchDeg - 16) * 0.14);
                      return (
                        <g key={idx} transform={`rotate(${deg})`}>
                          <path
                            d={`M -3,0 L -${bladeWidth / 2},-72 L ${bladeWidth / 2},-72 L 3,0 Z`}
                            fill="#FFF8E7"
                            stroke="#C99A43"
                            strokeWidth="1.5"
                          />
                        </g>
                      );
                    })}
                    <circle cx="0" cy="0" r="8" fill="#243447" stroke="#FFF8E7" strokeWidth="2" />
                  </g>

                  {/* Gearbox + Wire to LED STEM Neighborhood */}
                  <polyline points="192,101 290,101 290,155 340,155" fill="none" stroke="#F6CD91" strokeWidth="3.5" />
                  <rect x="240" y="84" width="66" height="34" rx="6" fill="#74513C" stroke="#F6CD91" strokeWidth="1.5" />
                  <text x="273" y="100" textAnchor="middle" fill="#FFF8E7" fontSize="9.5" fontFamily="monospace">Hộp số</text>
                  <text x="273" y="112" textAnchor="middle" fill="#F6CD91" fontSize="9.5" fontFamily="monospace">1:{gearRatio} · {windRes.generatorVoltageV}V</text>

                  {/* 12 LED Bulbs on Miniature STEM Board */}
                  <rect x="340" y="55" width="242" height="150" rx="14" fill="#F4E4C1" stroke="#C99A43" strokeWidth="2.5" />
                  <text x="461" y="77" textAnchor="middle" fill="#243447" fontSize="11.5" fontWeight="bold" fontFamily="serif">
                    BẢNG ĐÈN KHU PHỐ STEM ({windRes.bulbsLitCount}/12 LED SÁNG)
                  </text>
                  {Array.from({ length: 12 }).map((_, i) => {
                    const col = i % 4;
                    const row = Math.floor(i / 4);
                    const lx = 376 + col * 56;
                    const ly = 104 + row * 40;
                    const lit = i < windRes.bulbsLitCount;
                    return (
                      <g key={i} transform={`translate(${lx}, ${ly})`}>
                        {lit && <circle cx="0" cy="0" r="15" fill="#F6CD91" opacity="0.45" />}
                        <circle
                          cx="0"
                          cy="0"
                          r="9"
                          fill={lit ? "#FFE27A" : "#8A8275"}
                          stroke="#243447"
                          strokeWidth="1.5"
                        />
                        <text x="0" y="20" textAnchor="middle" fontSize="8.5" fill="#243447" fontFamily="monospace">
                          #{i + 1}
                        </text>
                      </g>
                    );
                  })}

                  <text x="168" y="238" textAnchor="middle" fill="#F6CD91" fontSize="11" fontFamily="monospace">
                    {windRes.rotorRpm} vòng/phút · P_điện = {windRes.electricalPowerW} W
                  </text>
                </svg>
              </div>

              <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#243447]">Giải thích Khí động &amp; Giới hạn Betz:</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      windRes.challengePassed ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#F4E4C1] text-[#74513C]"
                    }`}
                  >
                    {windRes.challengePassed ? "✓ Vượt Thử thách: ≥ 10 LED & Cp ≥ 34%!" : "Thử thách: Sáng ≥ 10 LED (Cp ≥ 34%)"}
                  </span>
                </div>
                <p className="text-sm text-[#3B2D1F] leading-relaxed">{windRes.statusVi}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <ParameterSlider label="Số lượng cánh tuabin" symbol="N" value={bladeCount} min={2} max={6} step={1} unit="cánh" onChange={setBladeCount} />
              <ParameterSlider label="Góc nghiêng đón gió (Pitch)" symbol="β" value={bladePitchDeg} min={5} max={45} step={1} unit="°" onChange={setBladePitchDeg} />
              <ParameterSlider label="Tốc độ gió thổi" symbol="v" value={windSpeedMs} min={2} max={15} step={0.5} unit="m/s" onChange={setWindSpeedMs} />
              <ParameterSlider label="Tỷ số truyền hộp số" symbol="i" value={gearRatio} min={1} max={12} step={1} unit="lần" onChange={setGearRatio} />

              <div className="rounded-2xl bg-[#243447] text-[#FFF8E7] p-4 space-y-2">
                <MathFormula latex="P = \frac{1}{2} \rho A v^3 \cdot C_p \cdot \eta" displayMode />
                <div className="grid grid-cols-2 gap-2 font-mono text-xs pt-1">
                  <div>Hiệu suất Cp: <strong className="text-[#B8D8B2]">{windRes.cpEfficiencyPct}%</strong> (Max Betz 59.3%)</div>
                  <div>Công suất điện: <strong className="text-[#F6CD91]">{windRes.electricalPowerW} W</strong></div>
                  <div>Điện áp phát: <strong>{windRes.generatorVoltageV} V</strong></div>
                  <div>Đèn sáng: <strong>{windRes.bulbsLitCount}/12 LED</strong></div>
                </div>
              </div>
            </div>
          </div>
        </ParchmentPanel>
      )}

      <CharacterDialogue
        character="aurelius"
        state="Explaining"
        message="Mỗi sản phẩm kỹ thuật đều là giao điểm của nhiều định luật vật lý và hóa học! Nếu một thông số làm mô hình sập hoặc mất hiệu suất, hãy dùng nút 'Thử lỗi' để so sánh trực diện và tự tay khắc phục nhé!"
      />
    </div>
  );
}

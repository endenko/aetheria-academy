"use client";
import React, { useEffect, useMemo, useState } from "react";
import {
  ARCHIMEDES_FLUIDS,
  ARCHIMEDES_MATERIALS,
  BRIDGE_MATERIALS,
  FILTER_LAYERS,
  evaluateBuoyancyCrane,
  evaluateElasticRacer,
  evaluateLeverWorkbench,
  evaluateOpticalInstrument,
  evaluateSmartGreenhouse,
  evaluateSolarWindTurbine,
  evaluateStemBridge,
  evaluateStemFiltration,
  evaluateThermistorAlarm,
  evaluateWaterRocket,
  type ArchimedesFluidType,
  type ArchimedesObjectMaterial,
  type BridgeMaterialKey,
  type FilterLayerId,
  type NoseConeShape,
  type OpticalMode,
  type SpectrumMode,
} from "@aetheria/physics-engine";
import { AcademyButton, CharacterDialogue, MathFormula, ParameterSlider, ParchmentPanel } from "@aetheria/ui";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  BellRing,
  BookmarkPlus,
  Car,
  CheckCircle2,
  Droplets,
  Eye,
  Fan,
  Hammer,
  Rocket,
  RotateCcw,
  Scale,
  Sparkles,
  Sprout,
  Waves,
  Wrench,
} from "lucide-react";

type KitId =
  | "bridge"
  | "rocket"
  | "filtration"
  | "wind"
  | "racer"
  | "greenhouse"
  | "optics"
  | "alarm"
  | "archimedes"
  | "lever";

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
  { id: "racer", title: "5. Xe Dây Cót & Đường Dốc", subtitle: "Thế năng đàn hồi & Ma sát bám", icon: Car },
  { id: "greenhouse", title: "6. Nhà Kính Quang Hợp", subtitle: "Phổ ánh sáng, CO₂ & Nhiệt độ", icon: Sprout },
  { id: "optics", title: "7. Kính Thiên Văn & Tiềm Vọng", subtitle: "Quang hình học & Phản xạ 45°", icon: Eye },
  { id: "alarm", title: "8. Mạch Báo Cháy Nhiệt NTC", subtitle: "Cầu phân áp & Cuộn Rơ-le tự động", icon: BellRing },
  { id: "archimedes", title: "9. Bể Nhúng Lực Đẩy & Lực Kế", subtitle: "Thể tích nước tràn & P vs F_A", icon: Waves },
  { id: "lever", title: "10. Bàn Cân Đòn Bẩy Đa Quả", subtitle: "Cánh tay đòn & Cân bằng Mô-men", icon: Scale },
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

  // Kit 5 — Elastic Racer state
  const [springK, setSpringK] = useState(120);
  const [stretchCm, setStretchCm] = useState(44);
  const [racerMassKg, setRacerMassKg] = useState(1.0);
  const [rampDeg, setRampDeg] = useState(12);
  const [racerMu, setRacerMu] = useState(0.28);

  // Kit 6 — Smart Greenhouse state
  const [lightPct, setLightPct] = useState(85);
  const [spectrumMode, setSpectrumMode] = useState<SpectrumMode>("purple-grow");
  const [co2Ppm, setCo2Ppm] = useState(900);
  const [greenhouseTempC, setGreenhouseTempC] = useState(27);

  // Kit 7 — Optical Bench (Telescope & Periscope) state
  const [opticalMode, setOpticalMode] = useState<OpticalMode>("telescope");
  const [fObjCm, setFObjCm] = useState(90);
  const [fEyeCm, setFEyeCm] = useState(5);
  const [mirrorDeg, setMirrorDeg] = useState(45);

  // Kit 8 — NTC Thermistor Fire Alarm state
  const [alarmTempC, setAlarmTempC] = useState(76);
  const [supplyV, setSupplyV] = useState(9);
  const [rRefKOhm, setRRefKOhm] = useState(3.6);
  const [betaK, setBetaK] = useState(3450);

  // Kit 9 — Archimedes Buoyancy Crane state
  const [archMaterial, setArchMaterial] = useState<ArchimedesObjectMaterial>("aluminum");
  const [archFluid, setArchFluid] = useState<ArchimedesFluidType>("water");
  const [archVolumeDm3, setArchVolumeDm3] = useState(2.5);
  const [archImmersionPct, setArchImmersionPct] = useState(100);

  // Kit 10 — Lever Workbench state
  const [leftMassG, setLeftMassG] = useState(500);
  const [leftArmCm, setLeftArmCm] = useState(45);
  const [rightMassG, setRightMassG] = useState(1500);
  const [rightArmCm, setRightArmCm] = useState(15);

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

  const racerRes = useMemo(
    () => evaluateElasticRacer({ springK, stretchCm, massKg: racerMassKg, rampDeg, frictionCoeff: racerMu }),
    [springK, stretchCm, racerMassKg, rampDeg, racerMu]
  );

  const greenhouseRes = useMemo(
    () => evaluateSmartGreenhouse({ lightPct, spectrumMode, co2Ppm, tempC: greenhouseTempC }),
    [lightPct, spectrumMode, co2Ppm, greenhouseTempC]
  );

  const opticalRes = useMemo(
    () => evaluateOpticalInstrument({ mode: opticalMode, fObjCm, fEyeCm, mirrorDeg }),
    [opticalMode, fObjCm, fEyeCm, mirrorDeg]
  );

  const alarmRes = useMemo(
    () => evaluateThermistorAlarm({ tempC: alarmTempC, supplyV, rRefKOhm, betaK }),
    [alarmTempC, supplyV, rRefKOhm, betaK]
  );

  const archRes = useMemo(
    () => evaluateBuoyancyCrane({ material: archMaterial, fluid: archFluid, volumeDm3: archVolumeDm3, immersionPct: archImmersionPct }),
    [archMaterial, archFluid, archVolumeDm3, archImmersionPct]
  );

  const leverRes = useMemo(
    () => evaluateLeverWorkbench({ leftMassG, leftArmCm, rightMassG, rightArmCm }),
    [leftMassG, leftArmCm, rightMassG, rightArmCm]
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
      racer: {
        title: "Báo cáo STEM Xe Thế Năng Dây Cót",
        content: `Độ cứng k=${springK}N/m, Giãn ${stretchCm}cm, Xe=${racerMassKg}kg, Dốc ${rampDeg}°, μ=${racerMu} -> Năng lượng ${racerRes.storedElasticEnergyJ}J, Quãng đường ${racerRes.travelDistanceM}m. ${racerRes.diagnosisVi}`,
      },
      greenhouse: {
        title: "Báo cáo STEM Nhà Kính Quang Hợp",
        content: `Đèn ${lightPct}% (${spectrumMode}), CO₂=${co2Ppm}ppm, T=${greenhouseTempC}°C -> Tốc độ quang hợp ${greenhouseRes.photosynthesisRate} mg CO₂/dm²·h (Hiệu suất ${greenhouseRes.efficiencyPct}%). ${greenhouseRes.diagnosisVi}`,
      },
      optics: {
        title: `Báo cáo STEM ${opticalMode === "telescope" ? "Kính Thiên Văn" : "Kính Tiềm Vọng"}`,
        content: `f₁=${fObjCm}cm, f₂=${fEyeCm}cm, Góc gương ${mirrorDeg}° -> Độ bội giác G=${opticalRes.magnification}×, Độ thẳng tia ${opticalRes.alignmentPct}%. ${opticalRes.diagnosisVi}`,
      },
      alarm: {
        title: "Báo cáo STEM Mạch Báo Cháy Nhiệt NTC",
        content: `T=${alarmTempC}°C, R_ntc=${alarmRes.rNtcKOhm}kΩ, R_ref=${rRefKOhm}kΩ -> V_out=${alarmRes.vOutV}/${supplyV}V, Ngưỡng kích hoạt ${alarmRes.tripTempC}°C. ${alarmRes.diagnosisVi}`,
      },
      archimedes: {
        title: `Báo cáo STEM Bể Nhúng Archimedes (${ARCHIMEDES_MATERIALS[archMaterial].nameVi})`,
        content: `Chất lỏng: ${ARCHIMEDES_FLUIDS[archFluid].nameVi}, V=${archVolumeDm3}dm³, Nhúng=${archImmersionPct}% -> P=${archRes.weightN}N, F_A=${archRes.buoyantForceN}N, Lực kế=${archRes.dynamometerReadingN}N, Nước tràn=${archRes.displacedMl}mL. ${archRes.explanationVi}`,
      },
      lever: {
        title: "Báo cáo STEM Cân Đòn Bẩy & Mô-men Lực",
        content: `Trái: ${leftMassG}g tại ${leftArmCm}cm (M=${leverRes.leftTorqueNm}N·m) | Phải: ${rightMassG}g tại ${rightArmCm}cm (M=${leverRes.rightTorqueNm}N·m). ${leverRes.diagnosisVi}`,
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
          subject: activeKit === "filtration" ? "chemistry" : activeKit === "greenhouse" ? "biology" : "physics",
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
      {/* KIT SELECTOR TABS (5x2 grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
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

      {/* =====================================================================
       * KIT 5: XE DÂY CÓT ĐÀN HỒI & ĐƯỜNG DỐC
       * ===================================================================== */}
      {activeKit === "racer" && (
        <ParchmentPanel
          title="Kit 5: Xe Thế Năng Dây Cót & Bài Toán Bám Đường"
          subtitle="Khám phá sự chuyển hóa Thế năng đàn hồi → Động năng → Thế năng hấp dẫn và điều kiện tránh trượt bánh."
          action={
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setSpringK(160);
                  setStretchCm(60);
                  setRacerMassKg(0.4);
                  setRampDeg(15);
                  setRacerMu(0.04);
                }}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Thử lỗi: Bánh trượt trên dốc
              </AcademyButton>
              <AcademyButton
                variant="gold"
                onClick={() => {
                  setSpringK(140);
                  setStretchCm(50);
                  setRacerMassKg(1.2);
                  setRampDeg(12);
                  setRacerMu(0.30);
                }}
              >
                <Sparkles className="w-3.5 h-3.5" /> Cấu hình Leo dốc Khỏe
              </AcademyButton>
              <AcademyButton variant="primary" onClick={saveReport}>
                <BookmarkPlus className="w-3.5 h-3.5" /> Lưu Báo cáo
              </AcademyButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-2xl border-2 border-[#C99A43]/70 bg-gradient-to-b from-[#FAF2E0] to-[#FFFDF7] p-3">
                <svg viewBox="0 0 600 250" className="w-full h-auto block" role="img" aria-label="Mô hình xe thế năng dây cót leo dốc">
                  {/* Ground & Angled Wooden Ramp */}
                  <rect x="0" y="218" width="600" height="32" fill="#74513C" />
                  <polygon
                    points={`60,218 560,218 560,${218 - Math.tan((rampDeg * Math.PI) / 180) * 500}`}
                    fill="#D8BC8E"
                    stroke="#243447"
                    strokeWidth="2"
                  />
                  {/* Distance markers up the ramp */}
                  {[0, 2, 4, 6, 8].map((m) => {
                    const frac = Math.min(1, m / 9);
                    const px = 70 + frac * 470;
                    const py = 218 - frac * Math.tan((rampDeg * Math.PI) / 180) * 470;
                    return (
                      <g key={m} transform={`translate(${px}, ${py})`}>
                        <line x1="0" y1="0" x2="0" y2="8" stroke="#243447" strokeWidth="1.5" />
                        <text x="0" y="20" textAnchor="middle" fontSize="9.5" fill="#243447" fontFamily="monospace">{m}m</text>
                      </g>
                    );
                  })}

                  {/* Rubber band anchor at ramp foot */}
                  <line
                    x1="46"
                    y1="200"
                    x2={70 + Math.min(1, racerRes.travelDistanceM / 9) * 430}
                    y2={206 - Math.min(1, racerRes.travelDistanceM / 9) * Math.tan((rampDeg * Math.PI) / 180) * 430}
                    stroke="#8C3B47"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />

                  {/* STEM Racer Car at final climb distance */}
                  <g
                    transform={`translate(${76 + Math.min(1, racerRes.travelDistanceM / 9) * 440}, ${
                      202 - Math.min(1, racerRes.travelDistanceM / 9) * Math.tan((rampDeg * Math.PI) / 180) * 440
                    }) rotate(${-rampDeg})`}
                  >
                    <rect x="-26" y="-14" width="56" height="16" rx="4" fill="#426B57" stroke="#243447" strokeWidth="2" />
                    <rect x="-12" y="-24" width="26" height="12" rx="3" fill="#C99A43" stroke="#243447" strokeWidth="1.5" />
                    <circle cx="-14" cy="4" r="7" fill={racerRes.wheelSlipped ? "#B91C1C" : "#243447"} stroke="#FFF8E7" strokeWidth="1.5" />
                    <circle cx="16" cy="4" r="7" fill={racerRes.wheelSlipped ? "#B91C1C" : "#243447"} stroke="#FFF8E7" strokeWidth="1.5" />
                    {racerRes.wheelSlipped && (
                      <text x="-20" y="-30" fill="#B91C1C" fontSize="10" fontWeight="bold">TRƯỢT BÁNH!</text>
                    )}
                  </g>

                  <text x="16" y="26" fontSize="12" fontWeight="bold" fill="#243447" fontFamily="monospace">
                    E_đàn hồi = {racerRes.storedElasticEnergyJ} J · Vận tốc đỉnh = {racerRes.peakSpeedMs} m/s · Leo xa S = {racerRes.travelDistanceM} m
                  </text>
                </svg>
              </div>

              <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#243447]">Phân tích Bảo toàn Năng lượng &amp; Lực bám:</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      racerRes.challengePassed ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#F4E4C1] text-[#74513C]"
                    }`}
                  >
                    {racerRes.challengePassed ? "✓ Vượt Thử thách: ≥ 0.8kg leo dốc ≥ 10° xa ≥ 4.5m!" : "Thử thách: Xe ≥ 0.8kg, dốc ≥ 10° leo ≥ 4.5m"}
                  </span>
                </div>
                <p className="text-sm text-[#3B2D1F]">{racerRes.diagnosisVi}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <ParameterSlider label="Độ cứng dây cót" symbol="k" value={springK} min={20} max={180} step={5} unit="N/m" onChange={setSpringK} />
              <ParameterSlider label="Độ kéo giãn dây" symbol="x" value={stretchCm} min={5} max={60} step={1} unit="cm" onChange={setStretchCm} />
              <ParameterSlider label="Khối lượng xe + tải" symbol="m" value={racerMassKg} min={0.3} max={2.5} step={0.1} unit="kg" onChange={setRacerMassKg} />
              <ParameterSlider label="Góc nghiêng mặt dốc" symbol="θ" value={rampDeg} min={0} max={25} step={1} unit="°" onChange={setRampDeg} />
              <ParameterSlider label="Độ nhám bám bánh" symbol="μ" value={racerMu} min={0.02} max={0.45} step={0.02} unit="" onChange={setRacerMu} />

              <div className="rounded-2xl bg-[#243447] text-[#FFF8E7] p-4 space-y-2">
                <MathFormula latex="E_{\text{el}} = \frac{1}{2}k x^2 = m g S \sin\theta + Q_{\text{ms}}" displayMode />
                <div className="text-xs font-mono space-y-1">
                  <div className="flex justify-between"><span>Thế năng cao ({racerRes.potentialSharePct}%) vs Ma sát ({racerRes.frictionHeatPct}%)</span></div>
                  <div className="h-2.5 rounded-full bg-[#8C3B47] overflow-hidden">
                    <div className="h-full bg-[#B8D8B2]" style={{ width: `${racerRes.potentialSharePct}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ParchmentPanel>
      )}

      {/* =====================================================================
       * KIT 6: NHÀ KÍNH THÔNG MINH QUANG HỢP
       * ===================================================================== */}
      {activeKit === "greenhouse" && (
        <ParchmentPanel
          title="Kit 6: Nhà Kính Thông Minh — Phổ Ánh Sáng, CO₂ & Quang Hợp"
          subtitle="Điều khiển đèn LED nông nghiệp, nồng độ CO₂ và nhiệt độ để quan sát quá trình tạo O₂ trong lục lạp."
          action={
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setLightPct(90);
                  setSpectrumMode("green-only");
                  setCo2Ppm(800);
                  setGreenhouseTempC(26);
                }}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Thử lỗi: Chỉ chiếu ánh sáng Lục
              </AcademyButton>
              <AcademyButton
                variant="gold"
                onClick={() => {
                  setLightPct(95);
                  setSpectrumMode("purple-grow");
                  setCo2Ppm(1100);
                  setGreenhouseTempC(27);
                }}
              >
                <Sparkles className="w-3.5 h-3.5" /> Điều kiện Nhà kính Vàng
              </AcademyButton>
              <AcademyButton variant="primary" onClick={saveReport}>
                <BookmarkPlus className="w-3.5 h-3.5" /> Lưu Báo cáo
              </AcademyButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-2xl border-2 border-[#C99A43]/70 bg-[#1B2D26] p-3">
                <svg viewBox="0 0 600 250" className="w-full h-auto block" role="img" aria-label="Mô hình nhà kính quang hợp thông minh">
                  {/* Victorian Glass Greenhouse Frame */}
                  <polygon points="80,95 300,20 520,95 520,232 80,232" fill="#FFF8E7" fillOpacity="0.06" stroke="#C99A43" strokeWidth="2.5" />
                  {/* Grow Light Overhead Spectrum Beam */}
                  <polygon
                    points="160,65 440,65 505,215 95,215"
                    fill={spectrumMode === "purple-grow" ? "#D882E6" : spectrumMode === "green-only" ? "#4ADE80" : "#FFF8E7"}
                    fillOpacity={(lightPct / 100) * 0.25}
                  />
                  <rect x="160" y="54" width="280" height="12" rx="4" fill={spectrumMode === "purple-grow" ? "#B042FF" : spectrumMode === "green-only" ? "#22C55E" : "#FFFDF7"} />

                  {/* Thriving Plant Leaf Canopy */}
                  <ellipse cx="300" cy="198" rx="75" ry="18" fill="#4E3828" />
                  <path d="M 300 198 L 300 132" stroke="#426B57" strokeWidth="6" />
                  <ellipse cx="265" cy="158" rx="42" ry="18" transform="rotate(-22 265 158)" fill={greenhouseRes.heatStress ? "#A69B56" : "#5CA678"} stroke="#FFF8E7" strokeWidth="1.5" />
                  <ellipse cx="335" cy="158" rx="42" ry="18" transform="rotate(22 335 158)" fill={greenhouseRes.heatStress ? "#A69B56" : "#5CA678"} stroke="#FFF8E7" strokeWidth="1.5" />
                  <ellipse cx="300" cy="126" rx="28" ry="20" fill={greenhouseRes.heatStress ? "#B59C52" : "#74C69D"} stroke="#FFF8E7" strokeWidth="1.5" />

                  {/* Rising Oxygen Bubbles */}
                  {Array.from({ length: Math.min(12, Math.max(1, Math.round(greenhouseRes.o2BubblesPerMin / 6))) }).map((_, i) => (
                    <g key={i} transform={`translate(${242 + (i * 11) % 116}, ${145 - (i * 15) % 62})`}>
                      <circle cx="0" cy="0" r="6" fill="#A9D9EE" fillOpacity="0.85" stroke="#FFF8E7" strokeWidth="1" />
                      <text x="0" y="2.5" textAnchor="middle" fontSize="6.5" fill="#1B2D26" fontWeight="bold">O₂</text>
                    </g>
                  ))}

                  <text x="20" y="34" fill="#F6CD91" fontSize="11.5" fontFamily="monospace">
                    Quang hợp = {greenhouseRes.photosynthesisRate} mg CO₂/dm²·h
                  </text>
                  <text x="20" y="50" fill="#A9D9EE" fontSize="10.5" fontFamily="monospace">
                    Hiệu suất = {greenhouseRes.efficiencyPct}% · {greenhouseRes.o2BubblesPerMin} bọt O₂/phút
                  </text>
                </svg>
              </div>

              <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#243447]">Giải thích Sinh lý Thực vật:</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      greenhouseRes.challengePassed ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#F4E4C1] text-[#74513C]"
                    }`}
                  >
                    {greenhouseRes.challengePassed ? "✓ Vượt Thử thách: Hiệu suất ≥ 82%!" : "Thử thách: Đạt hiệu suất quang hợp ≥ 82%"}
                  </span>
                </div>
                <p className="text-sm text-[#3B2D1F]">{greenhouseRes.diagnosisVi}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div>
                <div className="text-xs font-semibold text-[#74513C] mb-1.5">Phổ đèn LED chiếu cây</div>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    ["purple-grow", "Tím (Đỏ+Xanh)"],
                    ["full-white", "Trắng toàn phổ"],
                    ["green-only", "Chỉ ánh sáng Lục"],
                  ] as Array<[SpectrumMode, string]>).map(([mode, lbl]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setSpectrumMode(mode)}
                      className={`px-2 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                        spectrumMode === mode ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <ParameterSlider label="Cường độ ánh sáng LED" symbol="I" value={lightPct} min={10} max={100} step={5} unit="%" onChange={setLightPct} />
              <ParameterSlider label="Nồng độ khí CO₂" symbol="CO₂" value={co2Ppm} min={200} max={1400} step={50} unit="ppm" onChange={setCo2Ppm} />
              <ParameterSlider label="Nhiệt độ nhà kính" symbol="T" value={greenhouseTempC} min={10} max={45} step={1} unit="°C" onChange={setGreenhouseTempC} />

              <div className="rounded-2xl bg-[#243447] text-[#FFF8E7] p-3.5 text-center">
                <MathFormula latex="6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{hv, chlorophyll}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2" />
              </div>
            </div>
          </div>
        </ParchmentPanel>
      )}

      {/* =====================================================================
       * KIT 7: KÍNH THIÊN VĂN & KÍNH TIỀM VỌNG
       * ===================================================================== */}
      {activeKit === "optics" && (
        <ParchmentPanel
          title="Kit 7: Bàn Quang Học — Kính Thiên Văn Khúc Xạ & Kính Tiềm Vọng"
          subtitle="Căn chỉnh tiêu cự vật kính – thị kính và góc phản xạ 45° để dẫn truyền tia sáng sắc nét tới mắt."
          action={
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setOpticalMode("periscope");
                  setMirrorDeg(38);
                }}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Thử lỗi: Lệch gương 38°
              </AcademyButton>
              <AcademyButton
                variant="gold"
                onClick={() => {
                  setOpticalMode("telescope");
                  setFObjCm(100);
                  setFEyeCm(5);
                  setMirrorDeg(45);
                }}
              >
                <Sparkles className="w-3.5 h-3.5" /> Tiêu chuẩn G = 20×
              </AcademyButton>
              <AcademyButton variant="primary" onClick={saveReport}>
                <BookmarkPlus className="w-3.5 h-3.5" /> Lưu Báo cáo
              </AcademyButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-2xl border-2 border-[#C99A43]/70 stem-blueprint-grid p-3">
                <svg viewBox="0 0 600 245" className="w-full h-auto block" role="img" aria-label="Sơ đồ truyền tia sáng trong bàn quang học">
                  {opticalMode === "telescope" ? (
                    <>
                      {/* Optical Axis */}
                      <line x1="20" y1="125" x2="565" y2="125" stroke="#A9D9EE" strokeOpacity="0.4" strokeDasharray="5 5" />
                      {/* Objective Lens (f1) & Eyepiece Lens (f2) */}
                      <ellipse cx="145" cy="125" rx="10" ry="74" fill="#A9D9EE" fillOpacity="0.45" stroke="#FFF8E7" strokeWidth="2" />
                      <text x="145" y="218" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace">Vật kính f₁={fObjCm}cm</text>
                      <ellipse cx="465" cy="125" rx="7" ry="38" fill="#A9D9EE" fillOpacity="0.55" stroke="#FFF8E7" strokeWidth="2" />
                      <text x="465" y="182" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontFamily="monospace">Thị kính f₂={fEyeCm}cm</text>
                      {/* Light rays crossing at shared focal point */}
                      {(() => {
                        const focalX = 145 + (fObjCm / (fObjCm + fEyeCm)) * 320;
                        return (
                          <g stroke="#FFE27A" strokeWidth="2.2" fill="none">
                            <polyline points={`20,82 145,82 ${focalX},125 465,146 565,146`} />
                            <polyline points={`20,168 145,168 ${focalX},125 465,104 565,104`} />
                            <circle cx={focalX} cy="125" r="4.5" fill="#F3B8B8" stroke="none" />
                            <line x1={focalX} y1="125" x2={Math.min(395, focalX - 24)} y2="96" stroke="#F3B8B8" strokeWidth="1" strokeDasharray="3 2" />
                            <text x={Math.min(395, focalX - 24)} y="90" textAnchor="middle" fill="#F3B8B8" fontSize="9.5" fontFamily="monospace">Tiêu điểm chung F</text>
                          </g>
                        );
                      })()}
                      <text x="20" y="26" fill="#FFF8E7" fontSize="12" fontWeight="bold" fontFamily="monospace">
                        Độ bội giác G = f₁ / f₂ = {opticalRes.magnification}× · Chiều dài ống L = {opticalRes.tubeLengthCm} cm
                      </text>
                    </>
                  ) : (
                    <>
                      {/* Periscope Z-tube */}
                      <path d="M 110 42 L 260 42 L 260 198 L 470 198 L 470 162 L 298 162 L 298 12 L 110 12 Z" fill="#FFF8E7" fillOpacity="0.1" stroke="#C99A43" strokeWidth="2" />
                      {/* Top 45-deg mirror (tilt depends on mirrorDeg) & Bottom mirror */}
                      <line x1="254" y1="20" x2="296" y2="56" stroke="#A9D9EE" strokeWidth="5" transform={`rotate(${mirrorDeg - 45} 275 38)`} />
                      <line x1="254" y1="164" x2="296" y2="200" stroke="#A9D9EE" strokeWidth="5" />
                      {/* Light ray shifting when mirror != 45° */}
                      <polyline
                        points={`40,38 275,38 ${275 + (mirrorDeg - 45) * 8},182 545,${182 + (mirrorDeg - 45) * 4}`}
                        fill="none"
                        stroke={opticalRes.alignmentPct >= 95 ? "#FFE27A" : "#F3B8B8"}
                        strokeWidth="2.8"
                      />
                      <text x="20" y="232" fill="#F6CD91" fontSize="11.5" fontFamily="monospace">
                        {opticalRes.imageQualityVi} · Độ thẳng tia = {opticalRes.alignmentPct}%
                      </text>
                    </>
                  )}
                </svg>
              </div>

              <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#243447]">Chẩn đoán Quang học:</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      opticalRes.challengePassed ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#F4E4C1] text-[#74513C]"
                    }`}
                  >
                    {opticalRes.challengePassed ? "✓ Vượt Thử thách Quang học!" : opticalMode === "telescope" ? "Thử thách: Đạt G ≥ 15×" : "Thử thách: Căn chuẩn góc 45°"}
                  </span>
                </div>
                <p className="text-sm text-[#3B2D1F]">{opticalRes.diagnosisVi}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setOpticalMode("telescope")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border cursor-pointer ${
                    opticalMode === "telescope" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45"
                  }`}
                >
                  Kính Thiên văn Kepler
                </button>
                <button
                  type="button"
                  onClick={() => setOpticalMode("periscope")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border cursor-pointer ${
                    opticalMode === "periscope" ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45"
                  }`}
                >
                  Kính Tiềm vọng 2 Gương
                </button>
              </div>

              {opticalMode === "telescope" ? (
                <>
                  <ParameterSlider label="Tiêu cự vật kính" symbol="f₁" value={fObjCm} min={20} max={120} step={5} unit="cm" onChange={setFObjCm} />
                  <ParameterSlider label="Tiêu cự thị kính" symbol="f₂" value={fEyeCm} min={2} max={15} step={0.5} unit="cm" onChange={setFEyeCm} />
                </>
              ) : (
                <ParameterSlider label="Góc nghiêng gương trên" symbol="θ" value={mirrorDeg} min={35} max={55} step={1} unit="°" onChange={setMirrorDeg} />
              )}

              <div className="rounded-2xl bg-[#243447] text-[#FFF8E7] p-4 space-y-2">
                <MathFormula latex={opticalMode === "telescope" ? "G_{\\infty} = \\frac{f_1}{f_2}, \\quad L = f_1 + f_2" : "i = i' \\Rightarrow \\theta_{\\text{mirror}} = 45^\\circ"} displayMode />
              </div>
            </div>
          </div>
        </ParchmentPanel>
      )}

      {/* =====================================================================
       * KIT 8: MẠCH BÁO CHÁY NHIỆT ĐIỆN TRỞ NTC & RƠ-LE
       * ===================================================================== */}
      {activeKit === "alarm" && (
        <ParchmentPanel
          title="Kit 8: Mạch Báo Cháy Nhiệt Điện Trở NTC & Cuộn Rơ-le Tự Động"
          subtitle="Thiết kế cầu phân áp V_out sao cho còi báo động im lặng ở 28°C và tự hú báo cháy ở 60–75°C."
          action={
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setAlarmTempC(32);
                  setRRefKOhm(10);
                }}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Thử lỗi: Báo cháy giả ở 32°C
              </AcademyButton>
              <AcademyButton
                variant="gold"
                onClick={() => {
                  setAlarmTempC(76);
                  setSupplyV(9);
                  setRRefKOhm(3.6);
                  setBetaK(3450);
                }}
              >
                <Sparkles className="w-3.5 h-3.5" /> Chuẩn Kích Hoạt ~64°C
              </AcademyButton>
              <AcademyButton variant="primary" onClick={saveReport}>
                <BookmarkPlus className="w-3.5 h-3.5" /> Lưu Báo cáo
              </AcademyButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-2xl border-2 border-[#C99A43]/70 bg-[#1D2836] p-3">
                <svg viewBox="0 0 600 250" className="w-full h-auto block" role="img" aria-label="Sơ đồ mạch báo cháy nhiệt điện trở NTC">
                  {/* Main Power Rail */}
                  <rect x="35" y="34" width="530" height="176" rx="14" fill="none" stroke="#C99A43" strokeWidth="3.5" />
                  {/* Supply Battery on Left */}
                  <rect x="18" y="94" width="44" height="52" rx="6" fill="#74513C" stroke="#FFF8E7" strokeWidth="2" />
                  <text x="40" y="124" textAnchor="middle" fill="#F6CD91" fontSize="13" fontWeight="bold" fontFamily="monospace">{supplyV}V</text>

                  {/* Voltage Divider Branch (NTC + R_ref) */}
                  <line x1="210" y1="34" x2="210" y2="210" stroke="#A9D9EE" strokeWidth="3" />
                  {/* Heated NTC Thermistor + Flame glow */}
                  <circle cx="172" cy="84" r={10 + Math.max(0, (alarmTempC - 25) * 0.18)} fill="#F97316" opacity={Math.min(0.8, Math.max(0.15, (alarmTempC - 20) / 90))} />
                  <rect x="182" y="64" width="56" height="40" rx="8" fill="#8C3B47" stroke="#FFF8E7" strokeWidth="2" />
                  <text x="210" y="82" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontWeight="bold">NTC ({alarmTempC}°C)</text>
                  <text x="210" y="96" textAnchor="middle" fill="#F6CD91" fontSize="9.5" fontFamily="monospace">{alarmRes.rNtcKOhm} kΩ</text>

                  {/* R_ref Fixed Resistor */}
                  <rect x="182" y="142" width="56" height="38" rx="8" fill="#426B57" stroke="#FFF8E7" strokeWidth="2" />
                  <text x="210" y="160" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontWeight="bold">R_ref</text>
                  <text x="210" y="173" textAnchor="middle" fill="#F6CD91" fontSize="9.5" fontFamily="monospace">{rRefKOhm} kΩ</text>

                  {/* Midpoint V_out wire to Comparator/Relay */}
                  <line x1="210" y1="122" x2="365" y2="122" stroke="#F6CD91" strokeWidth="3" />
                  <rect x="255" y="106" width="92" height="32" rx="6" fill="#243447" stroke="#F6CD91" strokeWidth="1.5" />
                  <text x="301" y="126" textAnchor="middle" fill="#F6CD91" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    V_out = {alarmRes.vOutV}V
                  </text>

                  {/* Relay & Flashing Fire Beacon on Right */}
                  <rect x="365" y="72" width="178" height="102" rx="12" fill="#273647" stroke={alarmRes.alarmActive ? "#EF4444" : "#C99A43"} strokeWidth="2.5" />
                  <circle cx="454" cy="112" r="24" fill={alarmRes.alarmActive ? "#EF4444" : "#475569"} stroke="#FFF8E7" strokeWidth="2.5" />
                  {alarmRes.alarmActive && (
                    <>
                      <circle cx="454" cy="112" r="34" fill="none" stroke="#FCA5A5" strokeWidth="2" strokeDasharray="5 4" />
                      <circle cx="454" cy="112" r="44" fill="none" stroke="#FCA5A5" strokeWidth="1.5" strokeDasharray="4 6" />
                    </>
                  )}
                  <text x="454" y="158" textAnchor="middle" fill={alarmRes.alarmActive ? "#FCA5A5" : "#F4E4C1"} fontSize="11" fontWeight="bold" fontFamily="monospace">
                    {alarmRes.alarmActive ? "CÒI & ĐÈN: ĐANG BÁO!" : "RƠ-LE: ĐANG CHỜ"}
                  </text>

                  <text x="300" y="236" textAnchor="middle" fill="#A9D9EE" fontSize="11" fontFamily="monospace">
                    Ngưỡng đóng rơ-le V ≥ {alarmRes.thresholdV}V · Tự kích hoạt ở T = {alarmRes.tripTempC}°C
                  </text>
                </svg>
              </div>

              <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#243447]">Nguyên lý Cầu Phân Áp &amp; Cảm Biến Nhiệt:</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      alarmRes.challengePassed ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#F4E4C1] text-[#74513C]"
                    }`}
                  >
                    {alarmRes.challengePassed ? "✓ Vượt Thử thách: Báo cháy chuẩn 58–75°C!" : "Thử thách: Hiệu chỉnh T_kích ∈ [58–75°C] & Bật còi"}
                  </span>
                </div>
                <p className="text-sm text-[#3B2D1F]">{alarmRes.diagnosisVi}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <ParameterSlider label="Nhiệt độ môi trường" symbol="T" value={alarmTempC} min={20} max={110} step={2} unit="°C" onChange={setAlarmTempC} />
              <ParameterSlider label="Điện trở chia áp" symbol="R_ref" value={rRefKOhm} min={1} max={12} step={0.2} unit="kΩ" onChange={setRRefKOhm} />
              <ParameterSlider label="Điện áp nguồn" symbol="U" value={supplyV} min={5} max={12} step={1} unit="V" onChange={setSupplyV} />
              <ParameterSlider label="Hệ số nhiệt NTC" symbol="β" value={betaK} min={2800} max={4200} step={50} unit="K" onChange={setBetaK} />

              <div className="rounded-2xl bg-[#243447] text-[#FFF8E7] p-4 space-y-1">
                <MathFormula latex="V_{\text{out}} = U \cdot \frac{R_{\text{ref}}}{R_{\text{NTC}}(T) + R_{\text{ref}}}" displayMode />
                <div className="text-xs font-mono text-center text-[#F6CD91]">
                  Khi T tăng ⇒ R_NTC giảm mạnh ⇒ V_out tăng vọt đóng Rơ-le!
                </div>
              </div>
            </div>
          </div>
        </ParchmentPanel>
      )}

      {/* =====================================================================
       * KIT 9: BỂ NHÚNG LỰC ĐẨY ARCHIMEDES & CÂN LỰC KẾ THỰC HÀNH
       * ===================================================================== */}
      {activeKit === "archimedes" && (
        <ParchmentPanel
          title="Kit 9: Bể Nhúng Lực Đẩy Archimedes & Bình Tràn Chia Vạch"
          subtitle="Hạ vật qua ròng rọc lực kế lò xo vào bình tràn — quan sát số chỉ lực kế giảm đúng bằng trọng lượng phần nước tràn ra."
          action={
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setArchMaterial("pine");
                  setArchFluid("water");
                  setArchVolumeDm3(2.0);
                  setArchImmersionPct(100);
                }}
              >
                <Waves className="w-3.5 h-3.5" /> Thử Vật Nổi (Gỗ thông)
              </AcademyButton>
              <AcademyButton
                variant="gold"
                onClick={() => {
                  setArchMaterial("aluminum");
                  setArchFluid("brine");
                  setArchVolumeDm3(3.0);
                  setArchImmersionPct(100);
                }}
              >
                <Sparkles className="w-3.5 h-3.5" /> Tràn ≥ 2000 mL (Nhôm trong Nước muối)
              </AcademyButton>
              <AcademyButton variant="primary" onClick={saveReport}>
                <BookmarkPlus className="w-3.5 h-3.5" /> Lưu Báo cáo
              </AcademyButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-2xl border-2 border-[#C99A43]/70 bg-gradient-to-b from-[#1E2E3F] to-[#273D52] p-3">
                <svg viewBox="0 0 600 265" className="w-full h-auto block" role="img" aria-label="Bể nhúng Archimedes và cốc hứng nước tràn">
                  <defs>
                    <marker id="k9Up" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
                      <polygon points="0 0, 9 4.5, 0 9" fill="#B8D8B2" />
                    </marker>
                    <marker id="k9Dn" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
                      <polygon points="0 0, 9 4.5, 0 9" fill="#F3B8B8" />
                    </marker>
                  </defs>
                  {/* Laboratory Crane Arm + Spring Dynamometer */}
                  <rect x="30" y="18" width="230" height="10" rx="4" fill="#C99A43" />
                  <rect x="195" y="28" width="60" height="44" rx="8" fill="#FFF8E7" stroke="#C99A43" strokeWidth="2.5" />
                  <text x="225" y="46" textAnchor="middle" fill="#74513C" fontSize="9" fontFamily="monospace">LỰC KẾ</text>
                  <text x="225" y="63" textAnchor="middle" fill="#243447" fontSize="13" fontWeight="bold" fontFamily="monospace">
                    {archRes.dynamometerReadingN}N
                  </text>

                  {/* Overflow Tank */}
                  <rect x="115" y="120" width="220" height="130" rx="8" fill="#182534" stroke="#A9D9EE" strokeWidth="2.5" />
                  <rect
                    x="118"
                    y={136}
                    width="214"
                    height="111"
                    rx="6"
                    fill={ARCHIMEDES_FLUIDS[archFluid].colorHex}
                    fillOpacity="0.65"
                  />
                  {/* Overflow Spout -> Beaker */}
                  <path d="M 335 138 L 385 152 L 385 182" fill="none" stroke="#A9D9EE" strokeWidth="5" />
                  <rect x="355" y="180" width="90" height="70" rx="8" fill="#182534" stroke="#FFF8E7" strokeWidth="2" />
                  <rect
                    x="358"
                    y={248 - Math.min(62, (archRes.displacedMl / 5000) * 62)}
                    width="84"
                    height={Math.min(62, (archRes.displacedMl / 5000) * 62)}
                    rx="4"
                    fill={ARCHIMEDES_FLUIDS[archFluid].colorHex}
                    fillOpacity="0.85"
                  />
                  <text x="400" y="174" textAnchor="middle" fill="#A9D9EE" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                    Nước tràn: {archRes.displacedMl} mL
                  </text>

                  {/* Cable & Submerging Sample Block */}
                  {(() => {
                    const effectiveSub = archRes.floatsNaturally
                      ? Math.min(archImmersionPct, archRes.naturalSubmergedPct)
                      : archImmersionPct;
                    const blockY = 82 + (effectiveSub / 100) * 86;
                    const matColor = ARCHIMEDES_MATERIALS[archMaterial].color;
                    return (
                      <g>
                        <line
                          x1="225"
                          y1="72"
                          x2="225"
                          y2={blockY}
                          stroke={archRes.dynamometerReadingN === 0 ? "#F6CD91" : "#FFF8E7"}
                          strokeWidth="2.5"
                          strokeDasharray={archRes.dynamometerReadingN === 0 ? "4 3" : "none"}
                        />
                        <rect x="190" y={blockY} width="70" height="50" rx="6" fill={matColor} stroke="#243447" strokeWidth="2" />
                        <text x="225" y={blockY + 29} textAnchor="middle" fill="#1F2E40" fontSize="11" fontWeight="bold">
                          {ARCHIMEDES_MATERIALS[archMaterial].nameVi}
                        </text>
                        {/* Weight P & Buoyant FA Vectors */}
                        <line x1="175" y1={blockY + 25} x2="175" y2={Math.min(244, blockY + 62)} stroke="#F3B8B8" strokeWidth="3" markerEnd="url(#k9Dn)" />
                        <text x="142" y={Math.min(240, blockY + 54)} fill="#F3B8B8" fontSize="10" fontFamily="monospace" fontWeight="bold">P={archRes.weightN}N</text>
                        {archRes.buoyantForceN > 0.1 && (
                          <>
                            <line x1="275" y1={blockY + 25} x2="275" y2={Math.max(85, blockY - 14)} stroke="#B8D8B2" strokeWidth="3" markerEnd="url(#k9Up)" />
                            <text x="282" y={Math.max(96, blockY + 6)} fill="#B8D8B2" fontSize="10" fontFamily="monospace" fontWeight="bold">
                              F_A={archRes.buoyantForceN}N
                            </text>
                          </>
                        )}
                      </g>
                    );
                  })()}

                  {/* Status Readout Badge */}
                  <rect x="355" y="22" width="225" height="60" rx="10" fill="#243447" stroke="#C99A43" strokeWidth="1.5" />
                  <text x="467" y="43" textAnchor="middle" fill="#F6CD91" fontSize="10.5" fontWeight="bold">
                    {archRes.stateLabelVi}
                  </text>
                  <text x="467" y="65" textAnchor="middle" fill="#FFF8E7" fontSize="10" fontFamily="monospace">
                    V_vật = {archVolumeDm3} dm³ ({archVolumeDm3 * 1000} cm³)
                  </text>
                </svg>
              </div>

              <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#243447]">Giải thích Lực đẩy &amp; Lượng Nước Tràn:</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      archRes.challengePassed ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#F4E4C1] text-[#74513C]"
                    }`}
                  >
                    {archRes.challengePassed ? "✓ Vượt Thử thách: Tràn ≥ 2000 mL & F_A ≥ 19 N!" : "Thử thách: Đạt tràn ≥ 2000 mL & F_A ≥ 19 N"}
                  </span>
                </div>
                <p className="text-sm text-[#3B2D1F]">{archRes.explanationVi}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div>
                <div className="text-xs font-semibold text-[#74513C] mb-1">Chất liệu khối mẫu</div>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(ARCHIMEDES_MATERIALS) as ArchimedesObjectMaterial[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setArchMaterial(k)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                        archMaterial === k ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45"
                      }`}
                    >
                      {ARCHIMEDES_MATERIALS[k].nameVi} ({ARCHIMEDES_MATERIALS[k].densityKgM3})
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#74513C] mb-1">Chất lỏng trong bể</div>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(ARCHIMEDES_FLUIDS) as ArchimedesFluidType[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setArchFluid(k)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                        archFluid === k ? "bg-[#426B57] text-[#FFF8E7] border-[#2E5240]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45"
                      }`}
                    >
                      {ARCHIMEDES_FLUIDS[k].nameVi} ({ARCHIMEDES_FLUIDS[k].densityKgM3})
                    </button>
                  ))}
                </div>
              </div>

              <ParameterSlider label="Độ hạ ròng rọc vào bể" symbol="h%" value={archImmersionPct} min={0} max={100} step={5} unit="%" onChange={setArchImmersionPct} />
              <ParameterSlider label="Thể tích vật mẫu" symbol="V" value={archVolumeDm3} min={0.5} max={5.0} step={0.5} unit="dm³" onChange={setArchVolumeDm3} />

              <div className="rounded-2xl bg-[#243447] text-[#FFF8E7] p-4 space-y-1">
                <MathFormula latex="F_A = d \cdot V = (\rho_{\text{fluid}} \cdot g) \cdot V_{\text{sub}}" displayMode />
                <div className="text-xs font-mono text-center text-[#A9D9EE]">
                  Số chỉ Lực kế = P ({archRes.weightN}N) − F_A ({archRes.buoyantForceN}N) = {archRes.dynamometerReadingN}N
                </div>
              </div>
            </div>
          </div>
        </ParchmentPanel>
      )}

      {/* =====================================================================
       * KIT 10: BÀN THỰC HÀNH CÂN ĐÒN BẨY ĐA QUẢ CÂN
       * ===================================================================== */}
      {activeKit === "lever" && (
        <ParchmentPanel
          title="Kit 10: Bàn Thực Hành Cân Đòn Bẩy & Quy Tắc Mô-men Lực"
          subtitle="Dịch chuyển vị trí các móc quả cân ở hai bên điểm tựa O để dùng lực nhỏ nâng vật nặng gấp 3 lần."
          action={
            <div className="flex flex-wrap gap-2">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setLeftMassG(500);
                  setLeftArmCm(20);
                  setRightMassG(1500);
                  setRightArmCm(20);
                }}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Thử mất cân bằng
              </AcademyButton>
              <AcademyButton
                variant="gold"
                onClick={() => {
                  setLeftMassG(500);
                  setLeftArmCm(45);
                  setRightMassG(1500);
                  setRightArmCm(15);
                }}
              >
                <Sparkles className="w-3.5 h-3.5" /> Cân bằng 3:1 (500g thắng 1500g!)
              </AcademyButton>
              <AcademyButton variant="primary" onClick={saveReport}>
                <BookmarkPlus className="w-3.5 h-3.5" /> Lưu Báo cáo
              </AcademyButton>
            </div>
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="rounded-2xl border-2 border-[#C99A43]/70 bg-[#FAF2E0] p-3">
                <svg viewBox="0 0 600 245" className="w-full h-auto block" role="img" aria-label="Bàn thí nghiệm đòn bẩy đa quả cân">
                  {/* Fulcrum Stand */}
                  <rect x="190" y="205" width="220" height="18" rx="6" fill="#74513C" />
                  <polygon points="300,126 270,205 330,205" fill={leverRes.balanced ? "#426B57" : "#C99A43"} stroke="#243447" strokeWidth="2.5" />
                  <text x="300" y="190" textAnchor="middle" fill="#FFF8E7" fontSize="13" fontWeight="bold">O</text>

                  {/* Rotating Notched Beam */}
                  <g transform={`translate(300, 126) rotate(${leverRes.tiltDeg})`}>
                    <rect x="-250" y="-8" width="500" height="16" rx="6" fill="#74513C" stroke="#243447" strokeWidth="2" />
                    {[-225, -180, -135, -90, -45, 45, 90, 135, 180, 225].map((x) => (
                      <line key={x} x1={x} y1="-8" x2={x} y2="8" stroke="#F6CD91" strokeWidth="1.5" />
                    ))}

                    {/* Left Hanger Mass at -leftArmCm*3.8 */}
                    {(() => {
                      const lx = -leftArmCm * 3.8;
                      const lh = 22 + (leftMassG / 2000) * 32;
                      return (
                        <g transform={`translate(${lx}, 8)`}>
                          <line x1="0" y1="0" x2="0" y2="18" stroke="#243447" strokeWidth="2.5" />
                          <rect x="-24" y="18" width="48" height={lh} rx="5" fill="#426B57" stroke="#243447" strokeWidth="2" />
                          <text x="0" y={18 + lh / 2 + 4} textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                            {leftMassG}g
                          </text>
                          <text x="0" y="-18" textAnchor="middle" fill="#426B57" fontSize="10" fontWeight="bold" fontFamily="monospace">
                            d₁={leftArmCm}cm
                          </text>
                        </g>
                      );
                    })()}

                    {/* Right Hanger Mass at +rightArmCm*3.8 */}
                    {(() => {
                      const rx = rightArmCm * 3.8;
                      const rh = 22 + (rightMassG / 2000) * 32;
                      return (
                        <g transform={`translate(${rx}, 8)`}>
                          <line x1="0" y1="0" x2="0" y2="18" stroke="#243447" strokeWidth="2.5" />
                          <rect x="-24" y="18" width="48" height={rh} rx="5" fill="#8C3B47" stroke="#243447" strokeWidth="2" />
                          <text x="0" y={18 + rh / 2 + 4} textAnchor="middle" fill="#FFF8E7" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                            {rightMassG}g
                          </text>
                          <text x="0" y="-18" textAnchor="middle" fill="#8C3B47" fontSize="10" fontWeight="bold" fontFamily="monospace">
                            d₂={rightArmCm}cm
                          </text>
                        </g>
                      );
                    })()}
                  </g>

                  <text x="300" y="28" textAnchor="middle" fill={leverRes.balanced ? "#2E5240" : "#8C3B47"} fontSize="13" fontWeight="bold" fontFamily="monospace">
                    M_trái = {leverRes.leftTorqueNm} N·m {leverRes.balanced ? "==" : leverRes.netTorqueNm < 0 ? ">" : "<"} M_phải = {leverRes.rightTorqueNm} N·m
                  </text>
                </svg>
              </div>

              <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif font-bold text-[#243447]">Phân tích Mô-men Quay &amp; Lợi thế Cơ học:</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      leverRes.challengePassed ? "bg-[#426B57] text-[#FFF8E7]" : "bg-[#F4E4C1] text-[#74513C]"
                    }`}
                  >
                    {leverRes.challengePassed ? "✓ Vượt Thử thách: Dùng ≤ 500g cân ≥ 1200g!" : "Thử thách: Dùng ≤ 500g trái cân bằng ≥ 1200g phải"}
                  </span>
                </div>
                <p className="text-sm text-[#3B2D1F]">{leverRes.diagnosisVi}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <ParameterSlider label="Quả cân bên Trái" symbol="m₁" value={leftMassG} min={100} max={2000} step={100} unit="g" onChange={setLeftMassG} />
              <ParameterSlider label="Cánh tay đòn Trái" symbol="d₁" value={leftArmCm} min={10} max={60} step={5} unit="cm" onChange={setLeftArmCm} />
              <ParameterSlider label="Quả cân bên Phải" symbol="m₂" value={rightMassG} min={100} max={2000} step={100} unit="g" onChange={setRightMassG} />
              <ParameterSlider label="Cánh tay đòn Phải" symbol="d₂" value={rightArmCm} min={10} max={60} step={5} unit="cm" onChange={setRightArmCm} />

              <div className="rounded-2xl bg-[#243447] text-[#FFF8E7] p-4 space-y-1">
                <MathFormula latex="F_1 \cdot d_1 = F_2 \cdot d_2 \iff \frac{F_2}{F_1} = \frac{d_1}{d_2}" displayMode />
                <div className="text-xs font-mono text-center text-[#F6CD91]">
                  Lợi thế cánh tay đòn hiện tại: {leverRes.mechanicalAdvantage}×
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

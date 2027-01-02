"use client";
import React, { useEffect, useState } from "react";
import { REVERSE_SIMULATION_MISSIONS } from "@aetheria/educational-content";
import { AcademyButton, AcademyCard, ParameterSlider } from "@aetheria/ui";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { ReverseTargetGauge } from "@/components/explore/ExploreVisualizers";

export default function ReverseSimulationPage() {
  const [missionIdx, setMissionIdx] = useState(0);
  const mission = REVERSE_SIMULATION_MISSIONS[missionIdx];
  const [paramVal, setParamVal] = useState(mission.defaultVal);
  const [showSolution, setShowSolution] = useState(false);

  const output = mission.computeOutput(paramVal);
  const success = Math.abs(output - mission.targetOutput) <= mission.tolerance;

  useEffect(() => {
    if (!success) return;
    fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ awardActivityKey: `reverse-sim:${mission.id}`, xpAmount: 35 }),
    }).catch(() => {});
  }, [success, mission.id]);

  const switchMission = (idx: number) => {
    setMissionIdx(idx);
    setParamVal(REVERSE_SIMULATION_MISSIONS[idx].defaultVal);
    setShowSolution(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="text-xs font-mono font-bold text-[#2E5240] bg-[#B8D8B2]/50 px-3 py-1 rounded-full">
          CHẾ ĐỘ ĐẶC BIỆT 05 — REVERSE SIMULATION
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#243447] mt-2">Thí Nghiệm Ngược — Từ Kết Quả Tìm Thông Số Ban Đầu</h1>
        <p className="text-[#5A4636] mt-1">Thay vì nhập dữ liệu để xem kết quả, hệ thống cho trước mục tiêu đầu ra — em hãy kết hợp công thức và thao tác thanh trượt để đạt chính xác mục tiêu!</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {REVERSE_SIMULATION_MISSIONS.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            onClick={() => switchMission(idx)}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
              missionIdx === idx ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
            }`}
          >
            {m.titleVi}
          </button>
        ))}
      </div>

      <AcademyCard className="p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-2xl font-bold text-[#243447]">{mission.titleVi}</h2>
          <span className="font-mono text-xs bg-[#F4E4C1] px-3 py-1 rounded-lg text-[#74513C]">Gợi ý công thức: {mission.formulaHint}</span>
        </div>
        <p className="text-base text-[#282622]">{mission.goalVi}</p>

        <ParameterSlider
          label={mission.paramLabelVi}
          value={paramVal}
          min={mission.min}
          max={mission.max}
          step={mission.step}
          unit={mission.unit}
          onChange={setParamVal}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono">
          <div className="rounded-2xl bg-[#243447] text-[#FFF8E7] p-4">
            <div className="text-xs text-[#F4E4C1]/80">{mission.outputLabelVi} hiện tại</div>
            <div className="text-3xl font-bold text-[#F6CD91] mt-1">
              {output} {mission.outputUnit}
            </div>
          </div>
          <div className={`rounded-2xl border-2 p-4 ${success ? "bg-[#426B57]/15 border-[#426B57]" : "bg-[#FFF8E7] border-[#C99A43]"}`}>
            <div className="text-xs text-[#74513C]">Mục tiêu cần đạt (±{mission.tolerance} {mission.outputUnit})</div>
            <div className="text-3xl font-bold text-[#243447] mt-1">
              {mission.targetOutput} {mission.outputUnit}
            </div>
          </div>
        </div>

        <ReverseTargetGauge
          missionId={mission.id}
          output={output}
          targetOutput={mission.targetOutput}
          tolerance={mission.tolerance}
          outputUnit={mission.outputUnit}
          paramLabelVi={mission.paramLabelVi}
          formulaHint={mission.formulaHint}
          success={success}
        />

        {success ? (
          <div className="rounded-2xl bg-[#426B57] text-[#FFF8E7] p-4 flex items-center gap-3 font-semibold">
            <CheckCircle2 className="w-6 h-6 shrink-0" />
            <span>Hoàn thành nhiệm vụ thí nghiệm ngược (+35 XP)! {mission.explanationVi}</span>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <AcademyButton variant="secondary" onClick={() => setShowSolution((s) => !s)}>
              {showSolution ? "Ẩn lời giải ngược" : "Xem gợi ý giải ngược"}
            </AcademyButton>
            <AcademyButton variant="ghost" onClick={() => setParamVal(mission.defaultVal)}>
              <RotateCcw className="w-4 h-4" /> Đặt lại
            </AcademyButton>
          </div>
        )}

        {showSolution && !success && (
          <div className="rounded-xl bg-[#F4E4C1]/60 p-3.5 text-sm text-[#243447]">
            <strong>Cách giải ngược:</strong> {mission.explanationVi}
          </div>
        )}
      </AcademyCard>
    </div>
  );
}

"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AcademyButton, AcademyCard, CharacterDialogue } from "@aetheria/ui";
import { GRADE_LEVELS } from "@aetheria/educational-content";
import type { GradeLevel, SubjectId } from "@aetheria/shared-types";

const SUBJECT_CHOICES: Array<{ id: SubjectId; label: string }> = [
  { id: "physics", label: "Vật lý" },
  { id: "chemistry", label: "Hóa học" },
  { id: "mathematics", label: "Toán học" },
  { id: "biology", label: "Sinh học" },
  { id: "astronomy", label: "Thiên văn học" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("Nguyên");
  const [grade, setGrade] = useState<GradeLevel>(10);
  const [subjects, setSubjects] = useState<SubjectId[]>(["physics", "chemistry", "mathematics"]);
  const [goal, setGoal] = useState("Làm chủ các định luật Vật lý và công thức trọng tâm qua thí nghiệm ảo.");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const [saving, setSaving] = useState(false);

  const toggleSub = (id: SubjectId) => {
    setSubjects((prev) => (prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]));
  };

  const handleSave = async () => {
    setSaving(true);
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        displayName,
        grade,
        favoriteSubjects: subjects,
        learningGoalVi: goal,
        preferences: { reducedMotion, lowPerformanceMode: lowPower, highContrast: false, fontScale: 1, soundEffects: true },
      }),
    });
    setSaving(false);
    router.push("/dashboard");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      <CharacterDialogue
        character="lumi"
        state="Discovering"
        message="Chào mừng học viên mới đến với Aetheria Academy! Chọn lớp học và sở thích để Lumi chuẩn bị lộ trình phù hợp nhất cho em nhé."
      />

      <AcademyCard className="p-6 space-y-6">
        <label className="block text-sm font-semibold text-[#243447]">
          Tên hiển thị của em
          <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="mt-1 w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-3.5 py-2.5" />
        </label>

        <div>
          <div className="text-sm font-semibold text-[#243447] mb-2">Chọn khối lớp hiện tại (Em vẫn tự do khám phá mọi lớp khác)</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {GRADE_LEVELS.map((g) => (
              <button
                key={g.grade}
                type="button"
                onClick={() => setGrade(g.grade)}
                className={`p-3 rounded-xl border text-left cursor-pointer ${
                  grade === g.grade ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
                }`}
              >
                <div className="font-serif font-bold">Lớp {g.grade} ({g.levelGroup})</div>
                <div className="text-[11px] opacity-85 mt-0.5">{g.approachVi}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold text-[#243447] mb-2">Môn học em muốn khám phá trước</div>
          <div className="flex flex-wrap gap-2">
            {SUBJECT_CHOICES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSub(s.id)}
                className={`px-4 py-2 rounded-xl border text-sm font-semibold cursor-pointer ${
                  subjects.includes(s.id) ? "bg-[#426B57] text-[#FFF8E7] border-[#2F4E3E]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/45"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <label className="block text-sm font-semibold text-[#243447]">
          Mục tiêu học tập của em
          <input value={goal} onChange={(e) => setGoal(e.target.value)} className="mt-1 w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-3.5 py-2.5" />
        </label>

        <div className="space-y-2 border-t border-[#C99A43]/30 pt-4">
          <div className="text-sm font-semibold text-[#243447]">Tùy chọn Trợ năng & Hiệu năng</div>
          <label className="flex items-center gap-2 text-sm text-[#282622]">
            <input type="checkbox" checked={reducedMotion} onChange={(e) => setReducedMotion(e.target.checked)} />
            Giảm chuyển động hoạt ảnh (Reduced Motion)
          </label>
          <label className="flex items-center gap-2 text-sm text-[#282622]">
            <input type="checkbox" checked={lowPower} onChange={(e) => setLowPower(e.target.checked)} />
            Chế độ tiết kiệm cho thiết bị cấu hình yếu
          </label>
        </div>

        <AcademyButton variant="primary" size="lg" className="w-full" onClick={handleSave} disabled={saving}>
          {saving ? "Đang lưu cấu hình..." : "Lưu & Vào Trang chủ Học sinh"}
        </AcademyButton>
      </AcademyCard>
    </div>
  );
}

"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SIMULATION_CATALOG } from "@aetheria/simulation-core";
import { LESSONS } from "@aetheria/educational-content";
import { QUIZ_BANK } from "@aetheria/assessment-engine";
import { AcademyButton, AcademyCard, ParchmentPanel } from "@aetheria/ui";
import { CheckCircle2, ClipboardList, Printer, Sparkles } from "lucide-react";

const ASSIGNMENT_PRESETS = [
  {
    label: "Mẫu 1: Định luật II Newton",
    title: "Phiếu Thực hành Định luật II Newton (So sánh 2 xe)",
    type: "simulation" as const,
    targetSlug: "newton-second-law",
    instructions: "Chạy thí nghiệm so sánh Xe A (5 kg) và Xe B (10 kg) với cùng lực 20 N, chụp bảng kết quả và giải thích nguyên nhân.",
  },
  {
    label: "Mẫu 2: Rơi tự do & Lực cản",
    title: "Thử nghiệm Rơi Tự Do Trong Ống Chân Không",
    type: "simulation" as const,
    targetSlug: "free-fall",
    instructions: "So sánh bi kim loại và lông vũ khi bật/tắt không khí, tính thời gian rơi lý thuyết từ độ cao 45 m.",
  },
  {
    label: "Mẫu 3: Thang pH Dung dịch",
    title: "Khảo sát Thang pH với 4 Chất Chỉ Thị Màu",
    type: "simulation" as const,
    targetSlug: "ph-scale",
    instructions: "Kiểm tra nước chanh, nước tinh khiết, sữa tươi và dung dịch xà phòng; ghi lại màu quỳ tím và nồng độ [H⁺].",
  },
];

export default function TeacherAssignmentsPage() {
  const [classrooms, setClassrooms] = useState<Array<{ id: string; name: string; memberIds?: string[] }>>([]);
  const [assignments, setAssignments] = useState<
    Array<{ id: string; classroomId: string; title: string; type: string; targetSlug: string; dueDate: string; instructions: string; submissions: Array<{ studentName: string; score?: number }> }>
  >([]);
  const [classroomId, setClassroomId] = useState("cls-10a1-physics");
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"lesson" | "simulation" | "quiz">("simulation");
  const [targetSlug, setTargetSlug] = useState("newton-second-law");
  const [dueDate, setDueDate] = useState("2027-02-01");
  const [instructions, setInstructions] = useState("");
  const [filterType, setFilterType] = useState<"all" | "lesson" | "simulation" | "quiz">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [createdMsg, setCreatedMsg] = useState<string | null>(null);

  const load = () => {
    fetch("/api/classrooms")
      .then((r) => r.json())
      .then((d) => {
        setClassrooms(d.classrooms ?? []);
        if (d.classrooms?.[0]?.id) setClassroomId(d.classrooms[0].id);
        setAssignments(d.assignments ?? []);
      })
      .catch(() => {});
  };

  useEffect(() => {
    load();
    const sp = new URLSearchParams(window.location.search);
    const presetTitle = sp.get("title");
    const presetSlug = sp.get("slug");
    const presetType = sp.get("type");
    if (presetTitle) setTitle(presetTitle);
    if (presetType === "lesson" || presetType === "simulation" || presetType === "quiz") setType(presetType);
    if (presetSlug) setTargetSlug(presetSlug);
  }, []);

  const applyPreset = (p: (typeof ASSIGNMENT_PRESETS)[number]) => {
    setTitle(p.title);
    setType(p.type);
    setTargetSlug(p.targetSlug);
    setInstructions(p.instructions);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch("/api/classrooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create_assignment", classroomId, title, type, targetSlug, dueDate, instructions }),
    });
    if (res.ok) {
      setTitle("");
      setInstructions("");
      setCreatedMsg("✓ Đã giao bài tập mới cho lớp học thành công!");
      load();
    }
  };

  const visibleAssignments = assignments.filter((a) => (filterType === "all" ? true : a.type === filterType));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/teacher" className="text-sm font-semibold text-[#426B57] underline">← Quay lại Dashboard Giáo viên</Link>
          <h1 className="font-serif text-3xl font-bold text-[#243447] mt-1">Giao Bài Tập &amp; Phiếu Thực Hành Cho Lớp</h1>
        </div>
        <AcademyButton variant="secondary" onClick={() => window.print()}>
          <Printer className="w-4 h-4" /> In Danh Sách Giao Bài
        </AcademyButton>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono font-bold text-[#74513C] inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-[#C99A43]" /> Mẫu giao bài nhanh:
        </span>
        {ASSIGNMENT_PRESETS.map((p) => (
          <button
            key={p.targetSlug}
            type="button"
            onClick={() => applyPreset(p)}
            className="px-3 py-1.5 rounded-xl bg-[#F4E4C1]/80 border border-[#C99A43]/60 text-xs font-semibold text-[#243447] hover:bg-[#F6CD91] cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ParchmentPanel title="Tạo bài tập / phiếu thực hành mới" className="lg:col-span-5">
          <form onSubmit={submit} className="space-y-3">
            <select value={classroomId} onChange={(e) => setClassroomId(e.target.value)} aria-label="Chọn lớp giao bài" className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm">
              {classrooms.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Tiêu đề bài tập..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2.5 text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={type}
                aria-label="Loại nội dung bài tập"
                onChange={(e) => {
                  const nextType = e.target.value as "lesson" | "simulation" | "quiz";
                  setType(nextType);
                  setTargetSlug(
                    nextType === "simulation"
                      ? SIMULATION_CATALOG[0].slug
                      : nextType === "quiz"
                      ? QUIZ_BANK[0].id
                      : LESSONS[0].slug
                  );
                }}
                className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm"
              >
                <option value="simulation">Mô phỏng</option>
                <option value="lesson">Bài học</option>
                <option value="quiz">Kiểm tra</option>
              </select>
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} aria-label="Hạn nộp bài" className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2 text-sm" />
            </div>
            <select
              aria-label="Chọn nội dung bài tập"
              value={targetSlug}
              onChange={(e) => setTargetSlug(e.target.value)}
              className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2.5 text-xs sm:text-sm"
            >
              {type === "simulation"
                ? SIMULATION_CATALOG.map((s) => (
                    <option key={s.id} value={s.slug}>[{s.id}] {s.titleVi}</option>
                  ))
                : type === "quiz"
                ? QUIZ_BANK.map((q) => (
                    <option key={q.id} value={q.id}>{q.titleVi}</option>
                  ))
                : LESSONS.slice(0, 60).map((l) => (
                    <option key={l.id} value={l.slug}>Lớp {l.grade} — {l.titleVi}</option>
                  ))}
            </select>
            <textarea rows={3} value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Hướng dẫn & yêu cầu báo cáo..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-3 text-sm" />
            <AcademyButton type="submit" variant="primary" className="w-full">Giao bài cho lớp</AcademyButton>
            {createdMsg && (
              <div className="rounded-xl bg-[#426B57]/15 border border-[#426B57]/40 p-2.5 text-xs font-semibold text-[#2E5240] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> {createdMsg}
              </div>
            )}
          </form>
        </ParchmentPanel>

        <div className="lg:col-span-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-bold text-[#243447]">
              Danh sách bài tập đã giao ({visibleAssignments.length})
            </h2>
            <div className="flex gap-1.5">
              {([
                ["all", "Tất cả"],
                ["simulation", "Mô phỏng"],
                ["lesson", "Bài học"],
                ["quiz", "Kiểm tra"],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilterType(key)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                    filterType === key ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/40"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {visibleAssignments.map((a) => {
            const cls = classrooms.find((c) => c.id === a.classroomId);
            const classSize = Math.max(1, cls?.memberIds?.length ?? 5);
            const pct = Math.min(100, Math.round((a.submissions.length / classSize) * 100));
            const open = expandedId === a.id;

            return (
              <AcademyCard key={a.id} className="p-5 space-y-2.5">
                <div className="flex justify-between text-xs font-mono text-[#74513C]">
                  <span>{a.type} · {a.targetSlug}</span>
                  <span>Hạn: {a.dueDate}</span>
                </div>
                <h3 className="font-serif font-bold text-lg text-[#243447]">{a.title}</h3>
                {a.instructions && <p className="text-xs text-[#4A433B]">{a.instructions}</p>}

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-[#426B57]">
                    <span>Đã nộp: {a.submissions.length} học sinh</span>
                    <span>{pct}% lớp</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F4E4C1] overflow-hidden">
                    <div className="h-full bg-[#426B57]" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setExpandedId(open ? null : a.id)}
                    className="text-xs font-semibold text-[#243447] underline cursor-pointer inline-flex items-center gap-1"
                  >
                    <ClipboardList className="w-3.5 h-3.5" />
                    {open ? "Thu gọn chi tiết nộp bài" : "Xem chi tiết bài nộp"}
                  </button>
                  <Link
                    href={
                      a.type === "simulation"
                        ? `/simulations/${a.targetSlug}`
                        : a.type === "quiz"
                        ? `/quiz/${a.targetSlug}`
                        : `/lessons/${a.targetSlug}`
                    }
                    className="text-xs font-semibold text-[#8C3B47] underline"
                  >
                    Mở nội dung kiểm tra →
                  </Link>
                </div>

                {open && (
                  <div className="rounded-xl bg-[#F4E4C1]/45 border border-[#C99A43]/40 p-3 text-xs space-y-1">
                    {a.submissions.length > 0 ? (
                      a.submissions.map((sub, i) => (
                        <div key={i} className="flex justify-between">
                          <span className="font-semibold text-[#243447]">{sub.studentName}</span>
                          <span className="font-mono text-[#426B57]">{sub.score !== undefined ? `${sub.score} điểm` : "Đã hoàn thành"}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-[#74513C]">Chưa có học sinh nào nộp bài tập này.</div>
                    )}
                  </div>
                )}
              </AcademyCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}

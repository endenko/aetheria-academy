"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SIMULATION_CATALOG } from "@aetheria/simulation-core";
import { LESSONS } from "@aetheria/educational-content";
import { QUIZ_BANK } from "@aetheria/assessment-engine";
import { AcademyButton, AcademyCard, ParchmentPanel } from "@aetheria/ui";

export default function TeacherAssignmentsPage() {
  const [classrooms, setClassrooms] = useState<Array<{ id: string; name: string }>>([]);
  const [assignments, setAssignments] = useState<Array<{ id: string; title: string; type: string; targetSlug: string; dueDate: string; submissions: Array<{ studentName: string; score?: number }> }>>([]);
  const [classroomId, setClassroomId] = useState("cls-10a1-physics");
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"lesson" | "simulation" | "quiz">("simulation");
  const [targetSlug, setTargetSlug] = useState("newton-second-law");
  const [dueDate, setDueDate] = useState("2027-02-01");
  const [instructions, setInstructions] = useState("");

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
  }, []);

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
      load();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Link href="/teacher" className="text-sm font-semibold text-[#426B57] underline">← Quay lại Dashboard Giáo viên</Link>
      <h1 className="font-serif text-3xl font-bold text-[#243447]">Giao Bài Tập & Thí Nghiệm Cho Lớp</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ParchmentPanel title="Tạo bài tập mới" className="lg:col-span-5">
          <form onSubmit={submit} className="space-y-3">
            <select value={classroomId} onChange={(e) => setClassroomId(e.target.value)} className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm">
              {classrooms.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Tiêu đề bài tập..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2.5 text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={type}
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
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2 text-sm" />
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
          </form>
        </ParchmentPanel>

        <div className="lg:col-span-7 space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#243447]">Danh sách bài tập đã giao ({assignments.length})</h2>
          {assignments.map((a) => (
            <AcademyCard key={a.id} className="p-5 space-y-2">
              <div className="flex justify-between text-xs font-mono text-[#74513C]">
                <span>{a.type} · {a.targetSlug}</span>
                <span>Hạn: {a.dueDate}</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-[#243447]">{a.title}</h3>
              <div className="text-xs text-[#426B57] font-semibold">
                Đã nộp: {a.submissions.length} học sinh
              </div>
            </AcademyCard>
          ))}
        </div>
      </div>
    </div>
  );
}

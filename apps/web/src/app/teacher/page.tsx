"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AcademyButton, AcademyCard, ParchmentPanel } from "@aetheria/ui";

export default function TeacherDashboardPage() {
  const [classrooms, setClassrooms] = useState<Array<{ id: string; name: string; grade: number; subject: string; inviteCode: string; memberIds: string[] }>>([]);
  const [studentsCount, setStudentsCount] = useState(0);
  const [assignmentsCount, setAssignmentsCount] = useState(0);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState(10);
  const [subject, setSubject] = useState("physics");

  const load = () => {
    fetch("/api/classrooms")
      .then((r) => r.json())
      .then((d) => {
        setClassrooms(d.classrooms ?? []);
        setStudentsCount((d.students ?? []).length);
        setAssignmentsCount((d.assignments ?? []).length);
      })
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const createClassroom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const res = await fetch("/api/classrooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, grade, subject, description: "Lớp học thực nghiệm Aetheria Academy" }),
    });
    if (res.ok) {
      setName("");
      load();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Bảng Điều Khiển Giáo Viên</h1>
          <p className="text-[#5A4636] mt-1">Tạo lớp học, phát mã mời, giao bài tập mô phỏng và mở phòng trình chiếu trực tiếp.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/teacher/assignments"><AcademyButton variant="secondary">Giao bài tập</AcademyButton></Link>
          <Link href="/teacher/students"><AcademyButton variant="secondary">Quản lý học sinh</AcademyButton></Link>
          <Link href="/presentation"><AcademyButton variant="gold">Trình chiếu lớp học →</AcademyButton></Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <AcademyCard className="p-5"><div className="text-xs text-[#74513C]">Lớp đang giảng dạy</div><div className="font-mono text-3xl font-bold text-[#243447] mt-1">{classrooms.length}</div></AcademyCard>
        <AcademyCard className="p-5"><div className="text-xs text-[#74513C]">Học sinh trong hệ thống</div><div className="font-mono text-3xl font-bold text-[#426B57] mt-1">{studentsCount}</div></AcademyCard>
        <AcademyCard className="p-5"><div className="text-xs text-[#74513C]">Bài tập đã giao</div><div className="font-mono text-3xl font-bold text-[#8C3B47] mt-1">{assignmentsCount}</div></AcademyCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ParchmentPanel title="Tạo Lớp Học Mới" className="lg:col-span-5">
          <form onSubmit={createClassroom} className="space-y-3">
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên lớp (vd: 11A2 — Dao động & Sóng)" className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2.5 text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <select value={grade} onChange={(e) => setGrade(Number(e.target.value))} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm">
                {[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
              </select>
              <select value={subject} onChange={(e) => setSubject(e.target.value)} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm">
                <option value="physics">Vật lý</option>
                <option value="chemistry">Hóa học</option>
                <option value="mathematics">Toán học</option>
                <option value="biology">Sinh học</option>
                <option value="astronomy">Thiên văn học</option>
              </select>
            </div>
            <AcademyButton type="submit" variant="primary" className="w-full">Tạo lớp & Sinh mã mời</AcademyButton>
          </form>
        </ParchmentPanel>

        <div className="lg:col-span-7 space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#243447]">Danh sách Lớp học</h2>
          {classrooms.map((c) => (
            <AcademyCard key={c.id} className="p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-serif text-lg font-bold text-[#243447]">{c.name}</div>
                <div className="text-xs font-mono text-[#74513C]">Lớp {c.grade} · {c.subject} · {c.memberIds.length} thành viên</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold px-3 py-1.5 rounded-xl bg-[#243447] text-[#F6CD91]">
                  {c.inviteCode}
                </span>
                <Link href="/presentation"><AcademyButton variant="secondary">Trình chiếu</AcademyButton></Link>
              </div>
            </AcademyCard>
          ))}
        </div>
      </div>
    </div>
  );
}

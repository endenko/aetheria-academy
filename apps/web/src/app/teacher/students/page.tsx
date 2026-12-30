"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AcademyButton, AcademyCard } from "@aetheria/ui";
import { Download } from "lucide-react";

interface StudentRow {
  id: string;
  displayName: string;
  grade: number;
  xp: number;
  level: number;
  completedLessons: number;
  completedSimulations: number;
}

export default function TeacherStudentsPage() {
  const [students, setStudents] = useState<StudentRow[]>([]);

  useEffect(() => {
    fetch("/api/classrooms")
      .then((r) => r.json())
      .then((d) => setStudents(d.students ?? []))
      .catch(() => {});
  }, []);

  const exportReport = () => {
    const csv = [
      "HoTen,KhoiLop,CapBac,XP,BaiHocHoanThanh,ThiNghiem",
      ...students.map((s) => `"${s.displayName}",${s.grade},${s.level},${s.xp},${s.completedLessons},${s.completedSimulations}`),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bao-cao-hoc-sinh-aetheria.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/teacher" className="text-sm font-semibold text-[#426B57] underline">← Quay lại Dashboard Giáo viên</Link>
          <h1 className="font-serif text-3xl font-bold text-[#243447] mt-1">Quản Lý Tiến Độ Học Sinh</h1>
        </div>
        <AcademyButton variant="secondary" onClick={exportReport}><Download className="w-4 h-4" /> Xuất báo cáo CSV</AcademyButton>
      </div>

      <AcademyCard className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#243447] text-[#FFF8E7]">
            <tr>
              <th className="p-3.5 text-left">Học sinh</th>
              <th className="p-3.5 text-center">Khối lớp</th>
              <th className="p-3.5 text-center">Cấp bậc</th>
              <th className="p-3.5 text-right">XP</th>
              <th className="p-3.5 text-right">Bài học</th>
              <th className="p-3.5 text-right">Thí nghiệm</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-t border-[#C99A43]/25">
                <td className="p-3.5 font-semibold text-[#243447]">{s.displayName}</td>
                <td className="p-3.5 text-center font-mono">Lớp {s.grade}</td>
                <td className="p-3.5 text-center font-mono">Cấp {s.level}</td>
                <td className="p-3.5 text-right font-mono font-bold text-[#426B57]">{s.xp}</td>
                <td className="p-3.5 text-right font-mono">{s.completedLessons}</td>
                <td className="p-3.5 text-right font-mono">{s.completedSimulations}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </AcademyCard>
    </div>
  );
}

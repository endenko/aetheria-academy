"use client";
import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { AcademyButton, AcademyCard, ParchmentPanel } from "@aetheria/ui";
import { Award, Check, Copy, Download, Search, UserCheck } from "lucide-react";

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
  const [query, setQuery] = useState("");
  const [gradeFilter, setGradeFilter] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/classrooms")
      .then((r) => r.json())
      .then((d) => {
        const list: StudentRow[] = d.students ?? [];
        setStudents(list);
        if (list.length > 0) setSelectedId(list[0].id);
      })
      .catch(() => {});
  }, []);

  const filtered = useMemo(
    () =>
      students.filter((s) => {
        if (gradeFilter && s.grade !== gradeFilter) return false;
        if (query && !s.displayName.toLowerCase().includes(query.toLowerCase())) return false;
        return true;
      }),
    [students, query, gradeFilter]
  );

  const selected = filtered.find((s) => s.id === selectedId) ?? filtered[0] ?? null;

  const getStatusLabel = (s: StudentRow) => {
    if (s.xp >= 300 || s.completedSimulations >= 4) return { text: "Xuất sắc Thực nghiệm", cls: "bg-[#426B57]/15 text-[#2E5240]" };
    if (s.xp >= 120 || s.completedLessons >= 2) return { text: "Đang tiến bộ tốt", cls: "bg-[#F6CD91]/50 text-[#6F4812]" };
    return { text: "Cần khích lệ thêm", cls: "bg-[#F3B8B8]/40 text-[#8C3B47]" };
  };

  const copyComment = (s: StudentRow) => {
    const comment = `Nhận xét học tập em ${s.displayName} (Lớp ${s.grade}): Hiện đạt Cấp ${s.level} (${s.xp} XP), đã hoàn thành ${s.completedLessons} bài học và ${s.completedSimulations} thí nghiệm tương tác trên Aetheria Academy. Khuyến khích tiếp tục tự thử nghiệm trên Xưởng STEM!`;
    navigator.clipboard?.writeText(comment).catch(() => {});
    setCopiedId(s.id);
    setTimeout(() => setCopiedId((cur) => (cur === s.id ? null : cur)), 2000);
  };

  const exportReport = () => {
    const csv = [
      "HoTen,KhoiLop,CapBac,XP,BaiHocHoanThanh,ThiNghiem",
      ...filtered.map((s) => `"${s.displayName}",${s.grade},${s.level},${s.xp},${s.completedLessons},${s.completedSimulations}`),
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
          <h1 className="font-serif text-3xl font-bold text-[#243447] mt-1">Quản Lý Tiến Độ &amp; Đánh Giá Học Sinh</h1>
        </div>
        <AcademyButton variant="secondary" onClick={exportReport}><Download className="w-4 h-4" /> Xuất báo cáo CSV</AcademyButton>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-[#74513C] absolute left-3 top-3" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên học sinh..."
            aria-label="Tìm học sinh"
            className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] pl-9 pr-4 py-2 text-sm"
          />
        </div>
        <select
          value={gradeFilter}
          onChange={(e) => setGradeFilter(Number(e.target.value))}
          aria-label="Lọc theo khối lớp"
          className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm"
        >
          <option value={0}>Mọi khối lớp (6–12)</option>
          {[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <AcademyCard className="lg:col-span-8 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#243447] text-[#FFF8E7]">
              <tr>
                <th className="p-3.5 text-left">Học sinh</th>
                <th className="p-3.5 text-center">Lớp</th>
                <th className="p-3.5 text-center">Đánh giá</th>
                <th className="p-3.5 text-right">XP</th>
                <th className="p-3.5 text-right">Bài / TN</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => {
                const badge = getStatusLabel(s);
                const isSel = selected?.id === s.id;
                return (
                  <tr
                    key={s.id}
                    onClick={() => setSelectedId(s.id)}
                    className={`border-t border-[#C99A43]/25 cursor-pointer transition-colors ${isSel ? "bg-[#F4E4C1]/65" : "hover:bg-[#FFF8E7]"}`}
                  >
                    <td className="p-3.5 font-semibold text-[#243447]">{s.displayName}</td>
                    <td className="p-3.5 text-center font-mono">Lớp {s.grade}</td>
                    <td className="p-3.5 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${badge.cls}`}>{badge.text}</span>
                    </td>
                    <td className="p-3.5 text-right font-mono font-bold text-[#426B57]">{s.xp}</td>
                    <td className="p-3.5 text-right font-mono">{s.completedLessons} / {s.completedSimulations}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </AcademyCard>

        <div className="lg:col-span-4">
          <ParchmentPanel title="Phiếu Hồ Sơ Học Sinh" subtitle="Bấm chọn một học sinh ở bảng bên cạnh.">
            {selected ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#243447] text-[#F6CD91] flex items-center justify-center font-serif font-bold text-lg">
                    {selected.displayName.slice(0, 1)}
                  </div>
                  <div>
                    <div className="font-serif font-bold text-lg text-[#243447]">{selected.displayName}</div>
                    <div className="text-xs font-mono text-[#74513C]">Lớp {selected.grade} · Học giả Cấp {selected.level}</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center font-mono">
                  <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-2.5">
                    <div className="text-lg font-bold text-[#426B57]">{selected.xp}</div>
                    <div className="text-[11px] text-[#74513C]">XP</div>
                  </div>
                  <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-2.5">
                    <div className="text-lg font-bold text-[#243447]">{selected.completedLessons}</div>
                    <div className="text-[11px] text-[#74513C]">Bài học</div>
                  </div>
                  <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-2.5">
                    <div className="text-lg font-bold text-[#8C3B47]">{selected.completedSimulations}</div>
                    <div className="text-[11px] text-[#74513C]">Thí nghiệm</div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/45 p-3 text-xs text-[#3B2D1F] space-y-1.5">
                  <div className="font-bold text-[#243447] flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-[#426B57]" /> Gợi ý nhận xét gửi phụ huynh:
                  </div>
                  <p className="leading-relaxed">
                    Em {selected.displayName} đạt cấp {selected.level} ({selected.xp} XP), đã thực hành {selected.completedSimulations} thí nghiệm tương tác.
                  </p>
                </div>

                <AcademyButton variant="gold" className="w-full" onClick={() => copyComment(selected)}>
                  {copiedId === selected.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedId === selected.id ? "✓ Đã chép lời nhận xét!" : "Sao chép nhận xét học tập"}
                </AcademyButton>
              </div>
            ) : (
              <div className="text-sm text-[#74513C] flex items-center gap-2">
                <Award className="w-4 h-4" /> Không có học sinh khớp bộ lọc.
              </div>
            )}
          </ParchmentPanel>
        </div>
      </div>
    </div>
  );
}

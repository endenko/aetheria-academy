"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SUBJECT_THEMES } from "@aetheria/design-system";
import type { SubjectId } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard, ParchmentPanel } from "@aetheria/ui";
import { AlertTriangle, BookOpen, Check, Copy, GraduationCap, Play, Presentation, Radio } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface ClassroomRow {
  id: string;
  name: string;
  grade: number;
  subject: string;
  inviteCode: string;
  memberIds: string[];
}

interface StudentTelemetryRow {
  id: string;
  displayName: string;
  grade: number;
  xp: number;
  completedLessons: number;
  completedSimulations: number;
}

const TEACHING_LESSON_PACKS = [
  {
    id: "pack-newton2",
    subject: "Vật lý 10",
    title: "Giáo án Thực nghiệm: Định luật II Newton",
    simSlug: "newton-second-law",
    assignmentTitle: "Thực hành xác định gia tốc theo lực và khối lượng (PHY02)",
    preQuestion: "Cùng đẩy lực 20 N, xe nặng gấp đôi (10 kg vs 5 kg) có gia tốc giảm một nửa không?",
  },
  {
    id: "pack-freefall",
    subject: "KHTN / Lý 10",
    title: "Giáo án Phản biện: Rơi Tự Do Trong Chân Không",
    simSlug: "free-fall",
    assignmentTitle: "So sánh bi sắt và lông vũ trong ống chân không (PHY04)",
    preQuestion: "Khi tắt không khí trong ống Newton, bi sắt nặng 5 kg có rơi nhanh hơn lông vũ?",
  },
  {
    id: "pack-ph",
    subject: "Hóa học 9–11",
    title: "Giáo án Thí nghiệm: Thang pH & Chất Chỉ Thị Màu",
    simSlug: "ph-scale",
    assignmentTitle: "Khảo sát độ pH chanh, sữa, xà phòng với 4 chất chỉ thị (CHE14)",
    preQuestion: "Pha loãng dung dịch axit pH = 2 thêm nước 10 lần thì pH tăng lên 3 hay 20?",
  },
  {
    id: "pack-stem",
    subject: "Dự án STEM",
    title: "Giáo án Xưởng Chế Tạo STEM (10 Bộ Kit)",
    simSlug: "stem-workshop",
    assignmentTitle: "Thiết kế Cầu giàn hoặc Tên lửa nước tối ưu hiệu suất",
    preQuestion: "Tại sao thêm các khung giàn tam giác Warren lại giảm mạnh độ võng cầu?",
  },
];

const CLASSROOM_MISCONCEPTIONS = [
  {
    title: "Lầm tưởng 1: Vật nặng luôn rơi nhanh hơn vật nhẹ mọi lúc",
    fixVi: "Bật ống chân không tại PHY04 để học sinh tự quan sát bi sắt và lông vũ chạm đáy cùng t.",
    simSlug: "free-fall",
  },
  {
    title: "Lầm tưởng 2: Lực tác dụng và phản lực triệt tiêu vì bằng nhau",
    fixVi: "Mở PHY03 minh họa F_AB đặt vào vật B còn F_BA đặt vào vật A — không đặt trên 1 vật.",
    simSlug: "newton-second-law",
  },
  {
    title: "Lầm tưởng 3: Chỉ cần đổ thật nhiều nước tên lửa nước sẽ bay cao",
    fixVi: "Mở Kit 2 Xưởng STEM chọn 'Thử lỗi: Đổ quá nhiều nước (78%)' so trực tiếp với 36%.",
    simSlug: "stem-workshop",
  },
  {
    title: "Lầm tưởng 4: Hệ số a trong Parabol bằng 0 vẫn là Parabol bẹt",
    fixVi: "Mở MAT09 bấm 'Thử trường hợp đặc biệt a = 0' để thấy y = bx + c biến thành đường thẳng.",
    simSlug: "quadratic-function",
  },
];

export default function TeacherDashboardPage() {
  const [classrooms, setClassrooms] = useState<ClassroomRow[]>([]);
  const [students, setStudents] = useState<StudentTelemetryRow[]>([]);
  const [studentsCount, setStudentsCount] = useState(0);
  const [assignmentsCount, setAssignmentsCount] = useState(0);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState(10);
  const [subject, setSubject] = useState("physics");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Quick Classroom Prediction Poll launcher
  const [pollClassId, setPollClassId] = useState("");
  const [pollQuestion, setPollQuestion] = useState("Nếu tăng khối lượng xe gấp đôi với lực không đổi, gia tốc sẽ thế nào?");
  const [pollOptionsText, setPollOptionsText] = useState("Tăng gấp đôi, Giữ nguyên, Giảm một nửa, Về 0");
  const [pollStatus, setPollStatus] = useState<string | null>(null);

  const load = () => {
    fetch("/api/classrooms")
      .then((r) => r.json())
      .then((d) => {
        const list: ClassroomRow[] = d.classrooms ?? [];
        setClassrooms(list);
        if (list.length > 0 && !pollClassId) setPollClassId(list[0].id);
        const stList: StudentTelemetryRow[] = d.students ?? [];
        setStudents(stList);
        setStudentsCount(stList.length);
        setAssignmentsCount((d.assignments ?? []).length);
      })
      .catch(() => {});
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const copyInviteCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode((cur) => (cur === code ? null : cur)), 2000);
  };

  const launchPoll = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetId = pollClassId || classrooms[0]?.id;
    if (!targetId || !pollQuestion.trim()) return;
    const options = pollOptionsText.split(",").map((s) => s.trim()).filter(Boolean);
    if (options.length < 2) return;
    const res = await fetch("/api/classrooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create_poll", classroomId: targetId, questionVi: pollQuestion, options }),
    });
    if (res.ok) {
      setPollStatus("✓ Đã phát câu hỏi dự đoán tới lớp học! Học sinh có thể bình chọn ngay trong mục Lớp học.");
    }
  };

  const chartData = students.slice(0, 6).map((s) => ({
    name: s.displayName.split(" ").slice(-1)[0],
    baiHoc: s.completedLessons,
    thiNghiem: s.completedSimulations,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="rounded-3xl observatory-night text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F6CD91] mb-1">
            <GraduationCap className="w-4 h-4" /> Trung tâm Giảng dạy &amp; Điều phối Lớp học
          </div>
          <h1 className="font-serif text-3xl font-bold">Bảng Điều Khiển Giáo Viên</h1>
          <p className="text-sm text-[#F4E4C1]/85 mt-1">
            Mở giáo án thực hành lên bảng chiếu 1 chạm, giao thí nghiệm mẫu, phát bình chọn dự đoán và theo dõi tiến độ từng học sinh.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/teacher/assignments"><AcademyButton variant="secondary">Giao bài tập</AcademyButton></Link>
          <Link href="/teacher/students"><AcademyButton variant="secondary">Quản lý học sinh</AcademyButton></Link>
          <Link href="/presentation"><AcademyButton variant="gold"><Presentation className="w-4 h-4" /> Trình chiếu lớp học →</AcademyButton></Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <AcademyCard className="p-5"><div className="text-xs text-[#74513C]">Lớp đang giảng dạy</div><div className="font-mono text-3xl font-bold text-[#243447] mt-1">{classrooms.length}</div></AcademyCard>
        <AcademyCard className="p-5"><div className="text-xs text-[#74513C]">Học sinh trong hệ thống</div><div className="font-mono text-3xl font-bold text-[#426B57] mt-1">{studentsCount}</div></AcademyCard>
        <AcademyCard className="p-5"><div className="text-xs text-[#74513C]">Bài tập đã giao</div><div className="font-mono text-3xl font-bold text-[#8C3B47] mt-1">{assignmentsCount}</div></AcademyCard>
      </div>

      {/* NEW: Ready-to-Teach Lesson Packs (1-Click Launch to Smartboard & Assignments) */}
      <ParchmentPanel
        title="Bộ Sưu Tập Giáo Án Thực Hành Nhanh (1 Chạm Lên Bảng)"
        subtitle="Chọn sẵn bài giảng trọng tâm — mở Smartboard đúng mô phỏng hoặc giao bài về nhà ngay."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TEACHING_LESSON_PACKS.map((pack) => (
            <AcademyCard key={pack.id} className="p-4 flex flex-col justify-between gap-3 academy-interactive-card">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F4E4C1] border border-[#C99A43]/60 px-2.5 py-0.5 text-[11px] font-bold text-[#243447]">
                  <BookOpen className="w-3 h-3" /> {pack.subject}
                </span>
                <h3 className="font-serif font-bold text-base text-[#243447] mt-1.5">{pack.title}</h3>
                <p className="text-xs text-[#5A4636] mt-1">
                  <strong>Câu hỏi gợi mở:</strong> {pack.preQuestion}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/presentation?sim=${encodeURIComponent(pack.simSlug)}`}>
                  <AcademyButton variant="gold"><Play className="w-3.5 h-3.5" /> Trình chiếu ngay</AcademyButton>
                </Link>
                <Link href={`/teacher/assignments?title=${encodeURIComponent(pack.assignmentTitle)}&slug=${encodeURIComponent(pack.simSlug)}&type=simulation`}>
                  <AcademyButton variant="secondary">Giao bài mẫu</AcademyButton>
                </Link>
              </div>
            </AcademyCard>
          ))}
        </div>
      </ParchmentPanel>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-5">
          <ParchmentPanel title="Tạo Lớp Học Mới">
            <form onSubmit={createClassroom} className="space-y-3">
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên lớp (vd: 11A2 — Dao động & Sóng)" className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2.5 text-sm" />
              <div className="grid grid-cols-2 gap-2">
                <select value={grade} onChange={(e) => setGrade(Number(e.target.value))} aria-label="Khối lớp" className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm">
                  {[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
                </select>
                <select value={subject} onChange={(e) => setSubject(e.target.value)} aria-label="Bộ môn" className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2.5 text-sm">
                  <option value="physics">Vật lý</option>
                  <option value="chemistry">Hóa học</option>
                  <option value="mathematics">Toán học</option>
                  <option value="biology">Sinh học</option>
                  <option value="astronomy">Thiên văn học</option>
                </select>
              </div>
              <AcademyButton type="submit" variant="primary" className="w-full">Tạo lớp &amp; Sinh mã mời</AcademyButton>
            </form>
          </ParchmentPanel>

          <ParchmentPanel title="Phát Bình chọn Dự đoán Trực tiếp" subtitle="Tổ chức câu hỏi dự đoán nhanh trước khi chạy mô phỏng trên lớp.">
            <form onSubmit={launchPoll} className="space-y-3">
              <select
                value={pollClassId}
                onChange={(e) => setPollClassId(e.target.value)}
                aria-label="Chọn lớp nhận bình chọn"
                className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm"
              >
                {classrooms.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.inviteCode})</option>)}
              </select>
              <input value={pollQuestion} onChange={(e) => setPollQuestion(e.target.value)} placeholder="Câu hỏi dự đoán..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2 text-sm" />
              <input value={pollOptionsText} onChange={(e) => setPollOptionsText(e.target.value)} placeholder="Các phương án (cách nhau dấu phẩy)" className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2 text-xs" />
              <AcademyButton type="submit" variant="gold" className="w-full">
                <Radio className="w-4 h-4" /> Mở bình chọn trực tiếp
              </AcademyButton>
              {pollStatus && <div className="rounded-xl bg-[#426B57]/15 border border-[#426B57] p-2.5 text-xs font-semibold text-[#2E5240]">{pollStatus}</div>}
            </form>
          </ParchmentPanel>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#243447]">Danh sách Lớp học ({classrooms.length})</h2>
            {classrooms.map((c) => {
              const subTheme = SUBJECT_THEMES[(c.subject as SubjectId) in SUBJECT_THEMES ? (c.subject as SubjectId) : "physics"];
              return (
                <AcademyCard key={c.id} className="relative overflow-hidden pl-6 pr-5 py-5 flex flex-wrap items-center justify-between gap-3">
                  <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-2.5" style={{ backgroundColor: subTheme.accentHex }} />
                  <div>
                    <div className="font-serif text-lg font-bold text-[#243447]">{c.name}</div>
                    <div className="text-xs font-mono text-[#74513C] mt-0.5">
                      Lớp {c.grade} · {subTheme.nameVi} · {c.memberIds.length} thành viên
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyInviteCode(c.inviteCode)}
                      aria-label={`Sao chép mã mời ${c.inviteCode}`}
                      className="inline-flex items-center gap-1.5 font-mono text-sm font-bold px-3 py-2 rounded-xl bg-[#243447] text-[#F6CD91] hover:bg-[#344963] cursor-pointer"
                    >
                      {copiedCode === c.inviteCode ? <Check className="w-3.5 h-3.5 text-[#B8D8B2]" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedCode === c.inviteCode ? "Đã chép!" : c.inviteCode}
                    </button>
                    <Link href="/presentation"><AcademyButton variant="secondary">Trình chiếu</AcademyButton></Link>
                  </div>
                </AcademyCard>
              );
            })}
          </div>

          {/* Classroom Activity Chart & Top Misconceptions Radar */}
          <AcademyCard className="p-5 space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#243447]">Biểu đồ Hoạt động Thực hành của Học sinh</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData.length ? chartData : [{ name: "Lớp", baiHoc: 0, thiNghiem: 0 }]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8D8B5" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="baiHoc" name="Bài học" fill="#243447" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="thiNghiem" name="Thí nghiệm" fill="#426B57" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </AcademyCard>

          <ParchmentPanel title="Radar Sai Lầm Phổ Biến Cần Giải Thích Trên Lớp" subtitle="Bấm mở thẳng thí nghiệm chứng minh ngược lại trực quan trước cả lớp.">
            <div className="space-y-2.5">
              {CLASSROOM_MISCONCEPTIONS.map((m) => (
                <div key={m.title} className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/50 p-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5 max-w-md">
                    <div className="text-xs font-bold text-[#8C3B47] flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {m.title}
                    </div>
                    <p className="text-xs text-[#4A433B]">{m.fixVi}</p>
                  </div>
                  <Link href={`/presentation?sim=${encodeURIComponent(m.simSlug)}`}>
                    <AcademyButton variant="secondary">Chiếu thí nghiệm →</AcademyButton>
                  </Link>
                </div>
              ))}
            </div>
          </ParchmentPanel>
        </div>
      </div>
    </div>
  );
}

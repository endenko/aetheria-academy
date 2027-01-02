"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AcademyButton, AcademyCard, ParchmentPanel } from "@aetheria/ui";

interface Classroom {
  id: string;
  name: string;
  teacherName: string;
  grade: number;
  subject: string;
  inviteCode: string;
  description: string;
  memberIds: string[];
}

interface Assignment {
  id: string;
  classroomId: string;
  title: string;
  type: "lesson" | "simulation" | "quiz";
  targetSlug: string;
  dueDate: string;
  instructions: string;
}

interface Poll {
  id: string;
  questionVi: string;
  options: string[];
  votes: Record<string, number>;
  revealed: boolean;
}

export default function ClassroomsPage() {
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [inviteCode, setInviteCode] = useState("AETH-10A1");
  const [msg, setMsg] = useState<string | null>(null);

  const load = () => {
    fetch("/api/classrooms")
      .then((r) => r.json())
      .then((d) => {
        setClassrooms(d.classrooms ?? []);
        setAssignments(d.assignments ?? []);
        setPolls(d.polls ?? []);
      })
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const joinClass = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/classrooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "join", inviteCode }),
    });
    const d = await res.json();
    setMsg(res.ok ? `Đã tham gia lớp "${d.classroom.name}"!` : d.error || "Mã mời không hợp lệ.");
    load();
  };

  const vote = async (pollId: string, optionIndex: number) => {
    await fetch("/api/classrooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "vote_poll", pollId, optionIndex }),
    });
    load();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Lớp Học Tương Tác Aetheria</h1>
          <p className="text-[#5A4636] mt-1">Tham gia lớp bằng mã mời của giáo viên, nhận bài tập thí nghiệm và gửi dự đoán bình chọn trực tiếp.</p>
        </div>
        <Link href="/teacher"><AcademyButton variant="secondary">Cổng Giáo viên →</AcademyButton></Link>
      </div>

      <ParchmentPanel title="Tham gia Lớp học bằng Mã mời">
        <form onSubmit={joinClass} className="flex flex-wrap gap-2">
          <input value={inviteCode} onChange={(e) => setInviteCode(e.target.value)} placeholder="Nhập mã mời (vd: AETH-10A1)" className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-4 py-2.5 font-mono text-sm uppercase" />
          <AcademyButton type="submit" variant="primary">Tham gia lớp</AcademyButton>
        </form>
        {msg && <p className="mt-2 text-sm font-semibold text-[#426B57]">{msg}</p>}
      </ParchmentPanel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-[#243447]">Lớp học của em ({classrooms.length})</h2>
          {classrooms.map((c) => (
            <AcademyCard key={c.id} className="p-5 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-[#74513C]">
                <span>Lớp {c.grade} · {c.subject}</span>
                <span className="px-2 py-0.5 rounded bg-[#F4E4C1] font-bold">Mã: {c.inviteCode}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#243447]">{c.name}</h3>
              <p className="text-sm text-[#4A433B]">Giáo viên: <strong>{c.teacherName}</strong> · {c.memberIds.length} học sinh</p>
            </AcademyCard>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-[#243447]">Bài tập được giao ({assignments.length})</h2>
          {assignments.map((a) => (
            <AcademyCard key={a.id} className="p-5 space-y-2">
              <div className="flex justify-between text-xs font-mono text-[#8C3B47]">
                <span>Loại: {a.type}</span>
                <span>Hạn nộp: {a.dueDate}</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#243447]">{a.title}</h3>
              <p className="text-sm text-[#4A433B]">{a.instructions}</p>
              <Link href={a.type === "simulation" ? `/simulations/${a.targetSlug}` : a.type === "quiz" ? `/quiz/${a.targetSlug}` : `/lessons/${a.targetSlug}`}>
                <AcademyButton variant="primary">Thực hiện bài tập →</AcademyButton>
              </Link>
            </AcademyCard>
          ))}
        </section>
      </div>

      {polls.length > 0 && (
        <ParchmentPanel title="Bình chọn Dự đoán Trực tiếp trên Lớp">
          <div className="space-y-4">
            {polls.map((poll) => {
              const totalVotes = Object.keys(poll.votes).length;
              return (
                <AcademyCard key={poll.id} className="p-5 space-y-3">
                  <h3 className="font-serif font-bold text-lg text-[#243447]">{poll.questionVi}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {poll.options.map((opt, idx) => {
                      const count = Object.values(poll.votes).filter((v) => v === idx).length;
                      const pct = totalVotes ? Math.round((count / totalVotes) * 100) : 0;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => vote(poll.id, idx)}
                          className="p-3 rounded-xl bg-[#FFF8E7] border border-[#C99A43] text-left text-sm font-semibold text-[#243447] hover:bg-[#F4E4C1] cursor-pointer space-y-1.5"
                        >
                          <div>{opt}</div>
                          {poll.revealed && (
                            <>
                              <div className="h-2 rounded-full bg-[#F4E4C1] overflow-hidden">
                                <div className="h-full bg-[#426B57]" style={{ width: `${pct}%` }} />
                              </div>
                              <div className="text-xs font-mono text-[#426B57]">
                                {count} phiếu ({pct}%)
                              </div>
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </AcademyCard>
              );
            })}
          </div>
        </ParchmentPanel>
      )}
    </div>
  );
}

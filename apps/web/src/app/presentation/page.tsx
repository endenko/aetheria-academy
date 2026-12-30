"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Newton2Sim } from "@/components/simulations/PhysicsSimulations";
import { AcademyButton, MathFormula } from "@aetheria/ui";
import { Eye, EyeOff, ArrowLeft, Plus } from "lucide-react";

interface Poll {
  id: string;
  questionVi: string;
  options: string[];
  votes: Record<string, number>;
  revealed: boolean;
}

export default function PresentationPage() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [question, setQuestion] = useState("Nếu tăng khối lượng xe từ 5 kg lên 10 kg với cùng lực 20 N, gia tốc đổi ra sao?");
  const [largeFormula, setLargeFormula] = useState(true);

  const load = () => {
    fetch("/api/classrooms")
      .then((r) => r.json())
      .then((d) => setPolls(d.polls ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const createPoll = async () => {
    await fetch("/api/classrooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_poll",
        questionVi: question,
        options: ["Tăng gấp đôi", "Giữ nguyên", "Giảm một nửa"],
      }),
    });
    load();
  };

  const toggleReveal = async (pollId: string) => {
    await fetch("/api/classrooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reveal_poll", pollId }),
    });
    load();
  };

  const activePoll = polls[0];

  return (
    <div className="min-h-screen bg-[#1B2838] text-[#FFF8E7] p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C99A43]/50 pb-4">
        <div className="flex items-center gap-3">
          <Link href="/teacher">
            <AcademyButton variant="secondary"><ArrowLeft className="w-4 h-4" /> Thoát Trình chiếu</AcademyButton>
          </Link>
          <div>
            <div className="text-xs font-mono text-[#F6CD91]">CHẾ ĐỘ TRÌNH CHIẾU BẢNG LỚP — AETHERIA PRESENTATION</div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold">Định luật II Newton — Thí nghiệm Đồng bộ Lớp học</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <AcademyButton variant="gold" onClick={() => setLargeFormula((v) => !v)}>
            {largeFormula ? "Thu nhỏ công thức" : "Phóng lớn công thức"}
          </AcademyButton>
          <span className="font-mono text-xs bg-[#FFF8E7]/10 px-3 py-2 rounded-xl border border-[#C99A43]/40">
            Mã lớp tham gia: <strong>AETH-10A1</strong>
          </span>
        </div>
      </div>

      {largeFormula && (
        <div className="rounded-2xl bg-[#FFF8E7] text-[#243447] border-2 border-[#C99A43] p-5 text-center">
          <MathFormula latex="F_{\text{net}} = m \cdot a \quad \Longleftrightarrow \quad a = \frac{F_{\text{net}}}{m}" displayMode className="text-2xl sm:text-3xl" />
        </div>
      )}

      <div className="rounded-3xl bg-[#FFF8E7] text-[#282622] p-5 border-2 border-[#C99A43]">
        <Newton2Sim />
      </div>

      {/* Live Classroom Poll Panel */}
      <div className="rounded-2xl bg-[#243447] border border-[#C99A43]/70 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-lg font-bold text-[#F6CD91]">Bình chọn Dự đoán Ẩn danh tại Lớp</h2>
          {activePoll && (
            <AcademyButton variant="gold" onClick={() => toggleReveal(activePoll.id)}>
              {activePoll.revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {activePoll.revealed ? "Ẩn kết quả lớp" : "Công bố phân bố đáp án"}
            </AcademyButton>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input value={question} onChange={(e) => setQuestion(e.target.value)} className="flex-1 rounded-xl bg-[#FFFDF7] text-[#243447] px-3.5 py-2 text-sm" />
          <AcademyButton variant="primary" onClick={createPoll}><Plus className="w-4 h-4" /> Phát câu hỏi dự đoán mới</AcademyButton>
        </div>

        {activePoll && (
          <div className="rounded-xl bg-[#1B2838] p-4 space-y-2">
            <div className="font-semibold text-base">{activePoll.questionVi}</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {activePoll.options.map((opt, idx) => {
                const count = Object.values(activePoll.votes).filter((v) => v === idx).length;
                return (
                  <div key={idx} className="rounded-xl bg-[#243447] border border-[#C99A43]/40 p-3 text-sm">
                    <div>{opt}</div>
                    {activePoll.revealed && <div className="font-mono text-[#F6CD91] font-bold mt-1">{count} lượt bình chọn</div>}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

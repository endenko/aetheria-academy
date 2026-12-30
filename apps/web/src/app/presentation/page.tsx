"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FreeFallSim, Newton1Sim, Newton2Sim, OhmLawSim, PendulumSim } from "@/components/simulations/PhysicsSimulations";
import { PhScaleSim } from "@/components/simulations/ChemistrySimulations";
import { PythagorasSim, QuadraticGraphSim } from "@/components/simulations/MathBioAstroSimulations";
import { AcademyButton, MathFormula } from "@aetheria/ui";
import { Eye, EyeOff, ArrowLeft, Plus } from "lucide-react";

interface Poll {
  id: string;
  questionVi: string;
  options: string[];
  votes: Record<string, number>;
  revealed: boolean;
}

const PRESENTATION_DECKS = [
  { slug: "newton-second-law", title: "Định luật II Newton", latex: "F_{\\text{net}} = m \\cdot a \\quad \\Longleftrightarrow \\quad a = \\frac{F_{\\text{net}}}{m}", defaultQ: "Nếu tăng khối lượng xe từ 5 kg lên 10 kg với cùng lực 20 N, gia tốc đổi ra sao?" },
  { slug: "newton-first-law", title: "Định luật I Newton", latex: "\\sum \\vec{F} = 0 \\implies \\vec{v} = \\text{const}", defaultQ: "Nếu mặt sàn không có ma sát, chiếc xe đang chuyển động sẽ ra sao?" },
  { slug: "free-fall", title: "Rơi tự do (Chân không)", latex: "v = v_0 + gt, \\quad s = v_0 t + \\frac{1}{2}gt^2", defaultQ: "Trong ống chân không, bi sắt và lông vũ thả cùng lúc thì vật nào chạm đất trước?" },
  { slug: "simple-pendulum", title: "Con lắc đơn", latex: "T = 2\\pi\\sqrt{\\frac{l}{g}}", defaultQ: "Để chu kỳ con lắc đơn tăng gấp đôi, cần tăng chiều dài dây lên mấy lần?" },
  { slug: "ohm-law", title: "Định luật Ohm & Mạch điện", latex: "I = \\frac{U}{R_{\\text{eq}}}, \\quad P = U \\cdot I", defaultQ: "Mắc thêm một điện trở song song vào mạch sẽ làm dòng mạch chính tăng hay giảm?" },
  { slug: "ph-scale", title: "Thang pH & Chỉ thị màu", latex: "\\text{pH} = -\\log_{10}[\\text{H}^+]", defaultQ: "Khi giảm pH từ 5 xuống 3, nồng độ ion H⁺ tăng lên bao nhiêu lần?" },
  { slug: "quadratic-function", title: "Hàm số bậc hai Parabol", latex: "y = ax^2 + bx + c \\quad (a \\neq 0)", defaultQ: "Khi hệ số a đổi từ dương sang âm, bề lõm parabol thay đổi như thế nào?" },
  { slug: "pythagorean-theorem", title: "Định lý Pythagoras", latex: "a^2 + b^2 = c^2", defaultQ: "Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm thì cạnh huyền dài bao nhiêu?" },
] as const;

export default function PresentationPage() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [activeSlug, setActiveSlug] = useState<string>("newton-second-law");
  const [question, setQuestion] = useState<string>(PRESENTATION_DECKS[0].defaultQ);
  const [largeFormula, setLargeFormula] = useState(true);

  const deck = PRESENTATION_DECKS.find((d) => d.slug === activeSlug) ?? PRESENTATION_DECKS[0];

  const load = () => {
    fetch("/api/classrooms")
      .then((r) => r.json())
      .then((d) => setPolls(d.polls ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
    const sp = new URLSearchParams(window.location.search);
    const reqSim = sp.get("sim");
    if (reqSim) {
      const matched = PRESENTATION_DECKS.find((d) => d.slug === reqSim);
      if (matched) {
        setActiveSlug(matched.slug);
        setQuestion(matched.defaultQ);
      }
    }
  }, []);

  const selectDeck = (slug: string) => {
    const matched = PRESENTATION_DECKS.find((d) => d.slug === slug);
    if (!matched) return;
    setActiveSlug(matched.slug);
    setQuestion(matched.defaultQ);
  };

  const createPoll = async () => {
    await fetch("/api/classrooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_poll",
        questionVi: question,
        options: ["Tăng / Lớn hơn", "Giữ nguyên / Bằng nhau", "Giảm / Nhỏ hơn"],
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

  const renderSim = () => {
    switch (deck.slug) {
      case "newton-first-law": return <Newton1Sim />;
      case "free-fall": return <FreeFallSim />;
      case "simple-pendulum": return <PendulumSim />;
      case "ohm-law": return <OhmLawSim />;
      case "ph-scale": return <PhScaleSim />;
      case "quadratic-function": return <QuadraticGraphSim />;
      case "pythagorean-theorem": return <PythagorasSim />;
      case "newton-second-law":
      default: return <Newton2Sim />;
    }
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
            <h1 className="font-serif text-xl sm:text-2xl font-bold">{deck.title} — Thí nghiệm Đồng bộ Lớp học</h1>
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

      {/* Quick Classroom Simulation Switcher */}
      <div className="flex flex-wrap gap-1.5">
        {PRESENTATION_DECKS.map((d) => (
          <button
            key={d.slug}
            type="button"
            onClick={() => selectDeck(d.slug)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
              deck.slug === d.slug
                ? "bg-[#C99A43] text-[#243447] border-[#FFF8E7]"
                : "bg-[#243447] text-[#F4E4C1] border-[#C99A43]/40 hover:bg-[#2F4660]"
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>

      {largeFormula && (
        <div className="rounded-2xl bg-[#FFF8E7] text-[#243447] border-2 border-[#C99A43] p-5 text-center">
          <MathFormula latex={deck.latex} displayMode className="text-2xl sm:text-3xl" />
        </div>
      )}

      <div className="rounded-3xl bg-[#FFF8E7] text-[#282622] p-5 border-2 border-[#C99A43]">
        {renderSim()}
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

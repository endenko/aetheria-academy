"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FreeFallSim, Newton1Sim, Newton2Sim, OhmLawSim, PendulumSim } from "@/components/simulations/PhysicsSimulations";
import { PhScaleSim } from "@/components/simulations/ChemistrySimulations";
import { PythagorasSim, QuadraticGraphSim } from "@/components/simulations/MathBioAstroSimulations";
import { StemWorkshopStudio } from "@/components/StemWorkshopStudio";
import { AcademyButton, MathFormula } from "@aetheria/ui";
import {
  ArrowLeft,
  Clock,
  Eraser,
  Eye,
  EyeOff,
  Lock,
  Maximize2,
  Pause,
  PenTool,
  Play,
  Plus,
  RotateCcw,
  Unlock,
} from "lucide-react";

interface Poll {
  id: string;
  questionVi: string;
  options: string[];
  votes: Record<string, number>;
  revealed: boolean;
}

interface DrawStroke {
  color: string;
  points: Array<[number, number]>;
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
  { slug: "stem-workshop", title: "Xưởng STEM (10 Bộ Kit)", latex: "\\sigma = \\frac{M}{W_z}, \\quad F_A = d \\cdot V, \\quad F_1 d_1 = F_2 d_2", defaultQ: "Vì sao đổ quá 75% thể tích nước lại làm tên lửa nước bay THẤP hơn đổ 36%?" },
] as const;

const PEN_COLORS = [
  { hex: "#D97706", label: "Vàng hổ phách" },
  { hex: "#DC2626", label: "Đỏ nhấn" },
  { hex: "#2563EB", label: "Xanh dương" },
  { hex: "#16A34A", label: "Xanh lá" },
];

export default function PresentationPage() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [activeSlug, setActiveSlug] = useState<string>("newton-second-law");
  const [question, setQuestion] = useState<string>(PRESENTATION_DECKS[0].defaultQ);
  const [largeFormula, setLargeFormula] = useState(true);
  const [predictionFreeze, setPredictionFreeze] = useState(false);

  // Classroom Discussion Countdown Timer
  const [timerPresetSec, setTimerPresetSec] = useState(60);
  const [timerRemainingSec, setTimerRemainingSec] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Interactive Chalkboard Annotation Canvas over stage
  const [drawEnabled, setDrawEnabled] = useState(false);
  const [penColor, setPenColor] = useState(PEN_COLORS[1].hex);
  const [strokes, setStrokes] = useState<DrawStroke[]>([]);
  const isDrawingRef = useRef(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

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

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerRemainingSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const selectDeck = (slug: string) => {
    const matched = PRESENTATION_DECKS.find((d) => d.slug === slug);
    if (!matched) return;
    setActiveSlug(matched.slug);
    setQuestion(matched.defaultQ);
    setStrokes([]);
  };

  const setTimerDuration = (sec: number) => {
    setTimerRunning(false);
    setTimerPresetSec(sec);
    setTimerRemainingSec(sec);
  };

  const getRelCoords = (e: React.PointerEvent<SVGSVGElement>): [number, number] | null => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return [
      Number((((e.clientX - rect.left) / rect.width) * 1000).toFixed(1)),
      Number((((e.clientY - rect.top) / rect.height) * 500).toFixed(1)),
    ];
  };

  const handleDrawDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawEnabled) return;
    const pt = getRelCoords(e);
    if (!pt) return;
    isDrawingRef.current = true;
    setStrokes((prev) => [...prev, { color: penColor, points: [pt] }]);
  };

  const handleDrawMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawEnabled || !isDrawingRef.current) return;
    const pt = getRelCoords(e);
    if (!pt) return;
    setStrokes((prev) => {
      if (prev.length === 0) return prev;
      const copy = [...prev];
      const last = copy[copy.length - 1];
      copy[copy.length - 1] = { ...last, points: [...last.points, pt] };
      return copy;
    });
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
      case "stem-workshop": return <StemWorkshopStudio />;
      case "newton-second-law":
      default: return <Newton2Sim />;
    }
  };

  const activePoll = polls[0];
  const mins = String(Math.floor(timerRemainingSec / 60)).padStart(2, "0");
  const secs = String(timerRemainingSec % 60).padStart(2, "0");

  return (
    <div ref={containerRef} className="min-h-screen bg-[#1B2838] text-[#FFF8E7] p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C99A43]/50 pb-4">
        <div className="flex items-center gap-3">
          <Link href="/teacher">
            <AcademyButton variant="secondary"><ArrowLeft className="w-4 h-4" /> Thoát Trình chiếu</AcademyButton>
          </Link>
          <div>
            <div className="text-xs font-mono text-[#F6CD91]">CHẾ ĐỘ TRÌNH CHIẾU BẢNG LỚP — SMARTBOARD STUDIO</div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold">{deck.title} — Giảng dạy Tương tác Lớp học</h1>
          </div>
        </div>

        {/* Classroom Teacher Live Toolbar: Countdown Timer, Freeze Answer, Draw Pen, Fullscreen */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-xl bg-[#243447] border border-[#C99A43]/55 px-2.5 py-1.5">
            <Clock className={`w-4 h-4 ${timerRemainingSec <= 10 ? "text-[#FCA5A5]" : "text-[#F6CD91]"}`} />
            <span className={`font-mono font-bold text-sm px-1 ${timerRemainingSec <= 10 ? "text-[#FCA5A5]" : "text-[#FFF8E7]"}`}>
              {mins}:{secs}
            </span>
            {[30, 60, 180].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setTimerDuration(s)}
                className={`px-1.5 py-0.5 rounded text-[11px] font-mono cursor-pointer ${
                  timerPresetSec === s ? "bg-[#C99A43] text-[#243447] font-bold" : "text-[#F4E4C1] hover:bg-[#FFF8E7]/10"
                }`}
              >
                {s >= 60 ? `${s / 60}p` : `${s}s`}
              </button>
            ))}
            <button
              type="button"
              aria-label={timerRunning ? "Tạm dừng đồng hồ" : "Bắt đầu đếm giờ thảo luận"}
              onClick={() => setTimerRunning((r) => !r)}
              className="p-1 rounded bg-[#426B57] text-[#FFF8E7] cursor-pointer"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              aria-label="Đặt lại đồng hồ"
              onClick={() => { setTimerRunning(false); setTimerRemainingSec(timerPresetSec); }}
              className="p-1 rounded bg-[#FFF8E7]/15 text-[#FFF8E7] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPredictionFreeze((f) => !f)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              predictionFreeze ? "bg-[#8C3B47] text-[#FFF8E7] border-[#F3B8B8]" : "bg-[#243447] text-[#F4E4C1] border-[#C99A43]/50"
            }`}
          >
            {predictionFreeze ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            {predictionFreeze ? "Đang ẩn công thức (Dự đoán)" : "Ẩn công thức để Dự đoán"}
          </button>

          <button
            type="button"
            onClick={() => setDrawEnabled((d) => !d)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              drawEnabled ? "bg-[#C99A43] text-[#243447] border-[#FFF8E7]" : "bg-[#243447] text-[#F4E4C1] border-[#C99A43]/50"
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            {drawEnabled ? "Đang bật Bút Bảng" : "Vẽ chú thích lên Bảng"}
          </button>

          <AcademyButton
            variant="secondary"
            onClick={() => {
              if (!document.fullscreenElement) containerRef.current?.requestFullscreen?.().catch(() => {});
              else document.exitFullscreen?.().catch(() => {});
            }}
          >
            <Maximize2 className="w-4 h-4" /> Toàn màn hình
          </AcademyButton>
        </div>
      </div>

      {/* Draw Pen Palette Sub-bar */}
      {drawEnabled && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#243447] border border-[#C99A43] px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-[#F6CD91]">Chế độ Vẽ Chú Thích Trực Tiếp — Kéo chuột ngay trên vùng thí nghiệm:</span>
            {PEN_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                aria-label={`Chọn bút ${c.label}`}
                onClick={() => setPenColor(c.hex)}
                className={`w-6 h-6 rounded-full border-2 cursor-pointer ${penColor === c.hex ? "border-white scale-110" : "border-transparent opacity-75"}`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <AcademyButton variant="secondary" onClick={() => setStrokes([])}>
              <Eraser className="w-3.5 h-3.5" /> Xóa hết nét vẽ
            </AcademyButton>
            <AcademyButton variant="gold" onClick={() => setDrawEnabled(false)}>
              Tắt bút để bấm mô phỏng
            </AcademyButton>
          </div>
        </div>
      )}

      {/* Quick Classroom Simulation & STEM Studio Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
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
        <button
          type="button"
          onClick={() => setLargeFormula((v) => !v)}
          className="text-xs underline text-[#F6CD91] cursor-pointer"
        >
          {largeFormula ? "Thu gọn thanh công thức" : "Hiện thanh công thức lớn"}
        </button>
      </div>

      {largeFormula && (
        <div className="rounded-2xl bg-[#FFF8E7] text-[#243447] border-2 border-[#C99A43] p-5 text-center">
          {predictionFreeze ? (
            <div className="space-y-2 py-1">
              <div className="font-serif text-xl sm:text-2xl font-bold text-[#8C3B47]">
                Đang Che Công Thức — Chờ Học Sinh Thảo Luận &amp; Dự Đoán Kết Quả!
              </div>
              <AcademyButton variant="gold" onClick={() => setPredictionFreeze(false)}>
                <Unlock className="w-4 h-4" /> Mở khóa &amp; Đối chiếu Công thức ngay
              </AcademyButton>
            </div>
          ) : (
            <MathFormula latex={deck.latex} displayMode className="text-2xl sm:text-3xl" />
          )}
        </div>
      )}

      {/* Stage + Toggleable Chalkboard SVG Annotation Layer */}
      <div ref={stageRef} className="relative rounded-3xl bg-[#FFF8E7] text-[#282622] p-5 border-2 border-[#C99A43]">
        {renderSim()}

        {(drawEnabled || strokes.length > 0) && (
          <svg
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
            onPointerDown={handleDrawDown}
            onPointerMove={handleDrawMove}
            onPointerUp={() => { isDrawingRef.current = false; }}
            onPointerLeave={() => { isDrawingRef.current = false; }}
            className={`absolute inset-0 w-full h-full rounded-3xl ${
              drawEnabled ? "pointer-events-auto cursor-crosshair bg-[#243447]/5" : "pointer-events-none"
            }`}
            aria-label="Lớp vẽ chú thích giảng dạy"
          >
            {strokes.map((st, idx) => (
              <polyline
                key={idx}
                points={st.points.map(([x, y]) => `${x},${y}`).join(" ")}
                fill="none"
                stroke={st.color}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </svg>
        )}
      </div>

      {/* Live Classroom Poll Panel with Percentage Bars */}
      <div className="rounded-2xl bg-[#243447] border border-[#C99A43]/70 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#F6CD91]">Bình chọn Dự đoán Ẩn danh tại Lớp</h2>
            <p className="text-xs text-[#F4E4C1]/80">Mã tham gia nhanh cho học sinh tại /classrooms: <strong className="font-mono text-[#F6CD91]">AETH-10A1</strong></p>
          </div>
          {activePoll && (
            <AcademyButton variant="gold" onClick={() => toggleReveal(activePoll.id)}>
              {activePoll.revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {activePoll.revealed ? "Ẩn kết quả lớp" : "Công bố phân bố đáp án"}
            </AcademyButton>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input value={question} onChange={(e) => setQuestion(e.target.value)} aria-label="Câu hỏi dự đoán trình chiếu" className="flex-1 rounded-xl bg-[#FFFDF7] text-[#243447] px-3.5 py-2 text-sm" />
          <AcademyButton variant="primary" onClick={createPoll}><Plus className="w-4 h-4" /> Phát câu hỏi dự đoán mới</AcademyButton>
        </div>

        {activePoll && (
          <div className="rounded-xl bg-[#1B2838] p-4 space-y-3">
            <div className="font-semibold text-base">{activePoll.questionVi}</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {activePoll.options.map((opt, idx) => {
                const total = Math.max(1, Object.keys(activePoll.votes).length);
                const count = Object.values(activePoll.votes).filter((v) => v === idx).length;
                const pct = Math.round((count / total) * 100);
                return (
                  <div key={idx} className="rounded-xl bg-[#243447] border border-[#C99A43]/40 p-3 text-sm space-y-1.5">
                    <div className="font-medium">{opt}</div>
                    {activePoll.revealed && (
                      <>
                        <div className="h-2 rounded-full bg-[#1B2838] overflow-hidden">
                          <div className="h-full bg-[#C99A43]" style={{ width: `${Object.keys(activePoll.votes).length ? pct : 0}%` }} />
                        </div>
                        <div className="font-mono text-xs text-[#F6CD91] font-bold">
                          {count} lượt bình chọn ({Object.keys(activePoll.votes).length ? pct : 0}%)
                        </div>
                      </>
                    )}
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

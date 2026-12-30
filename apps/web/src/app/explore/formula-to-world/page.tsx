"use client";
import React, { useEffect, useMemo, useState } from "react";
import { parseFormulaToWorld, getFormulaBySlug } from "@aetheria/formula-engine";
import { AcademyButton, AcademyCard, MathFormula, ParameterSlider, ParchmentPanel } from "@aetheria/ui";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Play, Pause, RotateCcw, Sparkles, Wand2 } from "lucide-react";
import {
  FreeFallSim,
  Newton2Sim,
  OhmLawSim,
  ParametricPhysicsSim,
  PendulumSim,
} from "@/components/simulations/PhysicsSimulations";
import { AstronomyObservatorySim, QuadraticGraphSim } from "@/components/simulations/MathBioAstroSimulations";

const SAMPLE_FORMULAS = [
  { label: "s = v0*t + 0.5*a*t^2", title: "Chuyển động biến đổi đều", slug: "accelerated-motion" },
  { label: "F = m * a", title: "Định luật II Newton", slug: "newton-second-law" },
  { label: "T = 2*pi*sqrt(l/g)", title: "Con lắc đơn", slug: "pendulum-period" },
  { label: "U = I * R", title: "Định luật Ohm", slug: "ohm-law" },
  { label: "y = a*x^2 + b*x + c", title: "Parabol bậc hai", slug: "quadratic-function" },
  { label: "E_k = 0.5*m*v^2", title: "Động năng", slug: "kinetic-energy" },
  { label: "P*V = n*R*T", title: "Khí lý tưởng", slug: "ideal-gas-law" },
  { label: "F = G*m1*m2/r^2", title: "Hấp dẫn & Quỹ đạo", slug: "universal-gravitation" },
  { label: "s = 0.5*g*t^2", title: "Rơi tự do", slug: "free-fall-distance" },
];

const ARCHETYPE_HINTS: Record<string, string> = {
  "kinematics-road":
    "Khi v₀ = 6 m/s và a = −2 m/s², vận tốc về 0 tại t = −v₀/a = 3 s (lúc đó s = 9 m), sau t = 3 s xe đổi chiều chạy ngược lại!",
  "newton-cart":
    "Từ a = F/m ⇒ m = F/a = 20 / 2 = 10 kg. Tăng khối lượng gấp đôi (từ 5 kg lên 10 kg) làm gia tốc giảm đúng một nửa!",
  pendulum:
    "Chu kỳ T = 2π√(l/g) tỉ lệ nghịch với √g. Trên Mặt Trăng g = 1.62 m/s² nhỏ hơn ~6 lần nên T tăng √6 ≈ 2.45 lần (dao động chậm hơn rõ rệt).",
  circuit:
    "Giữ U = 12 V và tăng R gấp đôi ⇒ dòng điện I = U/R giảm một nửa, công suất P = U²/R cũng giảm một nửa nên đèn tối hơn rõ rệt!",
  parabola:
    "Khi kéo a = 0, số hạng bậc hai biến mất: y = bx + c trở thành một đường thẳng tuyến tính (không còn đỉnh parabol)!",
  "energy-ramp":
    "Động năng W_đ = ½mv² tỉ lệ thuận với bình phương vận tốc v² ⇒ vận tốc tăng gấp 3 lần thì động năng tăng 3² = 9 lần!",
  "gas-piston":
    "Theo định luật Boyle (PV = nRT = const khi T không đổi): nén thể tích V giảm một nửa thì áp suất P tăng gấp đôi!",
  orbit:
    "Theo định luật vạn vật hấp dẫn F = G·m₁m₂/r²: tăng khoảng cách r gấp đôi làm lực hấp dẫn giảm đi 2² = 4 lần!",
  "free-fall":
    "Với s = ½gt² và g = 9.8 m/s², sau t = 2 s vật rơi tự do được s = 0.5 × 9.8 × 4 = 19.6 m!",
  "wave-string":
    "Bước sóng λ = v/f tỉ lệ nghịch với tần số f khi tốc độ truyền sóng v không đổi.",
};

function KinematicsRoadWorld() {
  const [v0, setV0] = useState(4);
  const [a, setA] = useState(2);
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!document.hidden && running) {
        const dt = (now - last) / 1000;
        setT((prev) => (prev + dt > 8 ? 0 : prev + dt));
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const currentV = v0 + a * t;
  const currentS = v0 * t + 0.5 * a * t * t;
  const carX = Math.max(24, Math.min(540, 120 + currentS * 3.8));

  const graphData = useMemo(
    () =>
      Array.from({ length: 17 }).map((_, i) => {
        const ti = i * 0.5;
        return {
          t: ti,
          s: Number((v0 * ti + 0.5 * a * ti * ti).toFixed(2)),
          v: Number((v0 + a * ti).toFixed(2)),
        };
      }),
    [v0, a]
  );

  const motionDescription =
    Math.abs(a) < 1e-6
      ? "a = 0: Chiếc xe chuyển động thẳng đều với vận tốc không đổi v = v₀!"
      : a > 0
      ? `a = +${a} m/s²: Chiếc xe tăng tốc ngày càng nhanh theo chiều dương.`
      : v0 > 0
      ? `a = ${a} m/s² < 0: Xe giảm tốc, dừng lại tại t = ${(v0 / Math.abs(a)).toFixed(2)} s rồi đổi chiều chạy ngược lại!`
      : `a = ${a} m/s² < 0: Xe tăng tốc theo chiều âm.`;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border-2 border-[#C99A43]/70 bg-gradient-to-b from-[#DCEEF7] via-[#FFF8E7] to-[#74513C] overflow-hidden">
        <svg viewBox="0 0 640 200" className="w-full h-auto block" role="img" aria-label="Thế giới chuyển động tạo từ công thức">
          <g transform="translate(490, 14)">
            <rect x="0" y="0" width="136" height="54" rx="12" fill="#243447" stroke="#C99A43" strokeWidth="2" />
            <text x="12" y="22" fill="#F6CD91" fontSize="12" fontFamily="monospace" fontWeight="bold">
              t = {t.toFixed(2)} s
            </text>
            <text x="12" y="42" fill="#FFF8E7" fontSize="12" fontFamily="monospace">
              s = {currentS.toFixed(1)} m
            </text>
          </g>

          <rect x="0" y="138" width="640" height="62" fill="#5B4636" />
          <line x1="0" y1="138" x2="640" y2="138" stroke="#243447" strokeWidth="3" />
          <line x1="0" y1="168" x2="640" y2="168" stroke="#F6CD91" strokeWidth="2" strokeDasharray="16 12" />
          <line x1="120" y1="110" x2="120" y2="195" stroke="#8C3B47" strokeWidth="2" strokeDasharray="4 3" />
          <text x="124" y="122" fontSize="11" fill="#8C3B47" fontWeight="bold">x = 0 m</text>

          <g transform={`translate(${carX}, 94)`}>
            <rect x="0" y="14" width="76" height="24" rx="8" fill="#426B57" stroke="#243447" strokeWidth="2.2" />
            <path d="M 14 14 L 24 0 L 54 0 L 64 14 Z" fill="#A9D9EE" stroke="#243447" strokeWidth="2" />
            <circle cx="18" cy="40" r="8" fill="#243447" stroke="#C99A43" strokeWidth="2.5" />
            <circle cx="58" cy="40" r="8" fill="#243447" stroke="#C99A43" strokeWidth="2.5" />
            <line x1="38" y1="-10" x2={38 + Math.max(-55, Math.min(55, currentV * 3.5))} y2="-10" stroke="#8C3B47" strokeWidth="3.5" />
            <text x="6" y="-18" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#243447">
              v = {currentV.toFixed(1)} m/s
            </text>
          </g>
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <AcademyButton variant="primary" onClick={() => setRunning((r) => !r)}>
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? "Tạm dừng" : "Chạy hoạt ảnh"}
          </AcademyButton>
          <AcademyButton variant="secondary" onClick={() => setT(0)}>
            <RotateCcw className="w-4 h-4" /> Chạy lại từ t = 0
          </AcademyButton>
          <AcademyButton variant="ghost" onClick={() => { setV0(6); setA(-2); setT(0); }}>Thử a âm (Đổi chiều)</AcademyButton>
          <AcademyButton variant="ghost" onClick={() => { setV0(6); setA(0); setT(0); }}>Thử a = 0 (Đều)</AcademyButton>
        </div>
        <span className="text-sm font-semibold text-[#8C3B47]">{motionDescription}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
        <div className="lg:col-span-5 space-y-3">
          <ParameterSlider label="Vận tốc ban đầu" symbol="v₀" value={v0} min={-12} max={15} step={0.5} unit="m/s" onChange={setV0} />
          <ParameterSlider label="Gia tốc" symbol="a" value={a} min={-6} max={8} step={0.5} unit="m/s²" onChange={setA} />
          <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3 text-xs font-mono">
            <div className="font-bold text-[#243447] mb-1">Bảng tọa độ theo từng giây:</div>
            <div className="grid grid-cols-4 gap-1 text-center">
              <span className="font-bold">t (s)</span><span className="font-bold">0</span><span className="font-bold">2</span><span className="font-bold">4</span>
              <span>s (m)</span>
              <span>0</span>
              <span>{(v0 * 2 + 2 * a).toFixed(1)}</span>
              <span>{(v0 * 4 + 8 * a).toFixed(1)}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-[#FFF8E7] border border-[#C99A43]/45 p-4">
          <div className="font-serif font-bold text-sm text-[#243447] mb-2">Đồ thị tọa độ s(t) cập nhật theo thời gian thực</div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={graphData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8D8B5" />
                <XAxis dataKey="t" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="s" name="Tọa độ s (m)" stroke="#426B57" strokeWidth={3} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FormulaToWorldPage() {
  const [input, setInput] = useState("s = v0*t + 0.5*a*t^2");
  const [worldKey, setWorldKey] = useState(0);
  const [answerText, setAnswerText] = useState("");
  const [checkedAnswer, setCheckedAnswer] = useState<string | null>(null);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const slug = sp.get("formula");
    if (slug) {
      const preset = SAMPLE_FORMULAS.find((s) => s.slug === slug);
      if (preset) {
        setInput(preset.label);
      } else {
        const found = getFormulaBySlug(slug);
        if (found) setInput(found.nameVi);
      }
    }
  }, []);

  const match = useMemo(() => parseFormulaToWorld(input), [input]);

  const renderGeneratedWorld = () => {
    if (!match) return null;
    switch (match.archetype) {
      case "kinematics-road":
        return <KinematicsRoadWorld key={worldKey} />;
      case "newton-cart":
        return <Newton2Sim key={worldKey} />;
      case "pendulum":
        return <PendulumSim key={worldKey} />;
      case "circuit":
        return <OhmLawSim key={worldKey} />;
      case "parabola":
        return <QuadraticGraphSim key={worldKey} />;
      case "free-fall":
        return <FreeFallSim key={worldKey} />;
      case "energy-ramp":
        return <ParametricPhysicsSim key={worldKey} slug="energy-conservation" />;
      case "gas-piston":
        return <ParametricPhysicsSim key={worldKey} slug="ideal-gas-law" />;
      case "orbit":
        return <AstronomyObservatorySim key={worldKey} slug="orbital-mechanics-sandbox" />;
      case "wave-string":
      default:
        return <ParametricPhysicsSim key={worldKey} slug="mechanical-waves" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="rounded-3xl bg-[#243447] text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F6CD91]">
          <Wand2 className="w-4 h-4" /> TÍNH NĂNG TRỌNG TÂM — FORMULA TO WORLD
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold">Biến Công Thức Thành Thế Giới Sống Động</h1>
        <p className="text-sm sm:text-base text-[#F4E4C1]/90 max-w-3xl">
          Nhập một công thức khoa học thuộc thư viện Aetheria (như <code className="font-mono text-[#F6CD91]">s = v0*t + 0.5*a*t^2</code>, <code className="font-mono text-[#F6CD91]">T = 2*pi*sqrt(l/g)</code>, hay <code className="font-mono text-[#F6CD91]">U = I*R</code>) để lập tức dựng nên thế giới mô phỏng tương ứng với thanh trượt, đồ thị và bảng kết quả sống động!
        </p>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setCheckedAnswer(null);
            }}
            aria-label="Nhập công thức khoa học"
            placeholder="Nhập công thức: s = v0*t + 0.5*a*t^2"
            className="flex-1 rounded-xl border-2 border-[#C99A43] bg-[#FFFDF7] text-[#243447] px-4 py-3 font-mono text-base font-semibold"
          />
          <AcademyButton variant="gold" size="lg" onClick={() => setWorldKey((k) => k + 1)}>
            <Sparkles className="w-5 h-5" /> Khởi tạo Thế giới
          </AcademyButton>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_FORMULAS.map((sf) => (
            <button
              key={sf.label}
              type="button"
              onClick={() => {
                setInput(sf.label);
                setCheckedAnswer(null);
                setWorldKey((k) => k + 1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
                input.trim() === sf.label
                  ? "bg-[#C99A43] text-[#243447] font-bold"
                  : "bg-[#FFF8E7]/12 hover:bg-[#C99A43] hover:text-[#243447]"
              }`}
            >
              {sf.label}
            </button>
          ))}
        </div>
      </div>

      {match ? (
        <div className="space-y-6">
          <AcademyCard className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-mono font-bold text-[#426B57]">ĐÃ NHẬN DIỆN CÔNG THỨC: {match.formula.nameVi}</div>
                <h2 className="font-serif text-2xl font-bold text-[#243447]">{match.worldTitleVi}</h2>
              </div>
              <MathFormula latex={match.formula.latex} className="text-lg" />
            </div>

            <div className="flex flex-wrap gap-2">
              {match.worldElementsVi.map((el) => (
                <span key={el} className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F4E4C1] text-[#243447] border border-[#C99A43]/50">
                  ✦ {el}
                </span>
              ))}
            </div>

            {/* Authentic Matched Interactive World */}
            {renderGeneratedWorld()}
          </AcademyCard>

          <ParchmentPanel title="Câu hỏi vận dụng ngay tại Thế giới Công thức">
            <p className="text-sm font-semibold text-[#243447] mb-2">{match.applicationQuestionVi}</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                placeholder="Nhập câu trả lời hoặc suy luận của em..."
                className="flex-1 rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2 text-sm"
              />
              <AcademyButton
                variant="primary"
                onClick={() =>
                  setCheckedAnswer(
                    `Gợi ý xác thực (${match.formula.nameVi}): ${ARCHETYPE_HINTS[match.archetype] ?? match.formula.explanationVi}`
                  )
                }
              >
                Kiểm tra suy luận
              </AcademyButton>
            </div>
            {checkedAnswer && <p className="mt-2 text-sm text-[#2E5240] font-medium">{checkedAnswer}</p>}
          </ParchmentPanel>
        </div>
      ) : (
        <AcademyCard className="p-6 text-center space-y-2">
          <p className="font-semibold text-[#8C3B47]">
            Công thức chưa khớp mẫu hỗ trợ trực tiếp. Hãy chọn một trong các công thức gợi ý phía trên như s = v0*t + 0.5*a*t^2, T = 2*pi*sqrt(l/g) hoặc U = I*R!
          </p>
        </AcademyCard>
      )}
    </div>
  );
}

"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { GradeLevel, SubjectId, TutorMessage } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard, CharacterAvatar, ParameterSlider } from "@aetheria/ui";
import { BookmarkPlus, Send } from "lucide-react";

const PROMPTS_BY_SUBJECT: Record<string, string[]> = {
  physics: [
    "Tại sao em tăng khối lượng mà chiếc xe lại chạy chậm hơn?",
    "Tại sao tăng khối lượng quả nặng con lắc đơn góc nhỏ không làm đổi chu kỳ?",
    "Trong chân không rơi tự do vật nặng hay nhẹ chạm đất trước?",
    "Tính định luật Ohm cho mạch điện mắc nối tiếp và song song",
  ],
  chemistry: [
    "Giải thích cách hoạt động của thang pH và chất chỉ thị màu",
    "Vì sao giảm 1 đơn vị pH lại làm nồng độ ion H⁺ tăng gấp 10 lần?",
    "Quy tắc bảo toàn nguyên tử khi cân bằng phương trình hóa học",
    "Tính khối lượng mol của phân tử nước H₂O",
  ],
  mathematics: [
    "Hệ số a, b, c trong parabol y = ax² + bx + c có ý nghĩa gì?",
    "Điều gì xảy ra với parabol khi hệ số a = 0?",
    "Giải thích định lý Pythagoras qua 3 hình vuông gắn trên cạnh",
  ],
  biology: [
    "Phép lai Mendel Aa × Aa và cấu tạo lục lạp quang hợp",
    "Sự khác biệt lớn nhất giữa tế bào động vật và tế bào thực vật",
    "Tại sao ti thể được ví như nhà máy phát điện của tế bào?",
  ],
  astronomy: [
    "Các pha Mặt Trăng hình thành như thế nào trong 29.5 ngày?",
    "Nguyên nhân sinh ra bốn mùa trên Trái Đất là gì?",
    "Tỉ số vận tốc quỹ đạo nào giúp hành tinh bay theo quỹ đạo tròn ổn định?",
  ],
};

export default function TutorPage() {
  const [grade, setGrade] = useState<GradeLevel>(10);
  const [subject, setSubject] = useState<SubjectId>("physics");
  const [mass, setMass] = useState(10);
  const [netForce, setNetForce] = useState(20);
  const [phVal, setPhVal] = useState(3.0);
  const [quadA, setQuadA] = useState(1);
  const [quadB, setQuadB] = useState(-5);
  const [quadC, setQuadC] = useState(6);
  const [moonDay, setMoonDay] = useState(14.7);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedMsgId, setSavedMsgId] = useState<string | null>(null);
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      timestamp: new Date().toISOString(),
      content:
        "Chào em! Mình là Lumi — trợ lý học tập của Aetheria Academy. Em có thể điều chỉnh ngữ cảnh lớp học & thông số thí nghiệm ở cột bên trái rồi đặt câu hỏi. Mọi con số Lumi trả lời đều được tính bằng bộ giải khoa học xác định!",
    },
  ]);
  const handledQueryRef = useRef(false);

  const sendMessageWithContext = useCallback(
    async (msgText: string, overrideSubject?: SubjectId, overrideGrade?: GradeLevel) => {
      const msg = msgText.trim();
      if (!msg) return;
      const activeSubj = overrideSubject ?? subject;
      const activeGrade = overrideGrade ?? grade;
      setInput("");
      setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", content: msg, timestamp: new Date().toISOString() }]);
      setLoading(true);
      try {
        const ctxParams =
          activeSubj === "chemistry"
            ? { ph: phVal }
            : activeSubj === "mathematics"
            ? { a: quadA, b: quadB, c: quadC }
            : activeSubj === "astronomy"
            ? { moonDay }
            : { mass, netForce };
        const ctxResults =
          activeSubj === "physics"
            ? { acceleration: Number((netForce / Math.max(0.1, mass)).toFixed(3)) }
            : {};
        const res = await fetch("/api/tutor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: msg,
            context: {
              grade: activeGrade,
              subject: activeSubj,
              parameters: ctxParams,
              results: ctxResults,
              learningMode: "guided",
            },
          }),
        });
        const json = await res.json();
        if (json?.message) {
          setMessages((prev) => [...prev, json.message]);
        }
      } finally {
        setLoading(false);
      }
    },
    [subject, grade, phVal, quadA, quadB, quadC, moonDay, mass, netForce]
  );

  useEffect(() => {
    if (handledQueryRef.current) return;
    handledQueryRef.current = true;
    const sp = new URLSearchParams(window.location.search);
    const qParam = sp.get("q");
    const subParam = sp.get("subject") as SubjectId | null;
    const grParam = Number(sp.get("grade"));
    const nextSubj: SubjectId = subParam && ["physics", "chemistry", "mathematics", "biology", "astronomy"].includes(subParam) ? subParam : "physics";
    const nextGrade: GradeLevel = grParam >= 6 && grParam <= 12 ? (grParam as GradeLevel) : 10;
    if (subParam) setSubject(nextSubj);
    if (grParam >= 6 && grParam <= 12) setGrade(nextGrade);
    if (qParam && qParam.trim()) {
      sendMessageWithContext(qParam, nextSubj, nextGrade);
    }
  }, [sendMessageWithContext]);

  const saveReplyToNotebook = async (m: TutorMessage) => {
    const calcSummary = m.verifiedCalculations?.map((c) => `${c.label}: ${c.value}`).join(" · ") ?? "";
    const res = await fetch("/api/notebooks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `Giải đáp từ Lumi AI (${subject.toUpperCase()} Lớp ${grade})`,
        folder: `Hỏi đáp Lumi AI`,
        subject,
        content: `${m.content}${calcSummary ? `\n\n[Kiểm chứng số liệu: ${calcSummary}]` : ""}`,
        formulas: [],
        tags: ["lumi-ai", subject],
      }),
    });
    if (res.ok) setSavedMsgId(m.id);
  };

  const quickPrompts = PROMPTS_BY_SUBJECT[subject] ?? PROMPTS_BY_SUBJECT.physics;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4 space-y-4">
        <AcademyCard className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <CharacterAvatar character="lumi" state={loading ? "Thinking" : "Explaining"} size={72} />
            <div>
              <h1 className="font-serif text-xl font-bold text-[#243447]">Trợ lý Lumi AI</h1>
              <p className="text-xs text-[#5A4636]">Hiểu ngữ cảnh thí nghiệm · Bộ tính xác định</p>
            </div>
          </div>

          <label className="block text-xs font-semibold text-[#243447]">
            Trình độ lớp học
            <select value={grade} onChange={(e) => setGrade(Number(e.target.value) as GradeLevel)} className="mt-1 w-full rounded-xl border border-[#C99A43] bg-[#FFF8E7] p-2 text-sm">
              {[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
            </select>
          </label>
          <label className="block text-xs font-semibold text-[#243447]">
            Môn học ngữ cảnh
            <select value={subject} onChange={(e) => setSubject(e.target.value as SubjectId)} className="mt-1 w-full rounded-xl border border-[#C99A43] bg-[#FFF8E7] p-2 text-sm">
              <option value="physics">Vật lý</option>
              <option value="chemistry">Hóa học</option>
              <option value="mathematics">Toán học</option>
              <option value="biology">Sinh học</option>
              <option value="astronomy">Thiên văn học</option>
            </select>
          </label>
          {subject === "chemistry" ? (
            <ParameterSlider label="Ngữ cảnh: Giá trị pH" symbol="pH" value={phVal} min={0} max={14} step={0.2} unit="" onChange={setPhVal} />
          ) : subject === "mathematics" ? (
            <>
              <ParameterSlider label="Hệ số a" symbol="a" value={quadA} min={-4} max={4} step={0.5} onChange={setQuadA} />
              <ParameterSlider label="Hệ số b" symbol="b" value={quadB} min={-8} max={8} step={1} onChange={setQuadB} />
              <ParameterSlider label="Hệ số c" symbol="c" value={quadC} min={-8} max={8} step={1} onChange={setQuadC} />
            </>
          ) : subject === "astronomy" ? (
            <ParameterSlider label="Ngày chu kỳ Mặt Trăng" symbol="d" value={moonDay} min={0} max={29.5} step={0.5} unit="ngày" onChange={setMoonDay} />
          ) : subject === "physics" ? (
            <>
              <ParameterSlider label="Ngữ cảnh: Hợp lực F" symbol="F" value={netForce} min={0} max={100} step={2} unit="N" onChange={setNetForce} />
              <ParameterSlider label="Ngữ cảnh: Khối lượng m" symbol="m" value={mass} min={1} max={50} step={1} unit="kg" onChange={setMass} />
            </>
          ) : (
            <div className="rounded-xl bg-[#B8D8B2]/25 border border-[#426B57]/35 p-3 text-xs text-[#2E5240]">
              Ngữ cảnh Sinh học: Tế bào nhân thực, Quang hợp & Di truyền Mendel (Aa × Aa).
            </div>
          )}
        </AcademyCard>

        <AcademyCard className="p-4 space-y-2">
          <div className="text-xs font-bold text-[#74513C]">Câu hỏi gợi ý theo môn:</div>
          {quickPrompts.map((qp) => (
            <button
              key={qp}
              type="button"
              onClick={() => sendMessageWithContext(qp)}
              className="w-full text-left text-xs p-2.5 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 hover:bg-[#F4E4C1] text-[#243447] cursor-pointer"
            >
              “{qp}”
            </button>
          ))}
        </AcademyCard>
      </div>

      <AcademyCard className="lg:col-span-8 p-5 flex flex-col justify-between min-h-[620px]">
        <div className="space-y-4 overflow-y-auto max-h-[540px] pr-1 pb-2">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] rounded-2xl p-4 text-sm space-y-2 ${
                  m.role === "user"
                    ? "bg-[#243447] text-[#FFF8E7]"
                    : "bg-[#FFF8E7] text-[#282622] border border-[#C99A43]/60"
                }`}
              >
                <p className="whitespace-pre-line leading-relaxed">{m.content}</p>
                {m.verifiedCalculations && m.verifiedCalculations.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {m.verifiedCalculations.map((c, idx) => (
                      <span key={idx} className="text-xs font-mono bg-[#426B57]/15 text-[#2E5240] px-2.5 py-1 rounded-lg">
                        {c.label}: <strong>{c.value}</strong>
                      </span>
                    ))}
                  </div>
                )}
                {m.suggestedLessons && m.suggestedLessons.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {m.suggestedLessons.map((l) => (
                      <Link key={l.slug} href={`/lessons/${l.slug}`} className="text-xs underline font-semibold text-[#8C3B47]">
                        Bài học gợi ý: {l.titleVi} →
                      </Link>
                    ))}
                  </div>
                )}
                {m.role === "assistant" && m.id !== "welcome" && (
                  <div className="pt-1 border-t border-[#C99A43]/25">
                    <button
                      type="button"
                      onClick={() => saveReplyToNotebook(m)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#426B57] hover:underline cursor-pointer"
                    >
                      <BookmarkPlus className="w-3.5 h-3.5" />
                      {savedMsgId === m.id ? "✓ Đã lưu lời giải thích vào Sổ tay!" : "Lưu giải thích vào Sổ tay"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-[#C99A43]/35 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessageWithContext(input)}
            placeholder="Đặt câu hỏi khoa học cho Lumi AI..."
            className="flex-1 rounded-xl border border-[#C99A43] bg-[#FFF8E7] px-4 py-2.5 text-sm"
          />
          <AcademyButton variant="primary" onClick={() => sendMessageWithContext(input)} disabled={loading}>
            <Send className="w-4 h-4" /> Gửi
          </AcademyButton>
        </div>
      </AcademyCard>
    </div>
  );
}

"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AcademyButton,
  AcademyCard,
  CharacterAvatar,
  ParchmentPanel,
  ProgressRing,
} from "@aetheria/ui";
import { computeLevelFromXp, DAILY_DISCOVERY_QUESTIONS, LESSONS } from "@aetheria/educational-content";
import { FORMULA_LIBRARY } from "@aetheria/formula-engine";
import { getMvpSimulations } from "@aetheria/simulation-core";
import type { UserProfile } from "@aetheria/shared-types";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Flame, Sparkles, BookOpen, FlaskConical, Trophy, Compass, Film } from "lucide-react";

export default function StudentDashboardPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [expCount, setExpCount] = useState(0);
  const [notesCount, setNotesCount] = useState(0);
  const [quizCount, setQuizCount] = useState(0);
  const [dailyIdx, setDailyIdx] = useState(0);
  const [dailyPick, setDailyPick] = useState<number | null>(null);
  const [dropProgress, setDropProgress] = useState(0);
  const [dropping, setDropping] = useState(false);

  useEffect(() => {
    if (!dropping) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = Math.min(1.1, (now - start) / 1000);
      const frac = Math.min(1, (elapsed / 1.1) ** 2); // s = 1/2 g t^2 quadratic free-fall easing!
      setDropProgress(frac);
      if (frac < 1) raf = requestAnimationFrame(tick);
      else setDropping(false);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [dropping]);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d?.user) setProfile(d.user);
        if (typeof d?.experimentsCount === "number") setExpCount(d.experimentsCount);
        if (typeof d?.notesCount === "number") setNotesCount(d.notesCount);
        if (Array.isArray(d?.quizAttempts)) setQuizCount(d.quizAttempts.length);
      })
      .catch(() => {});
  }, []);

  const name = profile?.displayName || "Nguyên";
  const xp = profile?.xp ?? 285;
  const levelInfo = computeLevelFromXp(xp);
  const dailyQ = DAILY_DISCOVERY_QUESTIONS[dailyIdx] ?? DAILY_DISCOVERY_QUESTIONS[0];
  const recommendedLessons = LESSONS.slice(0, 3);
  const mvpSims = getMvpSimulations().slice(0, 4);
  const recentFormulas = FORMULA_LIBRARY.slice(0, 4);
  const activitySummary = [
    { label: "Bài học", count: profile?.completedLessons.length ?? 0 },
    { label: "Mô phỏng", count: profile?.completedSimulations.length ?? 0 },
    { label: "Thí nghiệm", count: expCount },
    { label: "Ghi chú", count: notesCount },
    { label: "Kiểm tra", count: quizCount },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Greeting Banner */}
      <div className="rounded-3xl observatory-night text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <CharacterAvatar character="lumi" state="Happy" size={82} />
          <div>
            <span className="text-xs font-mono text-[#F6CD91]">
              Lớp {profile?.grade ?? 10} · Cấp {levelInfo.current.level}: {levelInfo.current.titleVi}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-0.5">
              Chào {name}! Hôm nay chúng ta sẽ khám phá điều gì?
            </h1>
            <p className="text-sm text-[#F4E4C1]/85 mt-1">{profile?.learningGoalVi || "Chạm vào công thức và thực hiện ít nhất 1 thí nghiệm hôm nay!"}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/academy"><AcademyButton variant="gold"><Compass className="w-4 h-4" /> Bản đồ Học viện</AcademyButton></Link>
          <Link href="/explore/formula-to-world"><AcademyButton variant="primary"><Sparkles className="w-4 h-4" /> Formula to World</AcademyButton></Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <AcademyCard className="p-4 flex items-center gap-3">
          <ProgressRing percent={levelInfo.progressPct} size={64} />
          <div>
            <div className="text-xs text-[#74513C]">Điểm kinh nghiệm</div>
            <div className="font-mono text-xl font-bold text-[#243447]">{xp} XP</div>
            <div className="text-[11px] text-[#426B57]">{levelInfo.next ? `Còn ${levelInfo.next.minXp - xp} XP lên Cấp ${levelInfo.next.level}` : "Cấp tối đa"}</div>
          </div>
        </AcademyCard>
        <AcademyCard className="p-4 flex flex-col justify-center">
          <div className="flex items-center gap-1.5 text-xs text-[#74513C]"><Flame className="w-4 h-4 text-[#C99A43]" /> Chuỗi học tập</div>
          <div className="font-mono text-2xl font-bold text-[#8C3B47] mt-1">{profile?.streakDays ?? 5} ngày</div>
          <Link href="/achievements" className="text-xs text-[#426B57] underline mt-1">Xem thành tích</Link>
        </AcademyCard>
        <AcademyCard className="p-4 flex flex-col justify-center">
          <div className="flex items-center gap-1.5 text-xs text-[#74513C]"><FlaskConical className="w-4 h-4 text-[#426B57]" /> Thí nghiệm đã lưu</div>
          <div className="font-mono text-2xl font-bold text-[#243447] mt-1">{expCount}</div>
          <Link href="/experiments" className="text-xs text-[#426B57] underline mt-1">Mở kho thí nghiệm</Link>
        </AcademyCard>
        <AcademyCard className="p-4 flex flex-col justify-center">
          <div className="flex items-center gap-1.5 text-xs text-[#74513C]"><BookOpen className="w-4 h-4 text-[#243447]" /> Sổ tay ghi chép</div>
          <div className="font-mono text-2xl font-bold text-[#243447] mt-1">{notesCount}</div>
          <Link href="/notebook" className="text-xs text-[#426B57] underline mt-1">Mở sổ tay cá nhân</Link>
        </AcademyCard>
        <AcademyCard className="p-4 flex flex-col justify-center">
          <div className="flex items-center gap-1.5 text-xs text-[#74513C]"><Trophy className="w-4 h-4 text-[#C99A43]" /> Lượt kiểm tra</div>
          <div className="font-mono text-2xl font-bold text-[#243447] mt-1">{quizCount}</div>
          <Link href="/practice" className="text-xs text-[#426B57] underline mt-1">Luyện tập ngay</Link>
        </AcademyCard>
      </div>

      {/* Daily Discovery + Weekly Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ParchmentPanel
          title={`Khám phá Khoa học Hôm nay (${dailyIdx + 1}/${DAILY_DISCOVERY_QUESTIONS.length})`}
          subtitle="Dự đoán câu trả lời trước khi mở thí nghiệm kiểm chứng!"
          action={
            <div className="flex gap-1.5">
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setDailyIdx((i) => (i - 1 + DAILY_DISCOVERY_QUESTIONS.length) % DAILY_DISCOVERY_QUESTIONS.length);
                  setDailyPick(null);
                  setDropProgress(0);
                }}
              >
                ← Câu trước
              </AcademyButton>
              <AcademyButton
                variant="secondary"
                onClick={() => {
                  setDailyIdx((i) => (i + 1) % DAILY_DISCOVERY_QUESTIONS.length);
                  setDailyPick(null);
                  setDropProgress(0);
                }}
              >
                Câu tiếp →
              </AcademyButton>
            </div>
          }
          className="lg:col-span-7"
        >
          <p className="font-serif text-lg font-bold text-[#243447] mb-3">{dailyQ.questionVi}</p>
          <div className="space-y-2">
            {dailyQ.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setDailyPick(idx);
                  if (idx === dailyQ.correctIndex) {
                    fetch("/api/profile", {
                      method: "PATCH",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ awardActivityKey: `daily:${dailyQ.id}`, xpAmount: 10 }),
                    })
                      .then((r) => r.json())
                      .then((d) => {
                        if (d?.user) setProfile(d.user);
                      })
                      .catch(() => {});
                  }
                }}
                className={`w-full text-left p-3 rounded-xl border text-sm font-semibold cursor-pointer ${
                  dailyPick !== null && idx === dailyQ.correctIndex
                    ? "bg-[#426B57]/20 border-[#426B57] text-[#243447]"
                    : dailyPick === idx
                    ? "bg-[#8C3B47]/15 border-[#8C3B47]"
                    : "bg-[#FFFDF7] border-[#C99A43]/50 hover:bg-[#FFF8E7]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {dailyPick !== null && (
            <div className="mt-4 rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/60 p-4 text-sm space-y-3">
              <p className="text-[#243447]">
                <strong>{dailyPick === dailyQ.correctIndex ? "✓ Dự đoán xuất sắc (+10 XP)!" : "Thú vị đấy! Hãy xem giải thích:"}</strong> {dailyQ.explanationVi}
              </p>
              {/* Inline Mini Vacuum Bell-Jar Verification Experiment for daily-1, direct sim launcher for daily-2..5 */}
              {dailyQ.id === "daily-1" ? (
                <div className="rounded-xl bg-[#192636] border border-[#C99A43]/55 p-3 flex flex-col sm:flex-row items-center gap-4">
                  <svg viewBox="0 0 180 112" className="w-40 h-auto shrink-0" role="img" aria-label="Ống chân không chứng minh bi sắt và lông vũ rơi đồng thời">
                    <rect x="26" y="8" width="128" height="96" rx="14" fill="#A9D9EE" fillOpacity="0.1" stroke="#C99A43" strokeWidth="2" />
                    <line x1="28" y1="96" x2="152" y2="96" stroke="#C99A43" strokeWidth="2.5" />
                    <circle cx="62" cy={24 + dropProgress * 62} r="9" fill="#9BA5B4" stroke="#FFF8E7" strokeWidth="1.5" />
                    <path
                      d={`M 110 ${24 + dropProgress * 62} Q 124 ${18 + dropProgress * 62} 134 ${26 + dropProgress * 62} Q 122 ${31 + dropProgress * 62} 110 ${24 + dropProgress * 62} Z`}
                      fill="#F6CD91"
                      stroke="#FFF8E7"
                      strokeWidth="1.2"
                    />
                    <text x="90" y="109" textAnchor="middle" fill="#A9D9EE" fontSize="8.5" fontFamily="monospace">
                      {dropProgress >= 1 ? "Chạm đáy CÙNG LÚC!" : "Ống chân không (g = 9.8 m/s²)"}
                    </text>
                  </svg>
                  <div className="space-y-2 text-center sm:text-left">
                    <div className="text-xs text-[#F4E4C1]">
                      Thả thử ngay bi sắt (5 kg) và lông vũ (2 g) trong ống chân không:
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                      <AcademyButton variant="gold" onClick={() => { setDropProgress(0); setDropping(true); }}>
                        Thả kiểm chứng ngay
                      </AcademyButton>
                      <Link href={`/simulations/${dailyQ.simulationSlug}`}>
                        <AcademyButton variant="primary">Mở phòng thí nghiệm đầy đủ</AcademyButton>
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <Link href={`/simulations/${dailyQ.simulationSlug}`}>
                    <AcademyButton variant="primary">Mở phòng thí nghiệm trực quan →</AcademyButton>
                  </Link>
                </div>
              )}
            </div>
          )}
        </ParchmentPanel>

        <AcademyCard className="lg:col-span-5 p-5 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#243447]">Thống kê hoạt động học tập thực tế</h2>
            <p className="text-xs text-[#74513C] mb-3">Đồng bộ trực tiếp từ hồ sơ, kho thí nghiệm, sổ tay và lượt kiểm tra của em</p>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activitySummary}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8D8B5" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" name="Số lượng hoàn thành" fill="#426B57" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <Link href="/progress" className="text-sm font-semibold text-[#426B57] underline mt-2">
            Xem báo cáo tiến độ chi tiết →
          </Link>
        </AcademyCard>
      </div>

      {/* Recommended Lessons + Quick Formulas + Unfinished Experiments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-[#243447]">Tiếp tục học & Bài học đề xuất</h2>
            <Link href="/library" className="text-sm font-semibold text-[#426B57] underline">Thư viện kiến thức</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recommendedLessons.map((les) => (
              <AcademyCard key={les.id} className="p-4 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-[#74513C]">Lớp {les.grade} · {les.durationMinutes} phút</span>
                  <h3 className="font-serif font-bold text-base text-[#243447] mt-1">{les.titleVi}</h3>
                </div>
                <Link href={`/lessons/${les.slug}`} className="mt-4 block">
                  <AcademyButton variant="secondary" className="w-full">Vào bài học</AcademyButton>
                </Link>
              </AcademyCard>
            ))}
          </div>

          <h2 className="font-serif text-xl font-bold text-[#243447] pt-2">Thí nghiệm yêu thích</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mvpSims.map((sim) => (
              <Link key={sim.id} href={`/simulations/${sim.slug}`}>
                <AcademyCard className="p-4 hover:border-[#243447] transition-colors flex items-center justify-between">
                  <div>
                    <span className="font-mono text-xs text-[#8C3B47] font-bold">{sim.id}</span>
                    <div className="font-serif font-bold text-[#243447]">{sim.shortTitleVi}</div>
                  </div>
                  <span className="text-xs font-semibold text-[#426B57]">Mở →</span>
                </AcademyCard>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#243447]">Công thức xem gần đây</h2>
          <div className="space-y-2.5">
            {recentFormulas.map((f) => (
              <Link key={f.id} href={`/formulas/${f.slug}`} className="block">
                <AcademyCard className="p-3.5 hover:border-[#243447] transition-colors">
                  <div className="font-serif font-bold text-sm text-[#243447]">{f.nameVi}</div>
                  <div className="text-xs font-mono text-[#74513C] mt-0.5">{f.expression}</div>
                </AcademyCard>
              </Link>
            ))}
          </div>
          <Link href="/explore/stem-workshop" className="block">
            <div className="rounded-2xl stem-workbench-surface p-4 academy-interactive-card">
              <div className="text-xs font-mono font-bold text-[#8C3B47]">MỚI · 10 BỘ KIT CHẾ TẠO</div>
              <div className="font-serif font-bold text-base text-[#243447] mt-0.5">
                Xưởng Thực hành STEM
              </div>
              <p className="text-xs text-[#4A433B] mt-1">
                Thiết kế Cầu giàn, Tên lửa nước, Cột lọc pH, Tuabin gió, Xe dây cót, Nhà kính, Kính thiên văn, Báo cháy NTC, Bể Archimedes &amp; Cân Đòn bẩy.
              </p>
              <div className="text-xs font-semibold text-[#426B57] mt-2">Mở Xưởng STEM →</div>
            </div>
          </Link>
          <Link href="/media-hub" className="block">
            <AcademyCard className="p-4 academy-interactive-card border-[#8C3B47]/45">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#8C3B47]">
                <Film className="w-3.5 h-3.5" /> RẠP VIDEO &amp; DỮ LIỆU THỰC TẾ
              </div>
              <div className="font-serif font-bold text-base text-[#243447] mt-0.5">
                18 Video YouTube · 7 .MP4 · 8 Bộ .CSV
              </div>
              <div className="text-xs font-semibold text-[#426B57] mt-1.5">Khám phá Kho Đa phương tiện →</div>
            </AcademyCard>
          </Link>
          <Link href="/profile" className="block">
            <AcademyButton variant="gold" className="w-full">Trang trí Phòng học Cá nhân</AcademyButton>
          </Link>
        </div>
      </div>
    </div>
  );
}

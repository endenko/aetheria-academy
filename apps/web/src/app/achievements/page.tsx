"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ACADEMY_LEVELS, ACHIEVEMENTS, computeLevelFromXp } from "@aetheria/educational-content";
import { AcademyButton, AchievementBadge, ParchmentPanel, ProgressRing } from "@aetheria/ui";
import { Award, Search } from "lucide-react";

export default function AchievementsPage() {
  const [xp, setXp] = useState(285);
  const [unlocked, setUnlocked] = useState<string[]>(["ach-little-physicist", "ach-force-master", "ach-young-chemist"]);
  const [statusFilter, setStatusFilter] = useState<"all" | "unlocked" | "locked">("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d?.user) {
          setXp(d.user.xp);
          setUnlocked(d.user.unlockedAchievements ?? []);
        }
      })
      .catch(() => {});
  }, []);

  const lv = computeLevelFromXp(xp);
  const unlockedSet = useMemo(() => new Set(unlocked), [unlocked]);
  const bonusXpEarned = useMemo(
    () => ACHIEVEMENTS.filter((a) => unlockedSet.has(a.id)).reduce((s, a) => s + a.xpBonus, 0),
    [unlockedSet]
  );

  const visibleAchievements = useMemo(
    () =>
      ACHIEVEMENTS.filter((ach) => {
        const isDone = unlockedSet.has(ach.id);
        if (statusFilter === "unlocked" && !isDone) return false;
        if (statusFilter === "locked" && isDone) return false;
        if (query.trim() && !`${ach.titleVi} ${ach.descriptionVi}`.toLowerCase().includes(query.toLowerCase())) return false;
        return true;
      }),
    [unlockedSet, statusFilter, query]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Hall of Honor Hero Banner */}
      <div className="rounded-3xl observatory-night text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-[#C99A43]/25 border-2 border-[#F6CD91] flex items-center justify-center shrink-0">
            <Award className="w-9 h-9 text-[#F6CD91]" />
          </div>
          <div>
            <div className="text-xs font-mono text-[#F6CD91]">
              Cấp {lv.current.level}: {lv.current.titleVi} · {unlocked.length}/{ACHIEVEMENTS.length} Huy hiệu (+{bonusXpEarned} XP thưởng)
            </div>
            <h1 className="font-serif text-3xl font-bold mt-0.5">Đại Sảnh Thành Tích & Danh Hiệu</h1>
            <p className="text-sm text-[#F4E4C1]/85 mt-1">
              10 Cấp bậc Học giả & {ACHIEVEMENTS.length} Huy hiệu thực nghiệm — mọi bài học thiết yếu luôn mở tự do không bị khóa sau thành tích!
            </p>
          </div>
        </div>
        <Link href="/profile">
          <AcademyButton variant="gold" size="lg">Trang trí Phòng học cá nhân →</AcademyButton>
        </Link>
      </div>

      {/* 10-Level Scholar Ladder */}
      <ParchmentPanel
        title={`Thang 10 Cấp bậc Học giả (Hiện tại: Cấp ${lv.current.level} — ${lv.current.titleVi})`}
        subtitle={lv.next ? `Còn ${lv.next.minXp - xp} XP để thăng lên Cấp ${lv.next.level}: ${lv.next.titleVi}` : "Em đã đạt cấp bậc danh dự cao nhất của Học viện!"}
      >
        <div className="flex flex-wrap items-center gap-6">
          <ProgressRing percent={lv.progressPct} size={92} label={`${xp} XP`} />
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 flex-1">
            {ACADEMY_LEVELS.map((l) => {
              const reached = l.level <= lv.current.level;
              const isNext = lv.next?.level === l.level;
              return (
                <div
                  key={l.level}
                  className={`rounded-2xl border p-3 text-xs transition-all ${
                    reached
                      ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43] shadow-sm"
                      : isNext
                      ? "bg-[#FFF8E7] text-[#243447] border-2 border-[#8C3B47]"
                      : "bg-[#FFFDF7] text-[#5A4636] border-[#C99A43]/35 opacity-80"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono font-bold">
                    <span>Cấp {l.level}</span>
                    {isNext && <span className="text-[10px] text-[#8C3B47]">Mục tiêu</span>}
                  </div>
                  <div className="font-serif font-bold text-sm mt-0.5">{l.titleVi}</div>
                  <div className={`text-[10px] font-mono mt-1 ${reached ? "text-[#F6CD91]" : "text-[#74513C]"}`}>{l.minXp} XP</div>
                </div>
              );
            })}
          </div>
        </div>
      </ParchmentPanel>

      {/* Filterable Achievements Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#243447]">
              Bộ sưu tập Huy hiệu ({visibleAchievements.length} / {ACHIEVEMENTS.length})
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {([
              ["all", `Tất cả (${ACHIEVEMENTS.length})`],
              ["unlocked", `Đã mở khóa (${unlocked.length})`],
              ["locked", `Chưa mở (${ACHIEVEMENTS.length - unlocked.length})`],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setStatusFilter(id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                  statusFilter === id
                    ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]"
                    : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/50 hover:bg-[#F4E4C1]/60"
                }`}
              >
                {label}
              </button>
            ))}
            <div className="relative">
              <Search className="w-4 h-4 text-[#74513C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm huy hiệu..."
                aria-label="Tìm huy hiệu thành tích"
                className="pl-9 pr-3 py-1.5 rounded-xl border border-[#C99A43] bg-[#FFFDF7] text-sm w-44"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleAchievements.map((ach) => (
            <AchievementBadge
              key={ach.id}
              titleVi={ach.titleVi}
              descriptionVi={ach.descriptionVi}
              unlocked={unlockedSet.has(ach.id)}
              xpBonus={ach.xpBonus}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

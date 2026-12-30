"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ACADEMY_LEVELS, ACHIEVEMENTS, computeLevelFromXp } from "@aetheria/educational-content";
import { AcademyButton, AchievementBadge, ParchmentPanel, ProgressRing } from "@aetheria/ui";

export default function AchievementsPage() {
  const [xp, setXp] = useState(285);
  const [unlocked, setUnlocked] = useState<string[]>(["ach-little-physicist", "ach-force-master", "ach-young-chemist"]);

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Thành Tích & Danh Hiệu Học Viện</h1>
          <p className="text-[#5A4636] mt-1">10 Cấp bậc Học giả & {ACHIEVEMENTS.length} Huy hiệu khoa học. Không bao giờ khóa bài học thiết yếu sau thành tích!</p>
        </div>
        <Link href="/profile"><AcademyButton variant="gold">Trang trí Phòng học cá nhân →</AcademyButton></Link>
      </div>

      <ParchmentPanel title={`Cấp bậc hiện tại: Cấp ${lv.current.level} — ${lv.current.titleVi}`}>
        <div className="flex flex-wrap items-center gap-6">
          <ProgressRing percent={lv.progressPct} size={88} label={`${xp} XP`} />
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 flex-1">
            {ACADEMY_LEVELS.map((l) => (
              <div
                key={l.level}
                className={`rounded-xl border p-2.5 text-xs ${
                  l.level <= lv.current.level ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFFDF7] text-[#5A4636] border-[#C99A43]/35"
                }`}
              >
                <div className="font-mono font-bold">Cấp {l.level}</div>
                <div className="font-semibold mt-0.5">{l.titleVi}</div>
                <div className="text-[10px] opacity-75">{l.minXp} XP</div>
              </div>
            ))}
          </div>
        </div>
      </ParchmentPanel>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-[#243447]">
          Bộ sưu tập {ACHIEVEMENTS.length} Huy hiệu ({unlocked.length} đã mở khóa)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((ach) => (
            <AchievementBadge
              key={ach.id}
              titleVi={ach.titleVi}
              descriptionVi={ach.descriptionVi}
              unlocked={unlocked.includes(ach.id)}
              xpBonus={ach.xpBonus}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

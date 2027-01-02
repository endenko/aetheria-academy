"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { getCatalogStats, SIMULATION_CATALOG } from "@aetheria/simulation-core";
import { AcademyButton, SimulationCard } from "@aetheria/ui";
import type { GradeLevel } from "@aetheria/shared-types";

export default function LaboratoryPage() {
  const stats = getCatalogStats();
  const [subject, setSubject] = useState("all");
  const [grade, setGrade] = useState(0);
  const [onlyMvp, setOnlyMvp] = useState(false);
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () =>
      SIMULATION_CATALOG.filter((s) => {
        if (subject !== "all" && s.subject !== subject) return false;
        if (grade && !s.grades.includes(grade as GradeLevel)) return false;
        if (onlyMvp && s.mvpPriority === undefined) return false;
        if (q && !`${s.id} ${s.titleVi} ${s.mainInteractionVi}`.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      }),
    [subject, grade, onlyMvp, q]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Phòng Thí nghiệm Hợp nhất ({stats.total} Trải nghiệm)</h1>
          <p className="text-[#5A4636] mt-1">
            {stats.verified} mô phỏng trọng tâm đã kiểm chứng toán học đầy đủ · {stats.implemented} mô phỏng tương tác tham số hóa trực tiếp.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/media-hub">
            <AcademyButton variant="secondary">Rạp Video &amp; Dữ liệu Thực tế</AcademyButton>
          </Link>
          <Link href="/explore/stem-workshop">
            <AcademyButton variant="primary">Xưởng Thực hành STEM</AcademyButton>
          </Link>
          <Link href="/explore/formula-to-world">
            <AcademyButton variant="gold">Biến công thức thành thế giới →</AcademyButton>
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm theo tên hoặc mã (vd: PHY02, Newton, pH, Parabol)..."
          className="flex-1 min-w-[230px] rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-4 py-2.5 text-sm"
        />
        <select value={subject} onChange={(e) => setSubject(e.target.value)} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2.5 text-sm">
          <option value="all">Tất cả môn ({stats.total})</option>
          <option value="physics">Vật lý ({stats.physics})</option>
          <option value="chemistry">Hóa học ({stats.chemistry})</option>
          <option value="mathematics">Toán học ({stats.mathematics})</option>
          <option value="biology">Sinh học ({stats.biology})</option>
          <option value="astronomy">Thiên văn học ({stats.astronomy})</option>
        </select>
        <select value={grade} onChange={(e) => setGrade(Number(e.target.value))} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2.5 text-sm">
          <option value={0}>Mọi lớp (6–12)</option>
          {[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
        </select>
        <button
          type="button"
          onClick={() => setOnlyMvp((v) => !v)}
          className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold border cursor-pointer ${onlyMvp ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]" : "bg-[#FFF8E7] text-[#243447] border-[#C99A43]/60"}`}
        >
          12 Mô phỏng Trọng tâm MVP
        </button>
      </div>

      <div className="text-xs font-mono text-[#74513C]">Đang hiển thị {filtered.length} / {stats.total} thí nghiệm tương tác.</div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((sim) => (
          <SimulationCard
            key={sim.id}
            code={sim.id}
            titleVi={sim.titleVi}
            subject={sim.subject}
            grades={sim.grades}
            interactionVi={sim.mainInteractionVi}
            status={sim.status}
            mvpBadge={sim.mvpPriority !== undefined}
            action={<Link href={`/simulations/${sim.slug}`}><AcademyButton variant="primary">Chạy mô phỏng</AcademyButton></Link>}
          />
        ))}
      </div>
    </div>
  );
}

"use client";
import React, { useState } from "react";
import Link from "next/link";
import { getCatalogStats, SIMULATION_CATALOG } from "@aetheria/simulation-core";
import { AcademyCard, StatusBadge } from "@aetheria/ui";

export default function AdminSimulationsPage() {
  const stats = getCatalogStats();
  const [subject, setSubject] = useState("all");
  const list = SIMULATION_CATALOG.filter((s) => subject === "all" || s.subject === subject);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin" className="text-sm font-semibold text-[#426B57] underline">← Quay lại Quản trị</Link>
          <h1 className="font-serif text-3xl font-bold text-[#243447] mt-1">
            Sổ Đăng Bộ {stats.total} Mô Phỏng Khoa Học
          </h1>
        </div>
        <select value={subject} onChange={(e) => setSubject(e.target.value)} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm">
          <option value="all">Tất cả ({stats.total})</option>
          <option value="physics">Vật lý ({stats.physics})</option>
          <option value="chemistry">Hóa học ({stats.chemistry})</option>
          <option value="mathematics">Toán học ({stats.mathematics})</option>
          <option value="biology">Sinh học ({stats.biology})</option>
          <option value="astronomy">Thiên văn ({stats.astronomy})</option>
        </select>
      </div>

      <AcademyCard className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#243447] text-[#FFF8E7]">
            <tr>
              <th className="p-3 text-left">Mã</th>
              <th className="p-3 text-left">Tên mô phỏng</th>
              <th className="p-3 text-left">Động cơ</th>
              <th className="p-3 text-center">Trạng thái</th>
              <th className="p-3 text-right">Kiểm tra trực tiếp</th>
            </tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.id} className="border-t border-[#C99A43]/25">
                <td className="p-3 font-mono font-bold text-[#243447]">{s.id}</td>
                <td className="p-3 font-semibold text-[#243447]">{s.titleVi}</td>
                <td className="p-3 font-mono text-xs text-[#74513C]">{s.engineType}</td>
                <td className="p-3 text-center"><StatusBadge status={s.status} /></td>
                <td className="p-3 text-right">
                  <Link href={`/simulations/${s.slug}`} className="text-xs font-semibold text-[#426B57] underline">
                    Mở mô phỏng →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AcademyCard>
    </div>
  );
}

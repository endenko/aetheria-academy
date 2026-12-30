"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { FORMULA_LIBRARY, searchFormulas } from "@aetheria/formula-engine";
import { AcademyButton, FormulaCard } from "@aetheria/ui";

export default function FormulasPage() {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("all");
  const [grade, setGrade] = useState(0);
  const [limit, setLimit] = useState(24);

  const matches = useMemo(
    () => searchFormulas({ query, subject, grade: grade || undefined }),
    [query, subject, grade]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Thư viện {FORMULA_LIBRARY.length} Công thức Tương tác</h1>
          <p className="text-[#5A4636] mt-1">Chạm vào từng đại lượng để đổi số liệu, chuyển vế công thức tự động và đối chiếu đồ thị.</p>
        </div>
        <Link href="/explore/formula-to-world">
          <AcademyButton variant="gold">Biến công thức thành thế giới →</AcademyButton>
        </Link>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm công thức (vd: Newton, Ohm, pH, Pythagoras, khí lý tưởng)..."
          className="flex-1 min-w-[230px] rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-4 py-2.5 text-sm"
        />
        <select value={subject} onChange={(e) => setSubject(e.target.value)} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2.5 text-sm">
          <option value="all">Tất cả môn học</option>
          <option value="physics">Vật lý</option>
          <option value="chemistry">Hóa học</option>
          <option value="mathematics">Toán học</option>
          <option value="biology">Sinh học</option>
          <option value="astronomy">Thiên văn học</option>
        </select>
        <select value={grade} onChange={(e) => setGrade(Number(e.target.value))} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2.5 text-sm">
          <option value={0}>Mọi khối lớp</option>
          {[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
        </select>
      </div>

      <div className="text-xs font-mono text-[#74513C]">Tìm thấy {matches.length} công thức hợp lệ có thể tương tác ngay.</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {matches.slice(0, limit).map((f) => (
          <FormulaCard
            key={f.id}
            nameVi={f.nameVi}
            latex={f.latex}
            subject={f.subject}
            grades={f.grades}
            explanationVi={f.explanationVi}
            action={<Link href={`/formulas/${f.slug}`} className="block"><AcademyButton variant="primary" className="w-full">Mở bảng công thức tương tác</AcademyButton></Link>}
          />
        ))}
      </div>

      {limit < matches.length && (
        <div className="text-center">
          <AcademyButton variant="secondary" onClick={() => setLimit((l) => l + 24)}>
            Tải thêm công thức ({matches.length - limit} còn lại)
          </AcademyButton>
        </div>
      )}
    </div>
  );
}

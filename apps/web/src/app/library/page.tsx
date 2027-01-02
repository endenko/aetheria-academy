"use client";
import React, { useState } from "react";
import Link from "next/link";
import { CHAPTERS, LESSONS } from "@aetheria/educational-content";
import { AcademyButton, AcademyCard, LessonCard } from "@aetheria/ui";

export default function LibraryPage() {
  const [grade, setGrade] = useState(0);
  const [subject, setSubject] = useState("all");
  const [q, setQ] = useState("");
  const [visibleCount, setVisibleCount] = useState(24);

  const filteredLessons = LESSONS.filter((l) => {
    if (grade && l.grade !== grade) return false;
    if (subject !== "all" && l.subject !== subject) return false;
    if (q && !`${l.titleVi} ${l.chapterTitleVi}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Thư viện Kiến thức &amp; Sách giáo khoa Tương tác</h1>
          <p className="text-[#5A4636] mt-1">Tra cứu chương, bài học 7 bước và ánh xạ chương trình GDPT 2018 từ Lớp 6 đến Lớp 12.</p>
        </div>
        <Link href="/media-hub">
          <AcademyButton variant="gold">Video Thí nghiệm &amp; Dữ liệu Tải về →</AcademyButton>
        </Link>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm bài học (vd: Newton, pH, Parabol, Tế bào)..."
          className="flex-1 min-w-[220px] rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-4 py-2.5 text-sm"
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

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-[#243447]">Bài học tương tác ({filteredLessons.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLessons.slice(0, visibleCount).map((les) => (
            <LessonCard
              key={les.id}
              title={les.titleVi}
              subject={les.subject}
              grade={les.grade}
              durationMinutes={les.durationMinutes}
              status={les.status}
              summary={les.objectivesVi[0] || les.curriculumNoteVi}
              footer={<Link href={`/lessons/${les.slug}`}><AcademyButton variant="primary">Mở bài học</AcademyButton></Link>}
            />
          ))}
        </div>
        {visibleCount < filteredLessons.length && (
          <div className="text-center pt-2">
            <AcademyButton variant="secondary" onClick={() => setVisibleCount((c) => c + 36)}>
              Xem thêm bài học ({filteredLessons.length - visibleCount} bài còn lại)
            </AcademyButton>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-[#243447]">Các Chương Học thuật</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHAPTERS.map((ch) => (
            <AcademyCard key={ch.slug} className="p-5 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-[#74513C]">Lớp {ch.grades.join(", ")}</span>
                <h3 className="font-serif text-lg font-bold text-[#243447] mt-1">{ch.titleVi}</h3>
                <p className="text-sm text-[#4A433B] mt-2">{ch.summaryVi}</p>
              </div>
              <Link href={`/chapters/${ch.slug}`} className="mt-4 block">
                <AcademyButton variant="secondary" className="w-full">Vào chương học</AcademyButton>
              </Link>
            </AcademyCard>
          ))}
        </div>
      </section>
    </div>
  );
}

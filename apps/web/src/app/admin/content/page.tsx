"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LESSONS } from "@aetheria/educational-content";
import { AcademyButton, AcademyCard, ParchmentPanel, StatusBadge } from "@aetheria/ui";
import type { ContentStatus } from "@aetheria/shared-types";

export default function AdminContentPage() {
  const [customContent, setCustomContent] = useState<Array<{ slug: string; titleVi: string; subject: string; grade: number; status: ContentStatus; summaryVi: string; updatedAt: string }>>([]);
  const [slug, setSlug] = useState("");
  const [titleVi, setTitleVi] = useState("");
  const [subject, setSubject] = useState("physics");
  const [grade, setGrade] = useState(10);
  const [status, setStatus] = useState<ContentStatus>("draft");
  const [summaryVi, setSummaryVi] = useState("");

  const load = () => {
    fetch("/api/admin/content")
      .then((r) => r.json())
      .then((d) => setCustomContent(d.customContent ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const publish = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, titleVi, subject, grade, status, summaryVi }),
    });
    if (res.ok) {
      setSlug("");
      setTitleVi("");
      setSummaryVi("");
      load();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Link href="/admin" className="text-sm font-semibold text-[#426B57] underline">← Quay lại Quản trị Hệ thống</Link>
      <h1 className="font-serif text-3xl font-bold text-[#243447]">Quản Lý & Xuất Bản Nội Dung Giáo Dục (CMS)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ParchmentPanel title="Soạn thảo / Cập nhật Trạng thái Bài học" className="lg:col-span-5">
          <form onSubmit={publish} className="space-y-3">
            <input required value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Slug bài học (vd: dinh-luat-bao-toan-nang-luong)" className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2 font-mono text-xs" />
            <input required value={titleVi} onChange={(e) => setTitleVi(e.target.value)} placeholder="Tiêu đề tiếng Việt" className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2.5 text-sm" />
            <div className="grid grid-cols-3 gap-2">
              <select value={subject} onChange={(e) => setSubject(e.target.value)} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2 text-xs">
                <option value="physics">Vật lý</option>
                <option value="chemistry">Hóa học</option>
                <option value="mathematics">Toán học</option>
                <option value="biology">Sinh học</option>
                <option value="astronomy">Thiên văn</option>
              </select>
              <select value={grade} onChange={(e) => setGrade(Number(e.target.value))} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2 text-xs">
                {[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
              </select>
              <select value={status} onChange={(e) => setStatus(e.target.value as ContentStatus)} className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-2 text-xs">
                <option value="draft">Bản nháp</option>
                <option value="implemented">Tương tác</option>
                <option value="verified">Đã kiểm chứng</option>
                <option value="planned">Quy hoạch</option>
              </select>
            </div>
            <textarea required rows={3} value={summaryVi} onChange={(e) => setSummaryVi(e.target.value)} placeholder="Tóm tắt mục tiêu và kiểm định học thuật..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-3 text-sm" />
            <AcademyButton type="submit" variant="primary" className="w-full">Lưu & Ghi nhật ký kiểm toán</AcademyButton>
          </form>
        </ParchmentPanel>

        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#243447]">Bài học chính thức ({LESSONS.length}) & Bản cập nhật CMS ({customContent.length})</h2>
          <div className="space-y-2.5">
            {customContent.map((c) => (
              <AcademyCard key={c.slug} className="p-4 flex items-center justify-between gap-2">
                <div>
                  <div className="font-serif font-bold text-[#243447]">{c.titleVi}</div>
                  <div className="text-xs font-mono text-[#74513C]">{c.slug} · Lớp {c.grade}</div>
                </div>
                <StatusBadge status={c.status} />
              </AcademyCard>
            ))}
            {LESSONS.map((l) => (
              <AcademyCard key={l.id} className="p-4 flex items-center justify-between gap-2">
                <div>
                  <div className="font-serif font-bold text-[#243447]">{l.titleVi}</div>
                  <div className="text-xs font-mono text-[#74513C]">{l.slug} · Lớp {l.grade}</div>
                </div>
                <StatusBadge status={l.status} />
              </AcademyCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

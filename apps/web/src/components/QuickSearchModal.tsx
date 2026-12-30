"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SIMULATION_CATALOG } from "@aetheria/simulation-core";
import { FORMULA_LIBRARY } from "@aetheria/formula-engine";
import { LESSONS, SCIENTISTS } from "@aetheria/educational-content";
import { BookOpen, FlaskConical, Search, Sigma, Sparkles, User, X } from "lucide-react";

type SearchKind = "all" | "sim" | "formula" | "lesson" | "scientist";

interface SearchHit {
  id: string;
  kind: Exclude<SearchKind, "all">;
  title: string;
  subtitle: string;
  href: string;
  badge: string;
}

export function QuickSearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<SearchKind>("all");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery("");
      setTab("all");
    }
  }, [open]);

  const allItems = useMemo<SearchHit[]>(() => {
    const sims: SearchHit[] = SIMULATION_CATALOG.map((s) => ({
      id: `sim-${s.id}`,
      kind: "sim",
      title: s.titleVi,
      subtitle: `${s.id} · Lớp ${s.grades.join(", ")} · ${s.mainInteractionVi}`,
      href: `/simulations/${s.slug}`,
      badge: s.id,
    }));
    const forms: SearchHit[] = FORMULA_LIBRARY.map((f) => ({
      id: `for-${f.id}`,
      kind: "formula",
      title: f.nameVi,
      subtitle: `${f.expression} · Lớp ${f.grades.join(", ")}`,
      href: `/formulas/${f.slug}`,
      badge: "Công thức",
    }));
    const les: SearchHit[] = LESSONS.map((l) => ({
      id: `les-${l.id}`,
      kind: "lesson",
      title: l.titleVi,
      subtitle: `Lớp ${l.grade} · ${l.durationMinutes} phút`,
      href: `/lessons/${l.slug}`,
      badge: `Lớp ${l.grade}`,
    }));
    const scis: SearchHit[] = SCIENTISTS.map((sc) => ({
      id: `sci-${sc.id}`,
      kind: "scientist",
      title: sc.name,
      subtitle: `${sc.lifespan} · ${sc.nationalityVi}`,
      href: `/scientists/${sc.slug}`,
      badge: "Nhà khoa học",
    }));
    return [...sims, ...forms, ...les, ...scis];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems
      .filter((item) => {
        if (tab !== "all" && item.kind !== tab) return false;
        if (!q) return true;
        return `${item.title} ${item.subtitle} ${item.badge}`.toLowerCase().includes(q);
      })
      .slice(0, 14);
  }, [allItems, query, tab]);

  if (!open) return null;

  const iconFor = (k: SearchHit["kind"]) => {
    if (k === "sim") return <FlaskConical className="w-4 h-4 text-[#426B57] shrink-0" />;
    if (k === "formula") return <Sigma className="w-4 h-4 text-[#8C3B47] shrink-0" />;
    if (k === "lesson") return <BookOpen className="w-4 h-4 text-[#243447] shrink-0" />;
    return <User className="w-4 h-4 text-[#74513C] shrink-0" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141E2B]/65 backdrop-blur-sm flex items-start justify-center p-4 sm:pt-16"
      role="dialog"
      aria-modal="true"
      aria-label="Tra cứu nhanh toàn Học viện Aetheria"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-[#FFFDF7] border-2 border-[#C99A43] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#243447] text-[#FFF8E7] px-5 py-3.5 flex items-center gap-3 border-b border-[#C99A43]/60">
          <Search className="w-5 h-5 text-[#F6CD91] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm 135 mô phỏng, 321 công thức, 213 bài học, 31 nhà khoa học..."
            aria-label="Từ khóa tra cứu nhanh"
            className="w-full bg-transparent text-sm sm:text-base text-[#FFF8E7] placeholder:text-[#F4E4C1]/65 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp tra cứu"
            className="p-1.5 rounded-lg bg-[#FFF8E7]/10 hover:bg-[#FFF8E7]/20 text-[#FFF8E7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-2.5 bg-[#F4E4C1]/45 border-b border-[#C99A43]/35 flex flex-wrap gap-1.5">
          {([
            ["all", "Tất cả (700)"],
            ["sim", "Mô phỏng (135)"],
            ["formula", "Công thức (321)"],
            ["lesson", "Bài học (213)"],
            ["scientist", "Nhà khoa học (31)"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                tab === id
                  ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]"
                  : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45 hover:bg-[#FFF8E7]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-3 space-y-1.5">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#74513C] space-y-1">
              <Sparkles className="w-6 h-6 mx-auto text-[#C99A43]" />
              <div>Không tìm thấy mục nào khớp với &ldquo;{query}&rdquo;. Hãy thử từ khóa như &ldquo;Newton&rdquo;, &ldquo;pH&rdquo;, &ldquo;Parabol&rdquo; hoặc &ldquo;Kepler&rdquo;.</div>
            </div>
          ) : (
            results.map((hit) => (
              <Link
                key={hit.id}
                href={hit.href}
                onClick={onClose}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-[#F4E4C1]/65 border border-transparent hover:border-[#C99A43]/55 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {iconFor(hit.kind)}
                  <div className="min-w-0">
                    <div className="font-serif font-bold text-sm text-[#243447] truncate">{hit.title}</div>
                    <div className="text-xs text-[#74513C] truncate">{hit.subtitle}</div>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#FFF8E7] border border-[#C99A43]/50 text-[#243447] shrink-0">
                  {hit.badge}
                </span>
              </Link>
            ))
          )}
        </div>

        <div className="px-4 py-2 bg-[#FFF8E7] border-t border-[#C99A43]/35 flex items-center justify-between text-[11px] font-mono text-[#74513C]">
          <span>Mẹo: Nhấn Ctrl+K bất cứ lúc nào để tra cứu nhanh</span>
          <span>ESC để đóng</span>
        </div>
      </div>
    </div>
  );
}

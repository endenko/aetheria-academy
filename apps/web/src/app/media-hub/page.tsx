"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  EXPERIMENT_DATASETS,
  OFFLINE_LAB_VIDEOS,
  REAL_VISUAL_ASSETS,
  VERIFIED_YOUTUBE_VIDEOS,
  type RealVisualAsset,
} from "@aetheria/educational-content";
import { AcademyButton, ParchmentPanel } from "@aetheria/ui";
import {
  DatasetDownloadCard,
  OfflineVideoCard,
  RealVisualAssetCard,
  VisualLightboxModal,
  YouTubeExperimentCard,
} from "@/components/media/MultimediaStudio";
import { Camera, Database, Film, Play, Search, Youtube } from "lucide-react";

const SUBJECT_TABS = [
  { id: "all", label: "Tất cả môn học" },
  { id: "physics", label: "Vật lý" },
  { id: "chemistry", label: "Hóa học" },
  { id: "mathematics", label: "Toán học" },
  { id: "biology", label: "Sinh học" },
  { id: "astronomy", label: "Thiên văn học" },
];

export default function MediaHubPage() {
  const [subject, setSubject] = useState("all");
  const [query, setQuery] = useState("");
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [zoomAsset, setZoomAsset] = useState<RealVisualAsset | null>(null);

  const normQuery = query.trim().toLowerCase();

  const videos = useMemo(
    () =>
      VERIFIED_YOUTUBE_VIDEOS.filter((v) => {
        if (subject !== "all" && v.subject !== subject) return false;
        if (
          normQuery &&
          !`${v.titleVi} ${v.originalTitle} ${v.channel} ${v.summaryVi}`.toLowerCase().includes(normQuery)
        ) {
          return false;
        }
        return true;
      }),
    [subject, normQuery]
  );

  const clips = useMemo(
    () =>
      OFFLINE_LAB_VIDEOS.filter((c) => {
        if (subject !== "all" && c.subject !== subject) return false;
        if (normQuery && !`${c.titleVi} ${c.descVi}`.toLowerCase().includes(normQuery)) return false;
        return true;
      }),
    [subject, normQuery]
  );

  const assets = useMemo(
    () =>
      REAL_VISUAL_ASSETS.filter((a) => {
        if (subject !== "all" && a.subject !== subject) return false;
        if (normQuery && !`${a.titleVi} ${a.captionVi}`.toLowerCase().includes(normQuery)) return false;
        return true;
      }),
    [subject, normQuery]
  );

  const datasets = useMemo(
    () =>
      EXPERIMENT_DATASETS.filter((d) => {
        if (subject !== "all" && d.subject !== subject) return false;
        if (normQuery && !`${d.titleVi} ${d.descVi}`.toLowerCase().includes(normQuery)) return false;
        return true;
      }),
    [subject, normQuery]
  );

  const featuredVideo = videos[featuredIdx] ?? videos[0] ?? VERIFIED_YOUTUBE_VIDEOS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Hero Banner */}
      <div className="rounded-3xl observatory-night text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 shadow-xl space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#C99A43] text-[#243447]">
              <Film className="w-3.5 h-3.5" /> RẠP VIDEO THỰC TẾ &amp; KHO DỮ LIỆU THỰC NGHIỆM
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold">
              Thư viện Video Thí nghiệm YouTube, Ảnh Thực tế &amp; Số liệu Tải về
            </h1>
            <p className="text-sm sm:text-base text-[#F4E4C1]/90 leading-relaxed">
              Xem thí nghiệm thực tế từ NASA, ĐH Harvard, MIT, Veritasium; quan sát ảnh kính hiển vi tế bào thực vật, nhật thực và tải trọn bộ clip .MP4 cùng bảng dữ liệu .CSV/.JSON để học sinh tự phân tích ngoài đời thực.
            </p>
          </div>
          <Link href="/laboratory">
            <AcademyButton variant="gold" size="lg">Mở Phòng Thí Nghiệm Ảo →</AcademyButton>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="rounded-2xl bg-[#FFF8E7]/10 border border-[#C99A43]/40 p-3">
            <div className="font-mono text-2xl font-bold text-[#F6CD91]">{VERIFIED_YOUTUBE_VIDEOS.length}</div>
            <div className="text-xs text-[#F4E4C1]/85">Video YouTube thực tế</div>
          </div>
          <div className="rounded-2xl bg-[#FFF8E7]/10 border border-[#C99A43]/40 p-3">
            <div className="font-mono text-2xl font-bold text-[#A9D9EE]">{OFFLINE_LAB_VIDEOS.length}</div>
            <div className="text-xs text-[#F4E4C1]/85">Video .MP4 ngoại tuyến</div>
          </div>
          <div className="rounded-2xl bg-[#FFF8E7]/10 border border-[#C99A43]/40 p-3">
            <div className="font-mono text-2xl font-bold text-[#B8D8B2]">{REAL_VISUAL_ASSETS.length}</div>
            <div className="text-xs text-[#F4E4C1]/85">Ảnh &amp; GIF khoa học gốc</div>
          </div>
          <div className="rounded-2xl bg-[#FFF8E7]/10 border border-[#C99A43]/40 p-3">
            <div className="font-mono text-2xl font-bold text-[#F3B8B8]">{EXPERIMENT_DATASETS.length}</div>
            <div className="text-xs text-[#F4E4C1]/85">Gói số liệu CSV / JSON</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {SUBJECT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSubject(tab.id);
                setFeaturedIdx(0);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
                subject === tab.id
                  ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]"
                  : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/55 hover:bg-[#F4E4C1]/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#74513C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setFeaturedIdx(0);
            }}
            placeholder="Tìm video, Apollo 15, pH, tế bào, Pythagoras..."
            className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] pl-10 pr-4 py-2.5 text-sm"
          />
        </div>
      </div>

      {/* 1. Split Theater Stage for Verified YouTube Experiments */}
      {videos.length > 0 && (
        <ParchmentPanel
          title={`Rạp Chiếu Thí Nghiệm Thực Tế YouTube (${videos.length} Video)`}
          subtitle="Chọn bất kỳ thí nghiệm nào trong danh sách phát bên phải để xem chi tiết, nhảy tới mốc thời gian quan sát và đối chiếu với mô phỏng."
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7">
              <YouTubeExperimentCard key={featuredVideo.id} video={featuredVideo} />
            </div>
            <div className="lg:col-span-5 space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
              <div className="text-xs font-mono font-bold text-[#74513C] flex items-center gap-1.5">
                <Youtube className="w-4 h-4 text-[#8C3B47]" /> DANH SÁCH PHÁT ĐƯỢC XÁC THỰC ({videos.length})
              </div>
              {videos.map((v, idx) => {
                const active = v.id === featuredVideo.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setFeaturedIdx(idx)}
                    className={`w-full text-left rounded-2xl border p-2.5 flex gap-3 items-center transition-all cursor-pointer ${
                      active
                        ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43] shadow-md"
                        : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/45 hover:bg-[#F4E4C1]/50"
                    }`}
                  >
                    <div className="relative w-24 aspect-video rounded-lg overflow-hidden shrink-0 bg-[#182232]">
                      <img src={v.localThumbPath} alt="" className="w-full h-full object-cover" />
                      <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/75 text-[9px] font-mono text-white">
                        {v.durationLabel}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className={`text-[10px] font-mono ${active ? "text-[#F6CD91]" : "text-[#8C3B47]"}`}>
                        {v.channel}
                      </div>
                      <div className="font-serif font-bold text-xs sm:text-sm line-clamp-2">{v.titleVi}</div>
                    </div>
                    <Play className={`w-4 h-4 shrink-0 ${active ? "text-[#F6CD91]" : "text-[#426B57]"}`} />
                  </button>
                );
              })}
            </div>
          </div>
        </ParchmentPanel>
      )}

      {/* 2. Offline H.264 MP4 Video Archive */}
      {clips.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-[#8C3B47]" />
            <h2 className="font-serif text-2xl font-bold text-[#243447]">
              Video Thí Nghiệm Đóng Gói Sẵn (.MP4) — Xem Ngoại Tuyến &amp; Tải Về Máy ({clips.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {clips.map((c) => (
              <OfflineVideoCard key={c.id} clip={c} />
            ))}
          </div>
        </section>
      )}

      {/* 3. Authentic Scientific Photographs & Animated GIFs */}
      {assets.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#426B57]" />
            <h2 className="font-serif text-2xl font-bold text-[#243447]">
              Triển Lãm Ảnh Thực Tế, Kính Hiển Vi &amp; Ảnh Động NASA ({assets.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assets.map((a) => (
              <RealVisualAssetCard key={a.id} asset={a} onZoom={setZoomAsset} />
            ))}
          </div>
        </section>
      )}

      {/* 4. Downloadable Datasets (.CSV & .JSON) */}
      {datasets.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-[#243447]" />
            <h2 className="font-serif text-2xl font-bold text-[#243447]">
              Kho Bộ Dữ Liệu Thực Nghiệm Chuẩn Tải Về (.CSV / .JSON) ({datasets.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {datasets.map((d) => (
              <DatasetDownloadCard key={d.id} dataset={d} />
            ))}
          </div>
        </section>
      )}

      <VisualLightboxModal asset={zoomAsset} onClose={() => setZoomAsset(null)} />
    </div>
  );
}

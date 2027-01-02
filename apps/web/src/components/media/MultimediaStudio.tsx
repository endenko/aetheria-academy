"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type {
  ExperimentDataset,
  OfflineLabVideoClip,
  RealVisualAsset,
  RealYouTubeVideo,
} from "@aetheria/educational-content";
import { getMediaBundleForContext } from "@aetheria/educational-content";
import type { SubjectId } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard, ParchmentPanel } from "@aetheria/ui";
import {
  Camera,
  Clock,
  Database,
  Download,
  ExternalLink,
  Film,
  Maximize2,
  Play,
  Table,
  X,
  Youtube,
} from "lucide-react";

function parseTimestampSec(timeStr: string): number {
  const parts = timeStr.split(":").map((n) => Number(n));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

export function YouTubeExperimentCard({ video }: { video: RealYouTubeVideo }) {
  const [playing, setPlaying] = useState(false);
  const [startSec, setStartSec] = useState(0);

  const jumpTo = (sec: number) => {
    setStartSec(sec);
    setPlaying(true);
  };

  return (
    <AcademyCard className="overflow-hidden flex flex-col justify-between bg-[#FFFDF7]" data-testid={`yt-card-${video.youtubeId}`}>
      <div>
        <div className="relative aspect-video bg-[#243447] overflow-hidden border-b border-[#C99A43]/40">
          {playing ? (
            <iframe
              key={`${video.youtubeId}-${startSec}`}
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&start=${startSec}`}
              title={video.titleVi}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group relative w-full h-full text-left cursor-pointer block"
              aria-label={`Phát video thí nghiệm ${video.titleVi}`}
            >
              <img
                src={video.localThumbPath}
                alt={video.titleVi}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#243447]/80 via-[#243447]/20 to-transparent" />
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#8C3B47] text-[#FFF8E7] text-[11px] font-bold shadow">
                <Youtube className="w-3.5 h-3.5" /> {video.channel}
              </div>
              <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#243447]/90 text-[#F6CD91] font-mono text-[11px]">
                <Clock className="w-3 h-3" /> {video.durationLabel}
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#C99A43] text-[#243447] font-bold text-xs sm:text-sm shadow-xl border-2 border-[#FFF8E7] group-hover:bg-[#F6CD91] transition-colors">
                  <Play className="w-4 h-4 fill-current" /> Phát Video Thí Nghiệm Thực Tế
                </span>
              </div>
            </button>
          )}
        </div>

        <div className="p-4 space-y-2.5">
          <div className="text-[11px] font-mono text-[#74513C] flex flex-wrap items-center justify-between gap-2">
            <span>Tên gốc: {video.originalTitle}</span>
            <a
              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#426B57] underline"
            >
              Mở YouTube <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <h3 className="font-serif font-bold text-base text-[#243447] leading-snug">{video.titleVi}</h3>
          <p className="text-xs text-[#4A433B] leading-relaxed">{video.summaryVi}</p>

          {video.timestamps.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {video.timestamps.map((cue) => (
                <button
                  key={`${cue.time}-${cue.noteVi}`}
                  type="button"
                  onClick={() => jumpTo(parseTimestampSec(cue.time))}
                  className="px-2 py-1 rounded-lg bg-[#F4E4C1]/70 border border-[#C99A43]/60 text-[11px] font-mono text-[#243447] hover:bg-[#C99A43]/40 cursor-pointer text-left"
                >
                  ⏱ {cue.time} · {cue.noteVi}
                </button>
              ))}
            </div>
          )}

          {video.observationPromptsVi.length > 0 && (
            <ul className="space-y-1 pt-1 border-t border-[#C99A43]/25">
              {video.observationPromptsVi.map((prompt) => (
                <li key={prompt} className="text-[11.5px] text-[#2E5240] flex items-start gap-1.5">
                  <span className="font-bold">✦</span>
                  <span>{prompt}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {video.relatedSimSlugs.length > 0 && (
        <div className="px-4 pb-4 pt-1 flex flex-wrap gap-2">
          <Link href={`/simulations/${video.relatedSimSlugs[0]}`} className="w-full">
            <AcademyButton variant="secondary" className="w-full">
              Mở mô phỏng đối chiếu: {video.relatedSimSlugs[0]} →
            </AcademyButton>
          </Link>
        </div>
      )}
    </AcademyCard>
  );
}

export function OfflineVideoCard({ clip }: { clip: OfflineLabVideoClip }) {
  return (
    <AcademyCard className="overflow-hidden flex flex-col justify-between bg-[#FFFDF7]" data-testid={`mp4-card-${clip.id}`}>
      <div>
        <div className="bg-[#243447] p-2 border-b border-[#C99A43]/40">
          <video
            controls
            playsInline
            loop
            muted
            preload="metadata"
            className="w-full aspect-video rounded-lg bg-[#1A2538]"
            aria-label={clip.titleVi}
          >
            <source src={clip.videoSrc} type="video/mp4" />
          </video>
        </div>
        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#74513C]">
            <span className="inline-flex items-center gap-1 font-bold text-[#243447]">
              <Film className="w-3.5 h-3.5 text-[#8C3B47]" /> CLIP .MP4 NGOẠI TUYẾN ({clip.sizeLabel})
            </span>
            <span>{clip.durationSec}s · 30fps</span>
          </div>
          <h3 className="font-serif font-bold text-base text-[#243447]">{clip.titleVi}</h3>
          <p className="text-xs text-[#4A433B] leading-relaxed">{clip.descVi}</p>
          <div className="rounded-xl bg-[#426B57]/10 border-l-4 border-[#426B57] px-3 py-2 text-xs text-[#2E5240]">
            <strong>Rút ra:</strong> {clip.keyTakeawayVi}
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 flex flex-wrap gap-2">
        <a
          href={clip.videoSrc}
          download={clip.downloadFilename}
          className="inline-flex flex-1 items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 rounded-xl bg-[#243447] text-[#F6CD91] border border-[#C99A43] text-xs font-semibold hover:brightness-110"
        >
          <Download className="w-4 h-4" /> Tải video ({clip.sizeLabel})
        </a>
        {clip.relatedSimSlugs[0] && (
          <Link href={`/simulations/${clip.relatedSimSlugs[0]}`}>
            <AcademyButton variant="secondary">Thử tương tác →</AcademyButton>
          </Link>
        )}
      </div>
    </AcademyCard>
  );
}

const KIND_LABELS: Record<RealVisualAsset["kind"], string> = {
  animation: "ẢNH ĐỘNG THỰC NGHIỆM",
  photo: "ẢNH KHOA HỌC THỰC TẾ",
  microscope: "ẢNH KÍNH HIỂN VI 400x",
  historical_plate: "TƯ LIỆU LỊCH SỬ GỐC",
};

export function RealVisualAssetCard({
  asset,
  onZoom,
}: {
  asset: RealVisualAsset;
  onZoom?: (asset: RealVisualAsset) => void;
}) {
  return (
    <AcademyCard className="overflow-hidden flex flex-col justify-between bg-[#FFFDF7]" data-testid={`asset-card-${asset.id}`}>
      <div>
        <div className="relative aspect-[4/3] bg-[#1E2C3E] overflow-hidden border-b border-[#C99A43]/40 group">
          <img
            src={asset.src}
            alt={asset.titleVi}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#243447]/90 text-[#F6CD91] border border-[#C99A43]/60 text-[10px] font-mono font-bold">
            {KIND_LABELS[asset.kind]}
          </span>
          {onZoom && (
            <button
              type="button"
              onClick={() => onZoom(asset)}
              aria-label={`Phóng to ảnh ${asset.titleVi}`}
              className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FFF8E7]/95 text-[#243447] text-xs font-semibold border border-[#C99A43] shadow cursor-pointer hover:bg-[#F6CD91]"
            >
              <Maximize2 className="w-3.5 h-3.5" /> Phóng to
            </button>
          )}
        </div>
        <div className="p-4 space-y-2">
          <h3 className="font-serif font-bold text-base text-[#243447] leading-snug">{asset.titleVi}</h3>
          <p className="text-xs text-[#4A433B] leading-relaxed">{asset.captionVi}</p>
          <div className="text-[11px] font-mono text-[#74513C] pt-1">
            Nguồn: {asset.creditVi} · {asset.license}
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 flex flex-wrap gap-2">
        <a
          href={asset.src}
          download
          className="inline-flex items-center justify-center gap-1.5 flex-1 min-h-[40px] px-3 py-1.5 rounded-xl bg-[#FFF8E7] text-[#243447] border border-[#C99A43] text-xs font-semibold hover:bg-[#F4E4C1]"
        >
          <Download className="w-3.5 h-3.5" /> Tải tư liệu gốc
        </a>
        {asset.relatedSimSlugs[0] && (
          <Link href={`/simulations/${asset.relatedSimSlugs[0]}`}>
            <AcademyButton variant="secondary">Mô phỏng →</AcademyButton>
          </Link>
        )}
      </div>
    </AcademyCard>
  );
}

export function DatasetDownloadCard({ dataset }: { dataset: ExperimentDataset }) {
  const [showTable, setShowTable] = useState(true);

  return (
    <AcademyCard className="p-4 sm:p-5 space-y-3 bg-[#FFFDF7]" data-testid={`dataset-card-${dataset.id}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#426B57]">
            <Database className="w-3.5 h-3.5" /> BỘ DỮ LIỆU THỰC NGHIỆM TẢI VỀ (.CSV / .JSON)
          </div>
          <h3 className="font-serif font-bold text-base sm:text-lg text-[#243447]">{dataset.titleVi}</h3>
          <p className="text-xs text-[#4A433B]">{dataset.descVi}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowTable((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F4E4C1]/60 border border-[#C99A43]/60 text-xs font-semibold text-[#243447] cursor-pointer"
        >
          <Table className="w-3.5 h-3.5" /> {showTable ? "Ẩn bảng xem trước" : "Xem bảng số liệu"}
        </button>
      </div>

      {showTable && (
        <div className="overflow-x-auto rounded-xl border border-[#C99A43]/45">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead className="bg-[#243447] text-[#F6CD91]">
              <tr>
                {dataset.previewHeaders.map((h) => (
                  <th key={h} className="px-3 py-2 font-semibold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dataset.previewRows.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-[#FFF8E7]" : "bg-[#FFFDF7]"}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-1.5 border-t border-[#C99A43]/25 text-[#243447] whitespace-nowrap">
                      {String(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span className="text-[11px] font-mono text-[#74513C]">Nguồn: {dataset.sourceVi}</span>
        <div className="flex flex-wrap gap-2">
          <a
            href={dataset.csvPath}
            download
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#426B57] text-[#FFF8E7] border border-[#2E5240] text-xs font-semibold hover:brightness-110"
          >
            <Download className="w-3.5 h-3.5" /> Tải dữ liệu .CSV
          </a>
          <a
            href={dataset.jsonPath}
            download
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#243447] text-[#F6CD91] border border-[#C99A43] text-xs font-semibold hover:brightness-110"
          >
            <Download className="w-3.5 h-3.5" /> Tải dữ liệu .JSON
          </a>
        </div>
      </div>
    </AcademyCard>
  );
}

export function VisualLightboxModal({
  asset,
  onClose,
}: {
  asset: RealVisualAsset | null;
  onClose: () => void;
}) {
  if (!asset) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B263B]/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={asset.titleVi}
    >
      <div
        className="max-w-4xl w-full rounded-3xl bg-[#FFFDF7] border-2 border-[#C99A43] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#243447] text-[#FFF8E7] border-b border-[#C99A43]/60">
          <div className="font-serif font-bold text-base sm:text-lg text-[#F6CD91] pr-4">{asset.titleVi}</div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp xem ảnh"
            className="p-1.5 rounded-lg bg-[#FFF8E7]/10 hover:bg-[#FFF8E7]/20 text-[#FFF8E7] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="bg-[#182232] flex items-center justify-center max-h-[65vh] overflow-hidden">
          <img src={asset.src} alt={asset.titleVi} className="max-h-[65vh] w-auto object-contain" />
        </div>
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <p className="text-sm text-[#282622] leading-relaxed">{asset.captionVi}</p>
            <div className="text-xs font-mono text-[#74513C]">
              Nguồn: {asset.creditVi} · Giấy phép: {asset.license}
            </div>
          </div>
          <a
            href={asset.src}
            download
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#426B57] text-[#FFF8E7] text-sm font-semibold hover:brightness-110"
          >
            <Download className="w-4 h-4" /> Tải xuống tư liệu
          </a>
        </div>
      </div>
    </div>
  );
}

interface ContextMediaShowcaseProps {
  simSlug?: string;
  subject?: SubjectId;
  lessonSlug?: string;
  liveTitle?: string;
  liveParams?: Record<string, number | string | boolean>;
  liveResults?: Record<string, number | string | boolean>;
}

export function ContextMediaShowcase({
  simSlug,
  subject,
  lessonSlug,
  liveTitle,
  liveParams,
  liveResults,
}: ContextMediaShowcaseProps) {
  const [tab, setTab] = useState<"youtube" | "videos" | "photos" | "datasets">("youtube");
  const [zoomAsset, setZoomAsset] = useState<RealVisualAsset | null>(null);

  const bundle = useMemo(
    () => getMediaBundleForContext({ simSlug, subject, lessonSlug }),
    [simSlug, subject, lessonSlug]
  );

  const downloadLiveCsv = () => {
    const entries: Array<[string, string, string]> = [];
    Object.entries(liveParams ?? {}).forEach(([k, v]) => entries.push(["Tham số đầu vào", k, String(v)]));
    Object.entries(liveResults ?? {}).forEach(([k, v]) => entries.push(["Kết quả đo được", k, String(v)]));
    if (entries.length === 0) return;

    const lines = ["\uFEFFloai,dai_luong,gia_tri", ...entries.map(([t, k, v]) => `"${t}","${k}","${v.replace(/"/g, '""')}"`)];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aetheria-${simSlug || lessonSlug || "ket-qua"}-live.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const hasLiveData =
    Object.keys(liveParams ?? {}).length > 0 || Object.keys(liveResults ?? {}).length > 0;

  return (
    <ParchmentPanel
      title="Tư Liệu Thực Tế: Video YouTube, Clip Ngoại Tuyến, Ảnh & Dữ Liệu Tải Về"
      subtitle="Quan sát thí nghiệm thật trên thế giới, xem ảnh kính hiển vi / NASA và tải ngay bảng số liệu CSV/JSON để tự phân tích."
      action={
        <div className="flex flex-wrap gap-2">
          {hasLiveData && (
            <button
              type="button"
              onClick={downloadLiveCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#426B57] text-[#FFF8E7] text-xs font-semibold border border-[#2E5240] cursor-pointer hover:brightness-110"
            >
              <Download className="w-3.5 h-3.5" /> Tải số liệu {liveTitle ? `(${liveTitle})` : ""} (.CSV)
            </button>
          )}
          <Link href="/media-hub" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFFDF7] border border-[#C99A43] text-xs font-semibold text-[#243447] hover:bg-[#F4E4C1]">
            Mở Toàn Kho Media →
          </Link>
        </div>
      }
    >
      <div className="space-y-5" data-testid="context-media-showcase">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("youtube")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === "youtube" ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/60"
            }`}
          >
            <Youtube className="w-4 h-4" /> Video Thí nghiệm YouTube ({bundle.videos.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("videos")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === "videos" ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/60"
            }`}
          >
            <Film className="w-4 h-4" /> Video .MP4 Ngoại tuyến ({bundle.clips.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("photos")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === "photos" ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/60"
            }`}
          >
            <Camera className="w-4 h-4" /> Ảnh &amp; Ảnh động Thực tế ({bundle.assets.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("datasets")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
              tab === "datasets" ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/60"
            }`}
          >
            <Database className="w-4 h-4" /> Dữ liệu Thực nghiệm Tải về ({bundle.datasets.length})
          </button>
        </div>

        {tab === "youtube" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bundle.videos.map((v) => (
              <YouTubeExperimentCard key={v.id} video={v} />
            ))}
          </div>
        )}

        {tab === "videos" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bundle.clips.map((c) => (
              <OfflineVideoCard key={c.id} clip={c} />
            ))}
          </div>
        )}

        {tab === "photos" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bundle.assets.map((a) => (
              <RealVisualAssetCard key={a.id} asset={a} onZoom={setZoomAsset} />
            ))}
          </div>
        )}

        {tab === "datasets" && (
          <div className="space-y-4">
            {bundle.datasets.map((d) => (
              <DatasetDownloadCard key={d.id} dataset={d} />
            ))}
          </div>
        )}
      </div>

      <VisualLightboxModal asset={zoomAsset} onClose={() => setZoomAsset(null)} />
    </ParchmentPanel>
  );
}

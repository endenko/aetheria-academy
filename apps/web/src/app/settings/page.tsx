"use client";
import React, { useEffect, useState } from "react";
import { AcademyButton, AcademyCard } from "@aetheria/ui";

export default function SettingsPage() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lowPerformanceMode, setLowPerformanceMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [fontScale, setFontScale] = useState(1);
  const [soundEffects, setSoundEffects] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        const p = d?.user?.preferences;
        if (p) {
          setReducedMotion(Boolean(p.reducedMotion));
          setLowPerformanceMode(Boolean(p.lowPerformanceMode));
          setHighContrast(Boolean(p.highContrast));
          setFontScale(Number(p.fontScale || 1));
          setSoundEffects(Boolean(p.soundEffects));
        }
      })
      .catch(() => {});
  }, []);

  const applyPrefsToDocument = (p: { reducedMotion: boolean; highContrast: boolean; fontScale: number }) => {
    document.documentElement.style.fontSize = `${Math.round(16 * p.fontScale)}px`;
    if (p.reducedMotion) document.documentElement.setAttribute("data-reduced-motion", "true");
    else document.documentElement.removeAttribute("data-reduced-motion");
    if (p.highContrast) document.documentElement.setAttribute("data-high-contrast", "true");
    else document.documentElement.removeAttribute("data-high-contrast");
  };

  const save = async () => {
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        preferences: { reducedMotion, lowPerformanceMode, highContrast, fontScale, soundEffects },
      }),
    });
    applyPrefsToDocument({ reducedMotion, highContrast, fontScale });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <h1 className="font-serif text-3xl font-bold text-[#243447]">Cài đặt Trợ năng, Hiệu năng & Quyền riêng tư</h1>
      <AcademyCard className="p-6 space-y-4">
        <label className="flex items-center justify-between p-3 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40">
          <div>
            <div className="font-semibold text-sm text-[#243447]">Giảm chuyển động (Reduced Motion)</div>
            <div className="text-xs text-[#5A4636]">Tắt các hiệu ứng lơ lửng và chuyển cảnh trang trí trên toàn trang.</div>
          </div>
          <input type="checkbox" checked={reducedMotion} onChange={(e) => setReducedMotion(e.target.checked)} />
        </label>

        <label className="flex items-center justify-between p-3 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40">
          <div>
            <div className="font-semibold text-sm text-[#243447]">Chế độ thiết bị cấu hình thấp</div>
            <div className="text-xs text-[#5A4636]">Giảm mật độ hạt và ưu tiên độ mượt 30–60 FPS ổn định.</div>
          </div>
          <input type="checkbox" checked={lowPerformanceMode} onChange={(e) => setLowPerformanceMode(e.target.checked)} />
        </label>

        <label className="flex items-center justify-between p-3 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40">
          <div>
            <div className="font-semibold text-sm text-[#243447]">Tăng tương phản chữ & viền</div>
            <div className="text-xs text-[#5A4636]">Hỗ trợ đọc rõ công thức và bảng số liệu hơn (áp dụng ngay).</div>
          </div>
          <input type="checkbox" checked={highContrast} onChange={(e) => setHighContrast(e.target.checked)} />
        </label>

        <label className="flex items-center justify-between p-3 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40">
          <div>
            <div className="font-semibold text-sm text-[#243447]">Âm thanh phản hồi thí nghiệm</div>
            <div className="text-xs text-[#5A4636]">Bật hoặc tắt hiệu ứng âm thanh nhẹ khi hoàn thành thử thách.</div>
          </div>
          <input type="checkbox" checked={soundEffects} onChange={(e) => setSoundEffects(e.target.checked)} />
        </label>

        <label className="block p-3 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40">
          <div className="flex justify-between text-sm font-semibold text-[#243447]">
            <span>Cỡ chữ hiển thị</span>
            <span className="font-mono">{Math.round(fontScale * 100)}% ({Math.round(16 * fontScale)}px)</span>
          </div>
          <input type="range" min={1} max={1.3} step={0.05} value={fontScale} onChange={(e) => setFontScale(Number(e.target.value))} className="w-full mt-2 accent-[#426B57]" />
        </label>

        <AcademyButton variant="primary" size="lg" className="w-full" onClick={save}>
          {saved ? "✓ Đã lưu cài đặt cá nhân!" : "Lưu cài đặt"}
        </AcademyButton>
      </AcademyCard>
    </div>
  );
}

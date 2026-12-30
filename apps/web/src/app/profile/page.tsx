"use client";
import React, { useEffect, useState } from "react";
import { computeLevelFromXp, STUDY_ROOM_ITEMS } from "@aetheria/educational-content";
import { AcademyButton, AcademyCard, CharacterAvatar, ParchmentPanel } from "@aetheria/ui";
import type { UserProfile } from "@aetheria/shared-types";

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [equipped, setEquipped] = useState<Record<string, string>>({
    bookshelf: "shelf-oak",
    desk: "desk-globe",
    observatory: "obs-telescope",
    wall: "wall-periodic",
    mascot: "mascot-scholar",
  });
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d?.user) {
          setProfile(d.user);
          if (d.user.equippedRoomItems) {
            setEquipped(d.user.equippedRoomItems);
          }
        }
      })
      .catch(() => {});
  }, []);

  const lv = computeLevelFromXp(profile?.xp ?? 285);

  const equipItem = async (slot: string, itemId: string) => {
    const next = { ...equipped, [slot]: itemId };
    setEquipped(next);
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ equippedRoomItems: next }),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <AcademyCard className="p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <CharacterAvatar character="lumi" state="Happy" size={78} />
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447]">{profile?.displayName || "Nguyên"}</h1>
            <p className="text-sm text-[#5A4636]">
              Lớp {profile?.grade ?? 10} · Cấp {lv.current.level}: {lv.current.titleVi} · {profile?.xp ?? 285} XP
            </p>
          </div>
        </div>
        {savedNotice && <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#426B57] text-[#FFF8E7]">Đã cập nhật phòng học!</span>}
      </AcademyCard>

      {/* Customizable Personal Study Room */}
      <ParchmentPanel
        title="Phòng Học Cá Nhân Aetheria (Personal Study Room)"
        subtitle="Trang trí góc nghiên cứu của riêng em bằng các vật phẩm mở khóa qua cấp bậc!"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 rounded-2xl border-2 border-[#C99A43] bg-gradient-to-b from-[#243447] via-[#3A4D63] to-[#74513C] p-4">
            <svg viewBox="0 0 420 260" className="w-full h-auto block" role="img" aria-label="Phòng học cá nhân của học sinh">
              {/* Wall poster */}
              <rect x="145" y="24" width="130" height="72" rx="6" fill={equipped.wall === "wall-star-map" ? "#192636" : "#FFF8E7"} stroke="#C99A43" strokeWidth="2.5" />
              <text x="210" y="64" textAnchor="middle" fontSize="11" fill={equipped.wall === "wall-star-map" ? "#F6CD91" : "#243447"} fontWeight="bold">
                {equipped.wall === "wall-star-map" ? "✦ Bản đồ Sao XVIII ✦" : "Bảng Tuần Hoàn 118"}
              </text>
              {/* Bookshelf */}
              <rect x="24" y="42" width="94" height="156" rx="6" fill={equipped.bookshelf === "shelf-gold" ? "#C99A43" : "#74513C"} stroke="#FFF8E7" strokeWidth="2" />
              <rect x="34" y="60" width="74" height="18" fill="#8C3B47" />
              <rect x="34" y="92" width="74" height="18" fill="#426B57" />
              <rect x="34" y="124" width="74" height="18" fill="#243447" />
              {/* Observatory window item (right) */}
              <circle cx="350" cy="82" r="36" fill="#182738" stroke="#C99A43" strokeWidth="3" />
              <text x="350" y="140" textAnchor="middle" fontSize="11" fill="#FFF8E7">
                {equipped.observatory === "obs-plant" ? "Dương xỉ Flora" : "Kính thiên văn"}
              </text>
              {/* Wooden desk */}
              <rect x="0" y="196" width="420" height="64" fill="#5D3E2C" />
              <text x="210" y="232" textAnchor="middle" fontSize="12" fill="#F6CD91" fontWeight="bold">
                Trên bàn: {STUDY_ROOM_ITEMS.find((i) => i.id === equipped.desk)?.nameVi}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {STUDY_ROOM_ITEMS.map((item) => {
              const isEquipped = equipped[item.slot] === item.id;
              const unlocked = lv.current.level >= item.unlockLevel;
              return (
                <AcademyCard key={item.id} className="p-3.5 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#74513C]">
                      <span>{item.slot}</span>
                      <span>Mở ở Cấp {item.unlockLevel}</span>
                    </div>
                    <div className="font-serif font-bold text-sm text-[#243447] mt-0.5">{item.nameVi}</div>
                    <p className="text-xs text-[#5A4636] mt-0.5">{item.descriptionVi}</p>
                  </div>
                  <AcademyButton
                    variant={isEquipped ? "gold" : "secondary"}
                    disabled={!unlocked}
                    onClick={() => equipItem(item.slot, item.id)}
                  >
                    {isEquipped ? "Đang trang trí" : unlocked ? "Trang bị vào phòng" : `Cần Cấp ${item.unlockLevel}`}
                  </AcademyButton>
                </AcademyCard>
              );
            })}
          </div>
        </div>
      </ParchmentPanel>
    </div>
  );
}

"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AcademyButton, AcademyCard, CharacterAvatar } from "@aetheria/ui";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("nguyen@aetheria.edu.vn");
  const [password, setPassword] = useState("aetheria123");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Đăng nhập chưa thành công.");
      return;
    }
    const role = data.user?.role;
    router.push(role === "teacher" ? "/teacher" : role === "admin" ? "/admin" : "/dashboard");
    router.refresh();
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <AcademyCard className="p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-4">
          <CharacterAvatar character="lumi" state="Happy" size={72} />
          <div>
            <h1 className="font-serif text-2xl font-bold text-[#243447]">Đăng nhập Học viện</h1>
            <p className="text-sm text-[#5A4636]">Tiếp tục sổ tay thí nghiệm và hành trình khám phá của em.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-semibold text-[#243447]">
            Email học viện
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-3.5 py-2.5 text-base"
            />
          </label>
          <label className="block text-sm font-semibold text-[#243447]">
            Mật khẩu
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-3.5 py-2.5 text-base"
            />
          </label>
          {error && <div className="rounded-xl bg-[#8C3B47]/15 text-[#8C3B47] px-3.5 py-2.5 text-sm font-medium">{error}</div>}
          <AcademyButton type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
            {loading ? "Đang xác thực..." : "Đăng nhập"}
          </AcademyButton>
        </form>

        <div className="rounded-xl bg-[#F4E4C1]/55 border border-[#C99A43]/50 p-3.5 text-xs space-y-1.5">
          <div className="font-bold text-[#243447]">Tài khoản trải nghiệm nhanh (Mật khẩu: aetheria123):</div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { setEmail("nguyen@aetheria.edu.vn"); setPassword("aetheria123"); }} className="underline text-[#426B57] font-semibold cursor-pointer">Học sinh (Nguyên)</button>
            <button type="button" onClick={() => { setEmail("giaovien@aetheria.edu.vn"); setPassword("aetheria123"); }} className="underline text-[#243447] font-semibold cursor-pointer">Giáo viên (Cô Minh Anh)</button>
            <button type="button" onClick={() => { setEmail("admin@aetheria.edu.vn"); setPassword("aetheria123"); }} className="underline text-[#8C3B47] font-semibold cursor-pointer">Quản trị viên</button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-sm pt-2 border-t border-[#C99A43]/30">
          <Link href="/forgot-password" className="text-[#8C3B47] hover:underline">Quên mật khẩu?</Link>
          <Link href="/register" className="font-semibold text-[#426B57] hover:underline">Tạo tài khoản mới</Link>
        </div>

        <Link href="/dashboard" className="block">
          <AcademyButton variant="secondary" className="w-full">
            Tiếp tục với Chế độ Khách (Không cần đăng nhập)
          </AcademyButton>
        </Link>
      </AcademyCard>
    </div>
  );
}

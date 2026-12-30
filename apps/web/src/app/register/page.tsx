"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AcademyButton, AcademyCard, CharacterAvatar } from "@aetheria/ui";

export default function RegisterPage() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "teacher">("student");
  const [grade, setGrade] = useState(10);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ displayName, email, password, role, grade }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Đăng ký chưa thành công.");
      return;
    }
    router.push("/onboarding");
    router.refresh();
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <AcademyCard className="p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-4">
          <CharacterAvatar character="aurelius" state="Encouraging" size={72} />
          <div>
            <h1 className="font-serif text-2xl font-bold text-[#243447]">Ghi danh vào Học viện</h1>
            <p className="text-sm text-[#5A4636]">Chỉ thu thập thông tin tối thiểu để cá nhân hóa bài học.</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-semibold text-[#243447]">
            Tên hiển thị
            <input required value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Ví dụ: Minh Khôi" className="mt-1 w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-3.5 py-2.5" />
          </label>
          <label className="block text-sm font-semibold text-[#243447]">
            Email
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@hocsinh.vn" className="mt-1 w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-3.5 py-2.5" />
          </label>
          <label className="block text-sm font-semibold text-[#243447]">
            Mật khẩu (tối thiểu 6 ký tự)
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-3.5 py-2.5" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-semibold text-[#243447]">
              Vai trò
              <select value={role} onChange={(e) => setRole(e.target.value as "student" | "teacher")} className="mt-1 w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] p-2.5">
                <option value="student">Học sinh</option>
                <option value="teacher">Giáo viên</option>
              </select>
            </label>
            <label className="block text-sm font-semibold text-[#243447]">
              Khối lớp
              <select value={grade} onChange={(e) => setGrade(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] p-2.5">
                {[6, 7, 8, 9, 10, 11, 12].map((g) => (
                  <option key={g} value={g}>Lớp {g}</option>
                ))}
              </select>
            </label>
          </div>
          {error && <div className="rounded-xl bg-[#8C3B47]/15 text-[#8C3B47] px-3.5 py-2 text-sm">{error}</div>}
          <AcademyButton type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
            {loading ? "Đang tạo hồ sơ..." : "Tạo tài khoản & Chọn lớp học"}
          </AcademyButton>
        </form>
        <p className="text-center text-sm text-[#5A4636]">
          Đã có tài khoản? <Link href="/login" className="font-semibold text-[#426B57] underline">Đăng nhập</Link>
        </p>
      </AcademyCard>
    </div>
  );
}

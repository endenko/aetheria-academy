"use client";
import React, { useState } from "react";
import Link from "next/link";
import { AcademyButton, AcademyCard } from "@aetheria/ui";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    setMsg(data.messageVi || data.error || "Đã gửi yêu cầu khôi phục.");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <AcademyCard className="p-6 sm:p-8 space-y-5">
        <h1 className="font-serif text-2xl font-bold text-[#243447]">Khôi phục mật khẩu</h1>
        <p className="text-sm text-[#5A4636]">Nhập email đã đăng ký để tạo mã khôi phục an toàn.</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@aetheria.edu.vn" className="w-full rounded-xl border border-[#C99A43]/60 bg-[#FFF8E7] px-3.5 py-2.5" />
          <AcademyButton type="submit" variant="primary" className="w-full" disabled={loading}>
            {loading ? "Đang xử lý..." : "Gửi yêu cầu đặt lại mật khẩu"}
          </AcademyButton>
        </form>
        {msg && <div className="rounded-xl bg-[#426B57]/15 text-[#2E5240] p-3 text-sm font-medium">{msg}</div>}
        <Link href="/login" className="block text-center text-sm text-[#426B57] underline">Quay lại Đăng nhập</Link>
      </AcademyCard>
    </div>
  );
}

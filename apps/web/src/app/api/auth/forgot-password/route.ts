import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { forgotPasswordSchema } from "@aetheria/validation";
import { readDb, writeDb } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = forgotPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Địa chỉ email không hợp lệ." }, { status: 400 });
  }
  const db = readDb();
  const user = db.users.find((u) => u.email.toLowerCase() === parsed.data.email.trim().toLowerCase());
  if (user) {
    user.resetToken = crypto.randomBytes(12).toString("hex");
    writeDb(db);
  }
  // Never leak whether email exists while giving clear confirmation
  return NextResponse.json({
    ok: true,
    messageVi: "Nếu email tồn tại trong Học viện Aetheria, hướng dẫn đặt lại mật khẩu đã được tạo và ghi nhận an toàn.",
  });
}

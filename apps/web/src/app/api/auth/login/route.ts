import { NextResponse } from "next/server";
import { loginSchema } from "@aetheria/validation";
import { readDb, sanitizeUser, verifyPassword } from "@/lib/db";
import { SESSION_COOKIE, signSessionToken } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Thông tin đăng nhập không hợp lệ." }, { status: 400 });
  }
  const db = readDb();
  const user = db.users.find((u) => u.email.toLowerCase() === parsed.data.email.trim().toLowerCase());
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash, user.passwordSalt)) {
    return NextResponse.json({ error: "Email hoặc mật khẩu chưa chính xác." }, { status: 401 });
  }
  const res = NextResponse.json({ user: sanitizeUser(user) });
  res.cookies.set(SESSION_COOKIE, signSessionToken(user.id), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return res;
}

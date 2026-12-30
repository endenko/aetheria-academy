import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { registerSchema } from "@aetheria/validation";
import { hashPassword, readDb, sanitizeUser, writeDb } from "@/lib/db";
import { SESSION_COOKIE, signSessionToken } from "@/lib/auth";
import type { GradeLevel } from "@aetheria/shared-types";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ." }, { status: 400 });
  }
  const db = readDb();
  const normalizedEmail = parsed.data.email.trim().toLowerCase();
  if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return NextResponse.json({ error: "Email này đã được đăng ký tại Học viện Aetheria." }, { status: 409 });
  }
  const { hash, salt } = hashPassword(parsed.data.password);
  const newUser = {
    id: `usr-${crypto.randomUUID().slice(0, 8)}`,
    email: normalizedEmail,
    displayName: parsed.data.displayName.trim(),
    role: parsed.data.role,
    grade: parsed.data.grade as GradeLevel,
    favoriteSubjects: ["physics", "chemistry", "mathematics"] as ("physics" | "chemistry" | "mathematics")[],
    learningGoalVi: "Khám phá khoa học tương tác mỗi ngày.",
    xp: 20,
    level: 1,
    streakDays: 1,
    completedLessons: [],
    completedSimulations: [],
    unlockedAchievements: [],
    unlockedRoomItems: ["shelf-oak", "desk-lamp", "obs-telescope", "wall-periodic", "mascot-scholar"],
    equippedRoomItems: {
      bookshelf: "shelf-oak",
      desk: "desk-lamp",
      observatory: "obs-telescope",
      wall: "wall-periodic",
      mascot: "mascot-scholar",
    },
    preferences: {
      reducedMotion: false,
      lowPerformanceMode: false,
      highContrast: false,
      fontScale: 1,
      soundEffects: true,
    },
    createdAt: new Date().toISOString(),
    passwordHash: hash,
    passwordSalt: salt,
  };
  db.users.push(newUser);
  writeDb(db);

  const res = NextResponse.json({ user: sanitizeUser(newUser) }, { status: 201 });
  res.cookies.set(SESSION_COOKIE, signSessionToken(newUser.id), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return res;
}

import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { awardXpOnce, readDb, sanitizeUser, writeDb } from "@/lib/db";
import type { GradeLevel, SubjectId } from "@aetheria/shared-types";

export async function GET() {
  const current = await getCurrentUser();
  const db = readDb();
  const effectiveUserId = current.id === "guest" ? "usr-student-nguyen" : current.id;
  const stored = db.users.find((u) => u.id === effectiveUserId);
  const profile = stored ? sanitizeUser(stored) : current;
  return NextResponse.json({
    user: profile,
    isDemoSession: current.id === "guest",
    experimentsCount: db.experiments.filter((e) => e.userId === effectiveUserId).length,
    notesCount: db.notes.filter((n) => n.userId === effectiveUserId).length,
    quizAttempts: db.quizAttempts.filter((q) => q.userId === effectiveUserId),
  });
}

export async function PATCH(req: Request) {
  const current = await getCurrentUser();
  const body = await req.json().catch(() => ({}));
  const effectiveUserId = current.id === "guest" ? "usr-student-nguyen" : current.id;

  const db = readDb();
  const user = db.users.find((u) => u.id === effectiveUserId);
  if (!user) return NextResponse.json({ error: "Không tìm thấy hồ sơ." }, { status: 404 });

  if (typeof body.displayName === "string" && body.displayName.trim().length >= 2) {
    user.displayName = body.displayName.trim();
  }
  if (typeof body.grade === "number" && body.grade >= 6 && body.grade <= 12) {
    user.grade = body.grade as GradeLevel;
  }
  if (Array.isArray(body.favoriteSubjects) && body.favoriteSubjects.length > 0) {
    user.favoriteSubjects = body.favoriteSubjects as SubjectId[];
  }
  if (typeof body.learningGoalVi === "string") {
    user.learningGoalVi = body.learningGoalVi.slice(0, 200);
  }
  if (body.preferences && typeof body.preferences === "object") {
    user.preferences = { ...user.preferences, ...body.preferences };
  }
  if (body.equippedRoomItems && typeof body.equippedRoomItems === "object") {
    user.equippedRoomItems = { ...user.equippedRoomItems, ...body.equippedRoomItems };
  }
  if (typeof body.completeLessonSlug === "string" && !user.completedLessons.includes(body.completeLessonSlug)) {
    user.completedLessons.push(body.completeLessonSlug);
    awardXpOnce(db, user.id, `lesson:${body.completeLessonSlug}`, 20);
  }
  if (typeof body.awardActivityKey === "string" && typeof body.xpAmount === "number") {
    awardXpOnce(db, user.id, body.awardActivityKey, Math.min(100, body.xpAmount));
  }
  if (typeof body.unlockAchievement === "string" && !user.unlockedAchievements.includes(body.unlockAchievement)) {
    user.unlockedAchievements.push(body.unlockAchievement);
  }

  writeDb(db);
  return NextResponse.json({ user: sanitizeUser(user) });
}

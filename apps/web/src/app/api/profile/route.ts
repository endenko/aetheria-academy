import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { awardXpOnce, readDb, sanitizeUser, writeDb } from "@/lib/db";
import type { GradeLevel, SubjectId } from "@aetheria/shared-types";

export async function GET() {
  const user = await getCurrentUser();
  const db = readDb();
  const effectiveUserId = user.id === "guest" ? "usr-student-nguyen" : user.id;
  return NextResponse.json({
    user,
    experimentsCount: db.experiments.filter((e) => e.userId === effectiveUserId).length,
    notesCount: db.notes.filter((n) => n.userId === effectiveUserId).length,
    quizAttempts: db.quizAttempts.filter((q) => q.userId === effectiveUserId),
  });
}

export async function PATCH(req: Request) {
  const current = await getCurrentUser();
  const body = await req.json().catch(() => ({}));
  if (current.role === "guest") {
    return NextResponse.json({
      user: {
        ...current,
        displayName: body.displayName ?? current.displayName,
        grade: body.grade ?? current.grade,
        favoriteSubjects: body.favoriteSubjects ?? current.favoriteSubjects,
        learningGoalVi: body.learningGoalVi ?? current.learningGoalVi,
        preferences: body.preferences ? { ...current.preferences, ...body.preferences } : current.preferences,
        equippedRoomItems: body.equippedRoomItems
          ? { ...current.equippedRoomItems, ...body.equippedRoomItems }
          : current.equippedRoomItems,
      },
      guestMode: true,
    });
  }

  const db = readDb();
  const user = db.users.find((u) => u.id === current.id);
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

import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { getQuizById, gradeQuiz, QUIZ_BANK, type SubmittedAnswer } from "@aetheria/assessment-engine";
import { getCurrentUser } from "@/lib/auth";
import { awardXpOnce, readDb, writeDb } from "@/lib/db";

export async function GET() {
  const user = await getCurrentUser();
  const db = readDb();
  const ownerId = user.id === "guest" ? "usr-student-nguyen" : user.id;
  return NextResponse.json({
    quizzes: QUIZ_BANK.map((q) => ({
      id: q.id,
      titleVi: q.titleVi,
      subject: q.subject,
      grade: q.grade,
      timeLimitMinutes: q.timeLimitMinutes,
      questionCount: q.questions.length,
    })),
    attempts: db.quizAttempts.filter((a) => a.userId === ownerId),
  });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  const body = (await req.json().catch(() => null)) as { quizId?: string; answers?: SubmittedAnswer[] } | null;
  if (!body?.quizId || !Array.isArray(body.answers)) {
    return NextResponse.json({ error: "Thiếu mã bài kiểm tra hoặc danh sách câu trả lời." }, { status: 400 });
  }
  const quiz = getQuizById(body.quizId);
  if (!quiz) {
    return NextResponse.json({ error: "Không tìm thấy bài kiểm tra." }, { status: 404 });
  }
  const report = gradeQuiz(quiz, body.answers);
  const db = readDb();
  const ownerId = user.id === "guest" ? "usr-student-nguyen" : user.id;
  const attempt = {
    id: `qa-${crypto.randomUUID().slice(0, 8)}`,
    userId: ownerId,
    quizId: quiz.id,
    scorePercent: report.scorePercent,
    correctCount: report.correctCount,
    totalQuestions: report.totalQuestions,
    xpEarned: report.totalXpEarned,
    detectedMisconceptions: report.detectedMisconceptions,
    createdAt: new Date().toISOString(),
  };
  db.quizAttempts.unshift(attempt);
  const xpRes = awardXpOnce(db, ownerId, `quiz:${quiz.id}`, report.totalXpEarned);
  writeDb(db);
  return NextResponse.json({ report, attempt, xp: xpRes });
}

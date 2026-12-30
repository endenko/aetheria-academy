import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { assignmentCreateSchema, classroomCreateSchema } from "@aetheria/validation";
import { getCurrentUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";
import type { GradeLevel } from "@aetheria/shared-types";

export async function GET() {
  const user = await getCurrentUser();
  const db = readDb();
  const isStaff = user.role === "teacher" || user.role === "admin";
  const effectiveUserId = user.id === "guest" ? "usr-student-nguyen" : user.id;

  const classrooms = isStaff
    ? db.classrooms
    : db.classrooms.filter((c) => c.memberIds.includes(effectiveUserId) || c.teacherId === effectiveUserId);

  const allowedIds = new Set(classrooms.map((c) => c.id));
  const assignments = db.assignments.filter((a) => allowedIds.has(a.classroomId));
  const polls = db.polls.filter((p) => allowedIds.has(p.classroomId));
  const students = db.users
    .filter((u) => u.role === "student")
    .map((u) => ({
      id: u.id,
      displayName: u.displayName,
      grade: u.grade,
      xp: u.xp,
      level: u.level,
      completedLessons: u.completedLessons.length,
      completedSimulations: u.completedSimulations.length,
    }));

  return NextResponse.json({ classrooms, assignments, polls, students });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  const body = await req.json().catch(() => ({}));
  const db = readDb();
  const effectiveUserId = user.id === "guest" ? "usr-student-nguyen" : user.id;

  if (body.action === "join") {
    const code = String(body.inviteCode || "").trim().toUpperCase();
    const cls = db.classrooms.find((c) => c.inviteCode.toUpperCase() === code);
    if (!cls) return NextResponse.json({ error: "Mã mời lớp học không tồn tại." }, { status: 404 });
    if (!cls.memberIds.includes(effectiveUserId)) {
      cls.memberIds.push(effectiveUserId);
      writeDb(db);
    }
    return NextResponse.json({ classroom: cls });
  }

  if (body.action === "create_assignment") {
    const parsed = assignmentCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Bài tập không hợp lệ." }, { status: 400 });
    }
    const asg = {
      id: `asg-${crypto.randomUUID().slice(0, 8)}`,
      classroomId: parsed.data.classroomId,
      title: parsed.data.title,
      type: parsed.data.type,
      targetSlug: parsed.data.targetSlug,
      dueDate: parsed.data.dueDate,
      instructions: parsed.data.instructions || "",
      submissions: [],
      createdAt: new Date().toISOString(),
    };
    db.assignments.unshift(asg);
    writeDb(db);
    return NextResponse.json({ assignment: asg }, { status: 201 });
  }

  if (body.action === "create_poll") {
    const poll = {
      id: `poll-${crypto.randomUUID().slice(0, 8)}`,
      classroomId: String(body.classroomId || db.classrooms[0]?.id || "cls-10a1-physics"),
      questionVi: String(body.questionVi || "Dự đoán kết quả thí nghiệm tiếp theo?"),
      options: Array.isArray(body.options) && body.options.length >= 2 ? body.options.map(String) : ["Tăng lên", "Giữ nguyên", "Giảm xuống"],
      votes: {},
      revealed: false,
      simulationSlug: body.simulationSlug,
      syncedParams: body.syncedParams,
      createdAt: new Date().toISOString(),
    };
    db.polls.unshift(poll);
    writeDb(db);
    return NextResponse.json({ poll }, { status: 201 });
  }

  if (body.action === "vote_poll") {
    const poll = db.polls.find((p) => p.id === body.pollId);
    if (!poll) return NextResponse.json({ error: "Không tìm thấy bình chọn." }, { status: 404 });
    poll.votes[effectiveUserId] = Number(body.optionIndex ?? 0);
    writeDb(db);
    return NextResponse.json({ poll });
  }

  if (body.action === "reveal_poll") {
    const poll = db.polls.find((p) => p.id === body.pollId);
    if (!poll) return NextResponse.json({ error: "Không tìm thấy bình chọn." }, { status: 404 });
    poll.revealed = !poll.revealed;
    writeDb(db);
    return NextResponse.json({ poll });
  }

  // Default: create classroom
  const parsed = classroomCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Thông tin lớp học không hợp lệ." }, { status: 400 });
  }
  const code = `AETH-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const cls = {
    id: `cls-${crypto.randomUUID().slice(0, 8)}`,
    teacherId: user.id === "guest" ? "usr-teacher-minh" : user.id,
    teacherName: user.role === "teacher" || user.role === "admin" ? user.displayName : "Cô Minh Anh",
    name: parsed.data.name,
    grade: parsed.data.grade as GradeLevel,
    subject: parsed.data.subject,
    description: parsed.data.description || "",
    inviteCode: code,
    memberIds: ["usr-student-nguyen"],
    createdAt: new Date().toISOString(),
  };
  db.classrooms.unshift(cls);
  writeDb(db);
  return NextResponse.json({ classroom: cls }, { status: 201 });
}

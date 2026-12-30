import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { contentAdminSchema } from "@aetheria/validation";
import { getCurrentUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";
import type { GradeLevel } from "@aetheria/shared-types";

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    customContent: db.customContent,
    auditLogs: db.auditLogs.slice(0, 40),
    usersCount: db.users.length,
    classroomsCount: db.classrooms.length,
  });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  const body = await req.json().catch(() => null);
  const parsed = contentAdminSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Dữ liệu nội dung không hợp lệ." }, { status: 400 });
  }
  const db = readDb();
  const now = new Date().toISOString();
  const existingIdx = db.customContent.findIndex((c) => c.slug === parsed.data.slug);
  const entry = {
    slug: parsed.data.slug,
    titleVi: parsed.data.titleVi,
    subject: parsed.data.subject,
    grade: parsed.data.grade as GradeLevel,
    status: parsed.data.status,
    summaryVi: parsed.data.summaryVi,
    updatedBy: user.displayName,
    updatedAt: now,
  };
  if (existingIdx >= 0) {
    db.customContent[existingIdx] = entry;
  } else {
    db.customContent.unshift(entry);
  }
  db.auditLogs.unshift({
    id: `aud-${crypto.randomUUID().slice(0, 8)}`,
    actorId: user.id,
    actorName: user.displayName,
    action: existingIdx >= 0 ? "UPDATE_CONTENT" : "CREATE_CONTENT",
    targetRef: parsed.data.slug,
    details: `Cập nhật trạng thái "${parsed.data.status}" cho "${parsed.data.titleVi}"`,
    createdAt: now,
  });
  writeDb(db);
  return NextResponse.json({ entry }, { status: 201 });
}

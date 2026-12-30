import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { noteCreateSchema } from "@aetheria/validation";
import { getCurrentUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";

export async function GET() {
  const user = await getCurrentUser();
  const db = readDb();
  const ownerId = user.id === "guest" ? "usr-student-nguyen" : user.id;
  const notes = db.notes
    .filter((n) => n.userId === ownerId)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return NextResponse.json({ notes });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  const body = await req.json().catch(() => null);
  const parsed = noteCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Ghi chú không hợp lệ." }, { status: 400 });
  }
  const db = readDb();
  const ownerId = user.id === "guest" ? "usr-student-nguyen" : user.id;
  const now = new Date().toISOString();
  const note = {
    id: `note-${crypto.randomUUID().slice(0, 8)}`,
    userId: ownerId,
    ...parsed.data,
    createdAt: now,
    updatedAt: now,
  };
  db.notes.unshift(note);
  writeDb(db);
  return NextResponse.json({ note }, { status: 201 });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Thiếu mã ghi chú." }, { status: 400 });
  const db = readDb();
  db.notes = db.notes.filter((n) => n.id !== id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}

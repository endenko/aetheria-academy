import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { experimentSaveSchema } from "@aetheria/validation";
import { getCurrentUser } from "@/lib/auth";
import { awardXpOnce, readDb, writeDb } from "@/lib/db";

export async function GET() {
  const user = await getCurrentUser();
  const db = readDb();
  const targetId = user.id === "guest" ? "usr-student-nguyen" : user.id;
  const experiments = db.experiments
    .filter((e) => e.userId === targetId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return NextResponse.json({ experiments });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  const body = await req.json().catch(() => null);
  const parsed = experimentSaveSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Dữ liệu thí nghiệm không hợp lệ." }, { status: 400 });
  }
  const db = readDb();
  const ownerId = user.id === "guest" ? "usr-student-nguyen" : user.id;
  const record = {
    id: `exp-${crypto.randomUUID().slice(0, 8)}`,
    userId: ownerId,
    name: parsed.data.name,
    simulationId: parsed.data.simulationId,
    subject: parsed.data.subject,
    lessonSlug: parsed.data.lessonSlug,
    hypothesis: parsed.data.hypothesis || "",
    studentExplanation: parsed.data.studentExplanation || "",
    conclusion: parsed.data.conclusion || "",
    initialParameters: parsed.data.initialParameters,
    finalParameters: parsed.data.finalParameters,
    results: parsed.data.results,
    relatedFormulas: parsed.data.relatedFormulas || [],
    createdAt: new Date().toISOString(),
  };
  db.experiments.unshift(record);
  const owner = db.users.find((u) => u.id === ownerId);
  if (owner && !owner.completedSimulations.includes(parsed.data.simulationId)) {
    owner.completedSimulations.push(parsed.data.simulationId);
  }
  const xp = awardXpOnce(db, ownerId, `sim:${parsed.data.simulationId}`, 15);
  writeDb(db);
  return NextResponse.json({ experiment: record, xp }, { status: 201 });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Thiếu mã thí nghiệm." }, { status: 400 });
  const db = readDb();
  db.experiments = db.experiments.filter((e) => e.id !== id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}

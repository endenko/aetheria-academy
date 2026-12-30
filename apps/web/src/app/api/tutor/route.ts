import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { tutorRequestSchema } from "@aetheria/validation";
import { generateLumiReply } from "@/lib/tutor";
import type { GradeLevel, TutorContext } from "@aetheria/shared-types";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = tutorRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Câu hỏi chưa hợp lệ." }, { status: 400 });
  }

  const ctx: TutorContext | undefined = parsed.data.context
    ? {
        ...parsed.data.context,
        grade: parsed.data.context.grade as GradeLevel,
      }
    : undefined;

  const reply = generateLumiReply(parsed.data.message, ctx);
  return NextResponse.json({
    message: {
      id: `lumi-${crypto.randomUUID().slice(0, 8)}`,
      role: "assistant",
      timestamp: new Date().toISOString(),
      ...reply,
    },
    provider: process.env.LUMI_AI_PROVIDER || "local-verified-engine",
  });
}

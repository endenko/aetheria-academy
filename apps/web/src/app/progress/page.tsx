"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { QUIZ_BANK } from "@aetheria/assessment-engine";
import { LESSONS } from "@aetheria/educational-content";
import { SIMULATION_CATALOG } from "@aetheria/simulation-core";
import type { SubjectId, UserProfile } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard, ProgressRing } from "@aetheria/ui";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const SUBJECT_META: Array<{ id: SubjectId; label: string }> = [
  { id: "physics", label: "Vật lý" },
  { id: "chemistry", label: "Hóa học" },
  { id: "mathematics", label: "Toán học" },
  { id: "biology", label: "Sinh học" },
  { id: "astronomy", label: "Thiên văn" },
];

export default function ProgressPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [attempts, setAttempts] = useState<Array<{ id: string; quizId: string; scorePercent: number; createdAt: string }>>([]);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d?.user) setProfile(d.user);
        setAttempts(d.quizAttempts ?? []);
      })
      .catch(() => {});
  }, []);

  const masteryBySubject = useMemo(() => {
    const completedSims = new Set(profile?.completedSimulations ?? []);
    const completedLes = new Set(profile?.completedLessons ?? []);
    return SUBJECT_META.map(({ id, label }) => {
      const simCount = SIMULATION_CATALOG.filter((s) => s.subject === id && completedSims.has(s.slug)).length;
      const lesCount = LESSONS.filter((l) => l.subject === id && completedLes.has(l.slug)).length;
      const subjectQuizzes = attempts.filter((a) => {
        const q = QUIZ_BANK.find((qb) => qb.id === a.quizId);
        return q?.subject === id;
      });
      const avgQuiz =
        subjectQuizzes.length > 0
          ? Math.round(subjectQuizzes.reduce((s, x) => s + x.scorePercent, 0) / subjectQuizzes.length)
          : 0;
      // Honest mastery score: quiz average + progress points from completed sims/lessons (capped 100%)
      const mastery = Math.min(100, Math.round(avgQuiz * 0.7 + Math.min(30, simCount * 10 + lesCount * 8)));
      return { subject: label, mastery, completedCount: simCount + lesCount };
    });
  }, [profile, attempts]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#243447]">Tiến Độ Học Tập & Phân Tích Năng Lực</h1>
        <p className="text-[#5A4636] mt-1">
          Tính toán trực tiếp từ kết quả bài kiểm tra, bài học và thí nghiệm đã lưu của em (không dùng số liệu giả).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <AcademyCard className="lg:col-span-7 p-6">
          <h2 className="font-serif text-xl font-bold text-[#243447] mb-1">Mức độ thành thạo theo môn (%)</h2>
          <p className="text-xs text-[#74513C] mb-4">
            Hoàn thành thêm bài kiểm tra và thí nghiệm ở từng môn để nâng điểm thành thạo thực tế.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={masteryBySubject}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8D8B5" />
                <XAxis dataKey="subject" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="mastery" name="Thành thạo (%)" fill="#243447" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AcademyCard>

        <AcademyCard className="lg:col-span-5 p-6 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#243447]">Lịch sử Bài kiểm tra ({attempts.length})</h2>
          {attempts.length === 0 ? (
            <p className="text-sm text-[#5A4636]">Em chưa hoàn thành bài kiểm tra nào. Hãy thử làm một đề kiểm tra ngay!</p>
          ) : (
            <div className="space-y-2.5">
              {attempts.map((a) => {
                const quizInfo = QUIZ_BANK.find((q) => q.id === a.quizId);
                return (
                  <div key={a.id} className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-semibold text-sm text-[#243447]">{quizInfo?.titleVi ?? a.quizId}</div>
                      <div className="text-xs text-[#74513C]">{new Date(a.createdAt).toLocaleDateString("vi-VN")}</div>
                    </div>
                    <ProgressRing percent={a.scorePercent} size={52} />
                  </div>
                );
              })}
            </div>
          )}
          <Link href="/practice" className="block">
            <AcademyButton variant="primary" className="w-full">Làm thêm bài luyện tập</AcademyButton>
          </Link>
        </AcademyCard>
      </div>
    </div>
  );
}

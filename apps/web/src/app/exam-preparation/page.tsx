import React from "react";
import Link from "next/link";
import { FORMULA_LIBRARY } from "@aetheria/formula-engine";
import { PRACTICE_QUESTION_BANK, QUIZ_BANK } from "@aetheria/assessment-engine";
import { AcademyButton, AcademyCard, MathFormula, ParchmentPanel } from "@aetheria/ui";
import { ExamPrepStudio } from "@/components/ExamPrepStudio";

export default function ExamPreparationPage() {
  const keyFormulas = FORMULA_LIBRARY.slice(0, 8);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="rounded-3xl observatory-night text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="text-xs font-mono text-[#F6CD91] mb-1">
            {QUIZ_BANK.length} Bộ đề chuẩn · {PRACTICE_QUESTION_BANK.length.toLocaleString("vi-VN")} Câu hỏi xác định · {FORMULA_LIBRARY.length} Công thức
          </div>
          <h1 className="font-serif text-3xl font-bold">Trung tâm Luyện thi THCS (Lớp 9) & Tốt nghiệp THPT (Lớp 12)</h1>
          <p className="text-sm text-[#F4E4C1]/85 mt-1">
            Ôn tập có hệ thống bằng thẻ lật ghi nhớ chủ động (Active Recall), đề thi thử bấm giờ 5 câu và bộ đề phân hóa 4 mức độ.
          </p>
        </div>
        <Link href="/tutor">
          <AcademyButton variant="gold">Hỏi chiến lược ôn thi Lumi AI →</AcademyButton>
        </Link>
      </div>

      {/* Interactive Flashcards & Timed Mock Sprint */}
      <ExamPrepStudio />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ParchmentPanel title="Lộ trình Ôn thi vào Lớp 10 (Toán & KHTN 9)">
          <ul className="list-disc pl-5 text-sm space-y-1.5 text-[#282622]">
            <li>Toán 9: Hàm số bậc hai Parabol, Định lý Viète, Hình học đường tròn & Hình nón/trụ/cầu.</li>
            <li>Vật lý 9: Định luật Ohm, Mạch nối tiếp/song song, Công suất điện, Khúc xạ & Thấu kính.</li>
            <li>Hóa học 9: Thang pH, Cân bằng phương trình, Mol & Nồng độ dung dịch.</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/quiz/quiz-exam-grade9"><AcademyButton variant="primary">Đề Ôn thi Lớp 10 Tổng hợp</AcademyButton></Link>
            <Link href="/quiz/quiz-math-geometry"><AcademyButton variant="secondary">Đề luyện Toán 9–10</AcademyButton></Link>
            <Link href="/quiz/quiz-chemistry-essentials"><AcademyButton variant="secondary">Đề luyện Hóa học</AcademyButton></Link>
          </div>
        </ParchmentPanel>

        <ParchmentPanel title="Lộ trình Luyện thi Tốt nghiệp THPT (Lớp 10–12)">
          <ul className="list-disc pl-5 text-sm space-y-1.5 text-[#282622]">
            <li>Vật lý THPT: Ba định luật Newton, Con lắc đơn RK4, Sóng cơ, Khí lý tưởng, Quang điện Einstein.</li>
            <li>Hóa học THPT: Cấu hình electron, Cân bằng hóa học, pH logarit, Pin điện hóa Galvani.</li>
            <li>Toán THPT: Đạo hàm tiếp tuyến, Tích phân Riemann, Hình học không gian Oxyz.</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/quiz/quiz-exam-grade12"><AcademyButton variant="primary">Đề Luyện thi THPT Quốc gia</AcademyButton></Link>
            <Link href="/quiz/quiz-newton-laws"><AcademyButton variant="secondary">Đề tổng hợp Vật lý</AcademyButton></Link>
            <Link href="/explore/reverse-simulation"><AcademyButton variant="gold">Luyện bài toán ngược</AcademyButton></Link>
          </div>
        </ParchmentPanel>
      </div>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#243447]">Sổ tay Công thức Trọng tâm Luyện thi</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {keyFormulas.map((f) => (
            <Link key={f.id} href={`/formulas/${f.slug}`}>
              <AcademyCard className="p-4 h-full hover:border-[#243447] transition-colors">
                <div className="font-serif font-bold text-sm text-[#243447]">{f.nameVi}</div>
                <div className="my-2 text-center"><MathFormula latex={f.latex} /></div>
                <div className="text-xs text-[#426B57] font-semibold">Chạm để luyện tính →</div>
              </AcademyCard>
            </Link>
          ))}
        </div>
      </section>

      <div className="text-xs text-[#74513C]">
        Hiện có {QUIZ_BANK.length} bộ đề mẫu chấm tự động, {PRACTICE_QUESTION_BANK.length.toLocaleString("vi-VN")} câu hỏi luyện tập xác định và {FORMULA_LIBRARY.length} công thức tương tác phục vụ ôn tập.
      </div>
    </div>
  );
}

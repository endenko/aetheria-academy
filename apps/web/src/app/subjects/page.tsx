import React from "react";
import Link from "next/link";
import { getCatalogStats } from "@aetheria/simulation-core";
import { FORMULA_LIBRARY } from "@aetheria/formula-engine";
import { GRADE_LEVELS } from "@aetheria/educational-content";
import { AcademyButton, AcademyCard, SubjectCard } from "@aetheria/ui";

export default function SubjectsPage() {
  const stats = getCatalogStats();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#243447]">Danh sách Môn học & Khối lớp 6–12</h1>
        <p className="text-[#5A4636] mt-1">Chọn một khoa để vào phòng thí nghiệm chuyên biệt hoặc chọn lộ trình theo khối lớp THCS – THPT.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <SubjectCard subject="physics" simulationCount={stats.physics} formulaCount={FORMULA_LIBRARY.filter((f) => f.subject === "physics").length} descriptionVi="45 mô phỏng cơ học, dao động, sóng, quang học, điện từ, nhiệt và lượng tử." action={<Link href="/physics"><AcademyButton variant="primary" className="w-full">Khám phá Vật lý</AcademyButton></Link>} />
        <SubjectCard subject="chemistry" simulationCount={stats.chemistry} formulaCount={FORMULA_LIBRARY.filter((f) => f.subject === "chemistry").length} descriptionVi="30 trải nghiệm hóa học, bảng tuần hoàn 118 nguyên tố, thang pH, cân bằng phương trình và phân tử 3D." action={<Link href="/chemistry"><AcademyButton variant="primary" className="w-full">Khám phá Hóa học</AcademyButton></Link>} />
        <SubjectCard subject="mathematics" simulationCount={stats.mathematics} formulaCount={FORMULA_LIBRARY.filter((f) => f.subject === "mathematics").length} descriptionVi="35 mô phỏng đại số, đồ thị parabol, Pythagoras, lượng giác, giải tích và 8 khối 3D." action={<Link href="/mathematics"><AcademyButton variant="primary" className="w-full">Khám phá Toán học</AcademyButton></Link>} />
        <SubjectCard subject="biology" simulationCount={stats.biology} formulaCount={FORMULA_LIBRARY.filter((f) => f.subject === "biology").length} descriptionVi="15 mô hình sinh học trực quan từ tế bào, DNA, di truyền Mendel đến hệ sinh thái." action={<Link href="/biology"><AcademyButton variant="primary" className="w-full">Khám phá Sinh học</AcademyButton></Link>} />
        <SubjectCard subject="astronomy" simulationCount={stats.astronomy} formulaCount={FORMULA_LIBRARY.filter((f) => f.subject === "astronomy").length} descriptionVi="10 trải nghiệm đài thiên văn 3D, Hệ Mặt Trời, pha Mặt Trăng, nhật/nguyệt thực và quỹ đạo." action={<Link href="/astronomy"><AcademyButton variant="primary" className="w-full">Khám phá Thiên văn</AcademyButton></Link>} />
      </div>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#243447]">Lộ trình theo Khối lớp (GDPT 2018)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GRADE_LEVELS.map((g) => (
            <AcademyCard key={g.grade} className="p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-bold text-[#243447]">Lớp {g.grade}</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#F4E4C1] text-[#74513C] font-bold">{g.levelGroup}</span>
                </div>
                <p className="text-xs font-semibold text-[#426B57] mt-1">{g.approachVi}</p>
                <ul className="mt-3 space-y-1 text-xs text-[#4A433B] list-disc pl-4">
                  {g.focusTopicsVi.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
              <Link href="/library" className="mt-4 block">
                <AcademyButton variant="secondary" className="w-full">Xem bài học Lớp {g.grade}</AcademyButton>
              </Link>
            </AcademyCard>
          ))}
        </div>
      </section>
    </div>
  );
}

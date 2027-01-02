import React from "react";
import Link from "next/link";
import {
  AcademyButton,
  AcademyCard,
  CharacterAvatar,
  FormulaCard,
  ParchmentPanel,
  SimulationCard,
  SubjectCard,
} from "@aetheria/ui";
import { getCatalogStats, getMvpSimulations } from "@aetheria/simulation-core";
import { FORMULA_LIBRARY } from "@aetheria/formula-engine";
import { TIME_MACHINE_ERAS } from "@aetheria/design-system";
import { HeroPendulumLab } from "@/components/HeroPendulumLab";
import { AcademyFaqAccordion, AcademyProfessorsShowcase } from "@/components/LandingInteractiveSections";
import { ArrowRight, Sparkles, Compass, GraduationCap, FlaskConical, CheckCircle2, Clock, Search, Swords, RotateCcw, Wand2, Hammer, Film, Download } from "lucide-react";

const LEARNING_CYCLE = [
  { step: "1", title: "Quan sát", desc: "Chứng kiến hiện tượng sống động trong xưởng cổ điển." },
  { step: "2", title: "Dự đoán", desc: "Đưa ra giả thuyết trước khi bấm chạy thí nghiệm." },
  { step: "3", title: "Thí nghiệm", desc: "Tự tay kéo lực, khối lượng, pH hay góc ném." },
  { step: "4", title: "Phân tích", desc: "Theo dõi vector, đồ thị và bảng số liệu tức thì." },
  { step: "5", title: "Giải thích", desc: "Hiểu bản chất qua công thức toán học và Lumi AI." },
  { step: "6", title: "Vận dụng", desc: "Vượt thử thách thực nghiệm và bài toán thực tế." },
  { step: "7", title: "Ôn tập", desc: "Lưu vào Sổ tay cổ điển và chinh phục bài kiểm tra." },
];

const FAQ_ITEMS = [
  {
    q: "Aetheria Academy dành cho học sinh lớp mấy?",
    a: "Nền tảng thiết kế cho học sinh THCS và THPT Việt Nam từ Lớp 6 đến Lớp 12, bám sát mạch kiến thức KHTN, Vật lý, Hóa học, Toán học, Sinh học và Thiên văn học.",
  },
  {
    q: "Học sinh có cần đăng nhập hoặc trả phí để làm thí nghiệm không?",
    a: "Không! Em có thể sử dụng chế độ Khách khám phá để mở ngay tất cả mô phỏng và công thức thiết yếu hoàn toàn miễn phí. Đăng nhập giúp lưu sổ tay, thí nghiệm, XP và tham gia lớp học.",
  },
  {
    q: "Các con số trong mô phỏng và Lumi AI có chính xác khoa học không?",
    a: "Mọi kết quả đều được tính toán bởi bộ giải khoa học xác định chuẩn đơn vị SI (RK4, định luật bảo toàn, bộ cân bằng hóa học) và kiểm chứng bằng bộ kiểm thử tự động — không bao giờ dùng số liệu bịa đặt.",
  },
  {
    q: "Giáo viên có thể trình chiếu trên lớp học thật không?",
    a: "Có! Giáo viên có Phòng Trình chiếu toàn màn hình (ẩn thanh điều hướng thừa, phóng to công thức, tạo bình chọn dự đoán trực tiếp và giao bài tập kèm mã mời lớp).",
  },
];

export default function LandingPage() {
  const stats = getCatalogStats();
  const mvpSims = getMvpSimulations().slice(0, 6);
  const featuredFormulas = FORMULA_LIBRARY.slice(0, 4);

  return (
    <div className="space-y-16 pb-8">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#C99A43]/50 parchment-grid">
        {/* Engraved Brass Astrolabe & Celestial Watermark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] text-[#C99A43] opacity-[0.14]"
        >
          <circle cx="300" cy="300" r="240" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="300" cy="300" r="185" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="300" cy="300" r="120" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="60" y1="300" x2="540" y2="300" stroke="currentColor" strokeWidth="1" />
          <line x1="300" y1="60" x2="300" y2="540" stroke="currentColor" strokeWidth="1" />
          <polygon points="300,90 312,288 300,265 288,288" fill="currentColor" opacity="0.45" />
        </svg>

        {/* Engraved Classical Scientific Formula Calligraphy Motifs */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block select-none"
        >
          <span className="absolute top-8 right-12 font-serif italic text-xl text-[#C99A43]/30 rotate-[-4deg]">
            T = 2π√(l / g)
          </span>
          <span className="absolute bottom-10 left-10 font-serif italic text-lg text-[#8C3B47]/25 rotate-[3deg]">
            F = G · m₁m₂ / r²
          </span>
          <span className="absolute top-28 left-[46%] font-mono text-sm text-[#426B57]/25 rotate-[-6deg]">
            pH = −log[H⁺]
          </span>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F4E4C1] border border-[#C99A43] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#243447] shadow-sm">
              <Sparkles className="w-4 h-4 text-[#8C3B47]" />
              Học viện Khoa học Kỳ diệu · Lớp 6 – Lớp 12
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#243447] leading-[1.14] tracking-[-0.01em]">
              Nếu em có thể chạm vào những định luật của vũ trụ thì sao?
            </h1>

            <p className="text-base sm:text-lg text-[#4A433B] leading-relaxed max-w-xl">
              Thay đổi công thức, thực hiện thí nghiệm và khám phá cách thế giới vận hành qua những bài học tương tác.
            </p>

            <p className="font-handwritten text-xl text-[#8C3B47]">
              ✦ Chạm vào kiến thức – Khám phá thế giới.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/academy">
                <AcademyButton variant="primary" size="lg">
                  <Compass className="w-5 h-5" /> Khám phá học viện
                </AcademyButton>
              </Link>
              <Link href="/simulations/newton-second-law">
                <AcademyButton variant="gold" size="lg">
                  <FlaskConical className="w-5 h-5" /> Thử thí nghiệm ngay
                </AcademyButton>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
              <div className="academy-interactive-card relative overflow-hidden rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 px-3.5 pb-3 pt-4 shadow-sm">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#243447]" />
                <div className="font-mono text-2xl font-bold text-[#243447]">{stats.total}</div>
                <div className="text-xs font-medium text-[#74513C]">Trải nghiệm tương tác</div>
              </div>
              <div className="academy-interactive-card relative overflow-hidden rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 px-3.5 pb-3 pt-4 shadow-sm">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#426B57]" />
                <div className="font-mono text-2xl font-bold text-[#426B57]">{FORMULA_LIBRARY.length}+</div>
                <div className="text-xs font-medium text-[#74513C]">Công thức chạm được</div>
              </div>
              <div className="academy-interactive-card relative overflow-hidden rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/55 px-3.5 pb-3 pt-4 shadow-sm">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#8C3B47]" />
                <div className="font-mono text-2xl font-bold text-[#8C3B47]">118</div>
                <div className="text-xs font-medium text-[#74513C]">Nguyên tố hóa học</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroPendulumLab />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* 1. GIỚI THIỆU HỌC VIỆN & 7 MÔ HÌNH KHÁM PHÁ + STEM THỰC HÀNH */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447]">
                Bước vào từng trang sách — Chế tạo &amp; Điều khiển mọi định luật
              </h2>
              <p className="text-[#5A4636] mt-1 max-w-2xl">
                Từ xưởng thực hành STEM chế tạo mô hình kỹ thuật đến 6 phòng thí nghiệm tư duy giúp học sinh hiểu sâu bản chất tự nhiên.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/explore/stem-workshop">
                <AcademyButton variant="gold">
                  <Hammer className="w-4 h-4" /> Xưởng Thực hành STEM
                </AcademyButton>
              </Link>
              <Link href="/explore/formula-to-world">
                <AcademyButton variant="secondary">
                  Formula to World <ArrowRight className="w-4 h-4" />
                </AcademyButton>
              </Link>
            </div>
          </div>

          {/* Highlighted STEM Practical Kit Strip */}
          <Link href="/explore/stem-workshop" className="block group">
            <div className="rounded-3xl stem-workbench-surface p-5 sm:p-6 academy-interactive-card flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#243447] border-2 border-[#C99A43] flex items-center justify-center shrink-0 shadow-md">
                  <Hammer className="w-7 h-7 text-[#F6CD91]" />
                </div>
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#8C3B47] bg-[#F3B8B8]/40 px-2.5 py-0.5 rounded-full border border-[#8C3B47]/25">
                    MỚI · XƯỞNG KỸ THUẬT THỰC HÀNH STEM (10 BỘ KIT CHẾ TẠO)
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#243447] group-hover:text-[#8C3B47] transition-colors">
                    Tự tay thiết kế Cầu giàn, Tên lửa nước, Cột lọc pH, Tuabin gió, Xe dây cót, Nhà kính, Kính thiên văn, Báo cháy NTC, Bể Archimedes &amp; Cân Đòn bẩy
                  </h3>
                  <p className="text-sm text-[#4A433B] max-w-3xl leading-relaxed">
                    Thay đổi vật liệu, ghép từng tầng lọc, cân chỉnh góc cánh quạt — quan sát độ võng, quỹ đạo bay, dòng chảy và bảng chẩn đoán kỹ sư ngay trước mắt.
                  </p>
                </div>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#426B57] text-[#FFF8E7] font-semibold text-sm px-4 py-3 shadow-sm group-hover:bg-[#355847] transition-colors">
                Mở Xưởng STEM <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          <div className="ornamental-divider" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                href: "/explore/formula-to-world",
                icon: Wand2,
                title: "Formula to World — Biến công thức thành thế giới",
                desc: "Nhập s = v₀t + ½at² hay F = ma và chứng kiến con đường, chiếc xe, đồng hồ và đồ thị lập tức hiện ra sống động!",
                accent: "#F6CD91",
              },
              {
                href: "/explore/what-if",
                icon: Sparkles,
                title: "What If? — Điều gì sẽ xảy ra nếu...",
                desc: "Đặt trọng lực Trái Đất bằng Mặt Trăng, tắt toàn bộ ma sát hoặc kéo dài con lắc gấp 100 lần và xem giới hạn mô hình.",
                accent: "#C9B6E4",
              },
              {
                href: "/explore/time-machine",
                icon: Clock,
                title: "Time Machine — Cỗ máy thời gian",
                desc: "Du hành từ Hy Lạp cổ đại cùng Archimedes, năm 1687 cùng Newton đến bảng tuần hoàn 1869 của Mendeleev.",
                accent: "#F4E4C1",
              },
              {
                href: "/explore/formula-battle",
                icon: Swords,
                title: "Formula Battle — Đấu trường công thức",
                desc: "Hai học sinh thi đấu trên cùng điều kiện ném bóng hoặc gia tốc — chấm theo độ chính xác, số lần thử và lập luận.",
                accent: "#F3B8B8",
              },
              {
                href: "/explore/science-detective",
                icon: Search,
                title: "Science Detective — Thám tử khoa học",
                desc: "Phát hiện lỗi sai trong thí nghiệm 'lừa' (như bóng nặng rơi nhanh hơn trong chân không) và sửa lại định luật cho đúng!",
                accent: "#A9D9EE",
              },
              {
                href: "/explore/reverse-simulation",
                icon: RotateCcw,
                title: "Reverse Simulation — Thí nghiệm ngược",
                desc: "Cho trước kết quả (đi đúng 100 m trong 10 s, con lắc chu kỳ 2 s) — em tự tìm thông số ban đầu bằng công thức và thực nghiệm.",
                accent: "#B8D8B2",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="group">
                  <AcademyCard className="p-5 h-full flex flex-col justify-between academy-interactive-card group-hover:border-[#243447]">
                    <div>
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center mb-3 border border-[#74513C]/30"
                        style={{ backgroundColor: item.accent }}
                      >
                        <Icon className="w-5 h-5 text-[#243447]" />
                      </div>
                      <h3 className="font-serif text-lg font-bold text-[#243447] group-hover:text-[#8C3B47] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A433B] leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="mt-4 text-sm font-semibold text-[#426B57] inline-flex items-center gap-1">
                      Khám phá ngay <ArrowRight className="w-4 h-4" />
                    </div>
                  </AcademyCard>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 2. KHÁM PHÁ MÔN HỌC */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447]">
                Khám phá 5 Khoa của Học viện Aetheria
              </h2>
              <p className="text-[#5A4636] mt-1">
                Mỗi bộ môn được dẫn dắt bởi một giáo sư chibi cổ điển trong không gian nghiên cứu riêng.
              </p>
            </div>
            <Link href="/subjects">
              <AcademyButton variant="secondary">Xem tất cả môn học & lớp 6–12</AcademyButton>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <SubjectCard
              subject="physics"
              simulationCount={stats.physics}
              formulaCount={FORMULA_LIBRARY.filter((f) => f.subject === "physics").length}
              descriptionVi="Từ ba định luật Newton, rơi tự do, con lắc RK4, quang học thấu kính đến mạch điện Ohm và hiệu ứng quang điện."
              action={<Link href="/physics"><AcademyButton variant="primary" className="w-full">Vào Xưởng Vật lý</AcademyButton></Link>}
            />
            <SubjectCard
              subject="chemistry"
              simulationCount={stats.chemistry}
              formulaCount={FORMULA_LIBRARY.filter((f) => f.subject === "chemistry").length}
              descriptionVi="Bảng tuần hoàn 118 nguyên tố, thang pH với 4 chất chỉ thị, cân bằng phương trình, phân tử 3D và phòng Lab ảo an toàn."
              action={<Link href="/chemistry"><AcademyButton variant="primary" className="w-full">Vào Phòng Hóa học</AcademyButton></Link>}
            />
            <SubjectCard
              subject="mathematics"
              simulationCount={stats.mathematics}
              formulaCount={FORMULA_LIBRARY.filter((f) => f.subject === "mathematics").length}
              descriptionVi="Máy vẽ đồ thị trực tiếp, Parabol y = ax² + bx + c, Định lý Pythagoras kéo thả và 8 khối Hình học không gian 3D."
              action={<Link href="/mathematics"><AcademyButton variant="primary" className="w-full">Vào Thư viện Toán học</AcademyButton></Link>}
            />
            <SubjectCard
              subject="biology"
              simulationCount={stats.biology}
              formulaCount={FORMULA_LIBRARY.filter((f) => f.subject === "biology").length}
              descriptionVi="Tế bào động vật – thực vật tương tác, chuỗi xoắn DNA, bảng lai Mendel Punnett, quang hợp và hệ sinh thái."
              action={<Link href="/biology"><AcademyButton variant="primary" className="w-full">Vào Nhà kính Sinh học</AcademyButton></Link>}
            />
            <SubjectCard
              subject="astronomy"
              simulationCount={stats.astronomy}
              formulaCount={FORMULA_LIBRARY.filter((f) => f.subject === "astronomy").length}
              descriptionVi="Hệ Mặt Trời tỉ lệ thực & tỉ lệ giáo dục, 8 pha Mặt Trăng, nhật thực, nguyệt thực và phòng mô phỏng quỹ đạo 2 vật thể."
              action={<Link href="/astronomy"><AcademyButton variant="primary" className="w-full">Lên Tháp Thiên văn</AcademyButton></Link>}
            />
            <AcademyCard className="p-5 flex flex-col justify-between bg-[#243447] text-[#FFF8E7] border-[#C99A43]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-mono text-[#F6CD91]">Trợ lý thông minh</span>
                  <h3 className="font-serif text-xl font-bold mt-1">Gặp gỡ Cú Lumi AI</h3>
                </div>
                <CharacterAvatar character="lumi" state="Happy" size={64} />
              </div>
              <p className="text-sm text-[#F4E4C1]/90 mt-3 leading-relaxed">
                Lumi đọc trực tiếp thông số thí nghiệm của em, tính bằng công cụ xác định và gợi mở từng bước theo trình độ Lớp 6–12.
              </p>
              <Link href="/tutor" className="mt-4 block">
                <AcademyButton variant="gold" className="w-full">Trò chuyện cùng Lumi AI</AcademyButton>
              </Link>
            </AcademyCard>
          </div>
        </section>

        {/* 3. THÍ NGHIỆM NỔI BẬT */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447]">
                Thí nghiệm Tương tác Nổi bật
              </h2>
              <p className="text-[#5A4636] mt-1">
                Tất cả đều chạy mô phỏng thời gian thực chuẩn SI ngay trong trình duyệt của em.
              </p>
            </div>
            <Link href="/laboratory">
              <AcademyButton variant="secondary">Mở toàn bộ 135 thí nghiệm</AcademyButton>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {mvpSims.map((sim) => (
              <SimulationCard
                key={sim.id}
                code={sim.id}
                titleVi={sim.titleVi}
                subject={sim.subject}
                grades={sim.grades}
                interactionVi={sim.mainInteractionVi}
                status={sim.status}
                mvpBadge
                action={
                  <Link href={`/simulations/${sim.slug}`}>
                    <AcademyButton variant="primary">Chạy thí nghiệm</AcademyButton>
                  </Link>
                }
              />
            ))}
          </div>
        </section>

        {/* 4. CÔNG THỨC TƯƠNG TÁC */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447]">
                Thư viện {FORMULA_LIBRARY.length}+ Công thức Tương tác
              </h2>
              <p className="text-[#5A4636] mt-1">
                Chạm vào từng biến số để đổi giá trị, chuyển vế công thức tự động và xem lời giải từng bước.
              </p>
            </div>
            <Link href="/formulas">
              <AcademyButton variant="secondary">Khám phá toàn bộ công thức</AcademyButton>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredFormulas.map((f) => (
              <FormulaCard
                key={f.id}
                nameVi={f.nameVi}
                latex={f.latex}
                subject={f.subject}
                grades={f.grades}
                explanationVi={f.explanationVi}
                action={
                  <Link href={`/formulas/${f.slug}`} className="block">
                    <AcademyButton variant="secondary" className="w-full">Chạm vào công thức</AcademyButton>
                  </Link>
                }
              />
            ))}
          </div>
        </section>

        {/* 4.5. RẠP VIDEO THÍ NGHIỆM THỰC TẾ, ẢNH TƯ LIỆU & DỮ LIỆU TẢI VỀ */}
        <section className="rounded-3xl bg-[#FFFDF7] border-2 border-[#C99A43] p-6 sm:p-8 shadow-lg space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#8C3B47] mb-1">
                <Film className="w-4 h-4" /> KHO ĐA PHƯƠNG TIỆN &amp; DỮ LIỆU THỰC NGHIỆM THẬT
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447]">
                Xem Video Thực Tế Trên YouTube &amp; Tải Bộ Dữ Liệu Thực Hành
              </h2>
              <p className="text-sm text-[#5A4636] mt-1">
                18 video thí nghiệm đã xác thực (NASA, ĐH Harvard, Veritasium), 7 video .MP4 ngoại tuyến, 11 ảnh kính hiển vi / thiên văn thật và 8 bộ số liệu .CSV/.JSON tải thẳng về máy.
              </p>
            </div>
            <Link href="/media-hub">
              <AcademyButton variant="gold" size="lg">
                <Film className="w-4 h-4" /> Mở Rạp Video &amp; Kho Dữ Liệu →
              </AcademyButton>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 rounded-2xl bg-[#243447] p-3 border border-[#C99A43]/70 space-y-2.5">
              <video
                controls
                playsInline
                loop
                muted
                preload="metadata"
                className="w-full aspect-video rounded-xl bg-[#182232]"
                aria-label="Video tư liệu NASA Apollo 15 thả búa và lông chim"
              >
                <source src="/media/videos/apollo15-archival.mp4" type="video/mp4" />
              </video>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#FFF8E7] px-1">
                <span className="font-serif font-bold text-[#F6CD91]">Tư liệu thật NASA: Apollo 15 trên Mặt Trăng</span>
                <a
                  href="/datasets/apollo15-vacuum-freefall.csv"
                  download
                  className="inline-flex items-center gap-1 text-[#A9D9EE] underline font-mono"
                >
                  <Download className="w-3.5 h-3.5" /> Tải số liệu (.CSV)
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { src: "/media/real/apollo15-hammer-feather.gif", label: "Ảnh động NASA Apollo 15", badge: "GIF Thật" },
                { src: "/media/real/elodea-chloroplasts.jpg", label: "Tế bào lục lạp 400x", badge: "Hiển vi" },
                { src: "/media/real/solar-eclipse-2024.jpg", label: "Nhật thực toàn phần", badge: "Thiên văn" },
                { src: "/media/real/universal-indicator-paper.jpg", label: "Giấy chỉ thị pH 1–14", badge: "Hóa học" },
              ].map((item) => (
                <Link
                  key={item.src}
                  href="/media-hub"
                  className="group rounded-2xl overflow-hidden border border-[#C99A43]/60 bg-[#FFF8E7] hover:border-[#243447] transition-colors"
                >
                  <div className="relative aspect-[4/3] bg-[#182232] overflow-hidden">
                    <img src={item.src} alt={item.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-[#243447]/90 text-[#F6CD91] text-[10px] font-mono">
                      {item.badge}
                    </span>
                  </div>
                  <div className="p-2.5 text-xs font-serif font-bold text-[#243447] leading-snug">{item.label}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. HÀNH TRÌNH LỊCH SỬ KHOA HỌC */}
        <ParchmentPanel
          title="Hành trình Khám phá Tri thức Nhân loại"
          subtitle="Du hành qua các thời kỳ từ Hy Lạp cổ đại đến Kỷ nguyên Vũ trụ và gặp gỡ 30+ nhà khoa học."
          action={
            <Link href="/history">
              <AcademyButton variant="primary">Mở Dòng thời gian</AcademyButton>
            </Link>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TIME_MACHINE_ERAS.slice(0, 4).map((era) => (
              <Link
                key={era.id}
                href={`/explore/time-machine?era=${era.id}`}
                className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/60 p-4 hover:border-[#243447] transition-colors"
              >
                <div className="text-xs font-mono font-bold text-[#8C3B47]">{era.yearLabel}</div>
                <div className="font-serif font-bold text-lg text-[#243447] mt-1">{era.eraVi}</div>
                <p className="text-xs text-[#5A4636] mt-1.5 leading-relaxed">{era.experienceVi}</p>
              </Link>
            ))}
          </div>
        </ParchmentPanel>

        {/* 5.5. HỘI ĐỒNG GIÁO SƯ & LINH VẬT HỌC VIỆN */}
        <AcademyProfessorsShowcase />

        {/* 6. CÁCH HỌC VỚI AETHERIA (7 BƯỚC) */}
        <section className="space-y-5">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447]">
              Chu trình Học tập 7 Bước tại Aetheria
            </h2>
            <p className="text-sm text-[#5A4636] mt-1">
              Mỗi bài học dẫn dắt học sinh tự khám phá bản chất hiện tượng theo đúng phương pháp thực nghiệm khoa học.
            </p>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="hidden lg:block absolute top-8 left-8 right-8 h-0.5 bg-gradient-to-r from-[#C99A43]/30 via-[#C99A43] to-[#C99A43]/30" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 relative z-10">
              {LEARNING_CYCLE.map((c) => (
                <AcademyCard key={c.step} className="p-4 flex flex-col justify-between bg-[#FFFDF7]">
                  <div>
                    <span className="inline-flex w-9 h-9 rounded-full bg-[#243447] text-[#F6CD91] border-2 border-[#C99A43] font-mono font-bold text-sm items-center justify-center shadow-sm">
                      {c.step}
                    </span>
                    <h3 className="font-serif font-bold text-base text-[#243447] mt-2.5">{c.title}</h3>
                    <p className="text-xs text-[#5A4636] mt-1 leading-relaxed">{c.desc}</p>
                  </div>
                </AcademyCard>
              ))}
            </div>
          </div>
        </section>

        {/* 7. DÀNH CHO GIÁO VIÊN */}
        <section className="rounded-3xl observatory-night text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-xl">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F6CD91]">
              <GraduationCap className="w-4 h-4" /> Dành cho Giáo viên THCS & THPT
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              Trình chiếu thí nghiệm ngay trên bảng lớp & Theo dõi hiểu nhầm của học sinh
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#F4E4C1]">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B8D8B2]" /> Tạo lớp học & mã mời tham gia nhanh</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B8D8B2]" /> Trình chiếu toàn màn hình phóng to công thức</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B8D8B2]" /> Mở bình chọn dự đoán ẩn danh tại lớp</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B8D8B2]" /> Giao bài thí nghiệm & xuất báo cáo kết quả</li>
            </ul>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link href="/teacher"><AcademyButton variant="gold" size="lg" className="w-full">Vào Dashboard Giáo viên</AcademyButton></Link>
            <Link href="/presentation"><AcademyButton variant="secondary" size="lg" className="w-full">Thử Chế độ Trình chiếu</AcademyButton></Link>
          </div>
        </section>

        {/* 8. CÂU HỎI THƯỜNG GẶP */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#243447]">Câu hỏi thường gặp</h2>
          <AcademyFaqAccordion items={FAQ_ITEMS} />
        </section>
      </div>
    </div>
  );
}

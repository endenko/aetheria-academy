import type { CharacterId, GradeLevel, LessonDefinition, SubjectId } from "@aetheria/shared-types";

interface CurriculumSeed {
  titleVi: string;
  subject: SubjectId;
  grade: GradeLevel;
  chapterSlug: string;
  chapterTitleVi: string;
  simulationSlug: string;
  formulaSlug: string;
  formulaLatex: string;
  keyConceptVi: string;
  realLifeVi: string;
}

const SUBJECT_GUIDE: Record<SubjectId, CharacterId> = {
  physics: "aurelius",
  chemistry: "rosalie",
  mathematics: "fibonaccius",
  biology: "flora",
  astronomy: "lumi",
  "natural-science": "lumi",
};

const SUBJECT_QUIZ: Record<SubjectId, string> = {
  physics: "quiz-newton-laws",
  chemistry: "quiz-chemistry-essentials",
  mathematics: "quiz-math-geometry",
  biology: "quiz-biology-astronomy",
  astronomy: "quiz-biology-astronomy",
  "natural-science": "quiz-newton-laws",
};

// 50 rich distinct curriculum templates × 4 depth tracks (Khám phá / Thực hành / Vận dụng / Ôn tập chuyên sâu) = 200 structured Vietnamese lessons
const SEEDS: CurriculumSeed[] = [
  // PHYSICS (16 topics)
  { titleVi: "Chuyển động thẳng đều và Đồ thị x–t", subject: "physics", grade: 7, chapterSlug: "dong-hoc-va-roi-tu-do", chapterTitleVi: "Động học, Rơi tự do & Ném xiên", simulationSlug: "uniform-linear-motion", formulaSlug: "uniform-motion", formulaLatex: "x = x_0 + v \\cdot t", keyConceptVi: "tốc độ không đổi và độ dốc đồ thị tọa độ – thời gian", realLifeVi: "đo tốc độ tàu hỏa chạy đều trên đoạn đường thẳng" },
  { titleVi: "Chuyển động thẳng biến đổi đều và Gia tốc", subject: "physics", grade: 10, chapterSlug: "dong-hoc-va-roi-tu-do", chapterTitleVi: "Động học, Rơi tự do & Ném xiên", simulationSlug: "uniformly-accelerated-motion", formulaSlug: "accelerated-motion", formulaLatex: "s = v_0 t + \\frac{1}{2}at^2", keyConceptVi: "mối liên hệ giữa gia tốc, vận tốc tức thời và độ dịch chuyển", realLifeVi: "tính quãng đường tăng tốc của máy bay trên đường băng" },
  { titleVi: "Lực ma sát trượt, ma sát nghỉ và Bề mặt tiếp xúc", subject: "physics", grade: 8, chapterSlug: "dong-luc-hoc-newton", chapterTitleVi: "Động lực học & Ba định luật Newton", simulationSlug: "friction-force", formulaSlug: "friction-force", formulaLatex: "F_{\\text{ms}} = \\mu N", keyConceptVi: "hệ số ma sát và ngưỡng chuyển từ ma sát nghỉ sang trượt", realLifeVi: "thiết kế rãnh lốp xe tăng độ bám mặt đường ướt" },
  { titleVi: "Lực đàn hồi của Lò xo và Định luật Hooke", subject: "physics", grade: 10, chapterSlug: "dong-luc-hoc-newton", chapterTitleVi: "Động lực học & Ba định luật Newton", simulationSlug: "hookes-law-spring", formulaSlug: "hookes-law", formulaLatex: "F_{\\text{đh}} = k|\\Delta l|", keyConceptVi: "độ cứng lò xo k và tỉ lệ tuyến tính trong giới hạn đàn hồi", realLifeVi: "nguyên lý hoạt động của lực kế lò xo và giảm xóc xe" },
  { titleVi: "Chuyển động trên Mặt phẳng nghiêng", subject: "physics", grade: 10, chapterSlug: "dong-luc-hoc-newton", chapterTitleVi: "Động lực học & Ba định luật Newton", simulationSlug: "inclined-plane", formulaSlug: "newton-second-law", formulaLatex: "a = g(\\sin\\theta - \\mu\\cos\\theta)", keyConceptVi: "phân tích trọng lực thành hai thành phần song song và vuông góc mặt nghiêng", realLifeVi: "làm dốc thoai thoải giúp đẩy xe hàng nặng dễ dàng hơn" },
  { titleVi: "Quy tắc Mômen lực và Cân bằng Đòn bẩy", subject: "physics", grade: 8, chapterSlug: "dong-luc-hoc-newton", chapterTitleVi: "Động lực học & Ba định luật Newton", simulationSlug: "lever-equilibrium", formulaSlug: "torque-moment", formulaLatex: "F_1 d_1 = F_2 d_2", keyConceptVi: "cánh tay đòn và điều kiện cân bằng mômen quanh trục quay", realLifeVi: "cân đòn cổ điển, kìm cắt dây và chiếc kéo" },
  { titleVi: "Hệ thống Ròng rọc và Lợi về Lực", subject: "physics", grade: 8, chapterSlug: "dong-luc-hoc-newton", chapterTitleVi: "Động lực học & Ba định luật Newton", simulationSlug: "pulley-system", formulaSlug: "pulley-advantage", formulaLatex: "F = \\frac{P}{n}", keyConceptVi: "định luật bảo toàn công trong máy cơ đơn giản (lợi lực thì thiệt đường đi)", realLifeVi: "pa-lăng nâng vật liệu nặng tại công trường" },
  { titleVi: "Áp suất chất rắn và Áp suất chất lỏng", subject: "physics", grade: 8, chapterSlug: "dong-luc-hoc-newton", chapterTitleVi: "Động lực học & Ba định luật Newton", simulationSlug: "pressure-solids-fluids", formulaSlug: "pressure-formula", formulaLatex: "p = \\frac{F}{S}, \\quad p = \\rho g h", keyConceptVi: "áp lực trên đơn vị diện tích và sự tăng áp suất theo độ sâu", realLifeVi: "móng nhà rộng để giảm áp suất xuống nền đất và thiết kế tàu ngầm" },
  { titleVi: "Lực đẩy Archimedes và Điều kiện vật nổi", subject: "physics", grade: 8, chapterSlug: "dong-luc-hoc-newton", chapterTitleVi: "Động lực học & Ba định luật Newton", simulationSlug: "archimedes-buoyancy", formulaSlug: "archimedes-force", formulaLatex: "F_A = \\rho g V_{\\text{chìm}}", keyConceptVi: "so sánh trọng lượng riêng của vật với chất lỏng để dự đoán nổi hay chìm", realLifeVi: "vì sao con tàu vỏ thép nặng hàng nghìn tấn vẫn nổi trên biển" },
  { titleVi: "Công cơ học, Công suất và Bảo toàn Cơ năng", subject: "physics", grade: 10, chapterSlug: "dao-dong-va-dien-hoc", chapterTitleVi: "Dao động Con lắc & Mạch điện Ohm", simulationSlug: "energy-conservation", formulaSlug: "kinetic-energy", formulaLatex: "W = \\frac{1}{2}mv^2 + mgh = \\text{const}", keyConceptVi: "chuyển hóa giữa động năng và thế năng khi bỏ qua ma sát", realLifeVi: "tàu lượn siêu tốc và nhà máy thủy điện" },
  { titleVi: "Động lượng và Va chạm Đàn hồi – Va chạm Mềm", subject: "physics", grade: 10, chapterSlug: "dong-luc-hoc-newton", chapterTitleVi: "Động lực học & Ba định luật Newton", simulationSlug: "elastic-collision", formulaSlug: "momentum-formula", formulaLatex: "m_1\\vec{v}_1 + m_2\\vec{v}_2 = m_1\\vec{v}'_1 + m_2\\vec{v}'_2", keyConceptVi: "định luật bảo toàn động lượng trong hệ kín", realLifeVi: "chuyển động của các viên bi trên bàn bi-a và túi khí ô tô" },
  { titleVi: "Sóng cơ, Giao thoa sóng và Sóng âm", subject: "physics", grade: 11, chapterSlug: "dao-dong-va-dien-hoc", chapterTitleVi: "Dao động Con lắc & Mạch điện Ohm", simulationSlug: "mechanical-waves", formulaSlug: "wave-equation", formulaLatex: "\\lambda = \\frac{v}{f}", keyConceptVi: "bước sóng, tần số, biên độ và vân giao thoa cực đại – cực tiểu", realLifeVi: "âm học phòng hòa nhạc và thiết bị siêu âm y khoa" },
  { titleVi: "Phản xạ, Khúc xạ ánh sáng và Thấu kính", subject: "physics", grade: 9, chapterSlug: "dao-dong-va-dien-hoc", chapterTitleVi: "Dao động Con lắc & Mạch điện Ohm", simulationSlug: "light-refraction", formulaSlug: "snell-law", formulaLatex: "n_1\\sin i = n_2\\sin r", keyConceptVi: "định luật Snell, góc khúc xạ và công thức tiêu cự thấu kính", realLifeVi: "kính cận, kính hiển vi và cáp quang truyền internet" },
  { titleVi: "Mạch điện Nối tiếp, Song song và Công suất điện", subject: "physics", grade: 9, chapterSlug: "dao-dong-va-dien-hoc", chapterTitleVi: "Dao động Con lắc & Mạch điện Ohm", simulationSlug: "series-circuit", formulaSlug: "ohm-law", formulaLatex: "P = U I = I^2 R = \\frac{U^2}{R}", keyConceptVi: "điện trở tương đương của mạch nối tiếp và song song", realLifeVi: "mắc song song các thiết bị điện trong gia đình để hoạt động độc lập" },
  { titleVi: "Phương trình Trạng thái Khí Lý tưởng", subject: "physics", grade: 12, chapterSlug: "dao-dong-va-dien-hoc", chapterTitleVi: "Dao động Con lắc & Mạch điện Ohm", simulationSlug: "ideal-gas-law", formulaSlug: "ideal-gas-law", formulaLatex: "PV = nRT", keyConceptVi: "mối liên hệ giữa áp suất, thể tích và nhiệt độ tuyệt đối Kelvin", realLifeVi: "nguyên lý hoạt động của bơm xe đạp, khinh khí cầu và động cơ nhiệt" },
  { titleVi: "Hiệu ứng Quang điện và Thuyết Lượng tử Ánh sáng", subject: "physics", grade: 12, chapterSlug: "dao-dong-va-dien-hoc", chapterTitleVi: "Dao động Con lắc & Mạch điện Ohm", simulationSlug: "photoelectric-effect", formulaSlug: "photoelectric-equation", formulaLatex: "hf = A + E_{k,\\max}", keyConceptVi: "giới hạn quang điện và năng lượng photon theo tần số ánh sáng", realLifeVi: "tấm pin mặt trời và cảm biến cửa tự động" },

  // CHEMISTRY (11 topics)
  { titleVi: "Cấu tạo Nguyên tử: Proton, Neutron và Electron", subject: "chemistry", grade: 7, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "atomic-structure", formulaSlug: "molar-mass", formulaLatex: "A = Z + N", keyConceptVi: "số hiệu nguyên tử Z, số khối A và phân bố lớp vỏ electron", realLifeVi: "hiểu bản chất đồng vị bền và đồng vị phóng xạ định tuổi khảo cổ" },
  { titleVi: "Cấu hình Electron và Quy tắc Lớp vỏ", subject: "chemistry", grade: 10, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "electron-configuration", formulaSlug: "molar-mass", formulaLatex: "2n^2 \\text{ electron tối đa ở lớp } n", keyConceptVi: "số electron lớp ngoài cùng quyết định tính kim loại hay phi kim", realLifeVi: "dự đoán khả năng tạo liên kết hóa học của các nguyên tố nhóm IA, VIIA" },
  { titleVi: "Liên kết Ion và Liên kết Cộng hóa trị", subject: "chemistry", grade: 10, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "covalent-bonding", formulaSlug: "molar-mass", formulaLatex: "\\Delta\\chi \\ge 1.7 \\Rightarrow \\text{Ion}", keyConceptVi: "sự nhường – nhận electron so với sự góp chung cặp electron", realLifeVi: "muối ăn NaCl tan tốt trong nước tạo dung dịch dẫn điện" },
  { titleVi: "Xây dựng Mô hình Phân tử 3D và Quy tắc Hóa trị", subject: "chemistry", grade: 8, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "molecular-builder", formulaSlug: "molar-mass", formulaLatex: "\\text{H}_2\\text{O}, \\; \\text{CO}_2, \\; \\text{CH}_4, \\; \\text{NH}_3", keyConceptVi: "hình học phân tử (thẳng, góc, chóp tam giác, tứ diện) và hóa trị cơ bản", realLifeVi: "vì sao góc liên kết 104.5° làm nước có tính phân cực đặc biệt" },
  { titleVi: "Mol, Khối lượng Mol và Bảo toàn Khối lượng", subject: "chemistry", grade: 8, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "mole-molar-mass", formulaSlug: "moles-from-mass", formulaLatex: "n = \\frac{m}{M}, \\quad N = n \\cdot N_A", keyConceptVi: "số Avogadro và tính toán định lượng theo phương trình hóa học", realLifeVi: "pha chế thuốc và tính tỉ lệ nguyên liệu trong công nghiệp thực phẩm" },
  { titleVi: "Nồng độ Mol và Pha chế Dung dịch", subject: "chemistry", grade: 8, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "solution-concentration", formulaSlug: "molar-concentration", formulaLatex: "C_M = \\frac{n}{V}", keyConceptVi: "mối liên hệ giữa số mol chất tan, thể tích dung dịch và nồng độ mol", realLifeVi: "pha dung dịch nước muối sinh lý 0.9% an toàn" },
  { titleVi: "Sự Hòa tan, Độ tan và Kết tủa Ảo", subject: "chemistry", grade: 8, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "virtual-chemistry-lab", formulaSlug: "molar-concentration", formulaLatex: "\\text{Ag}^+ + \\text{Cl}^- \\rightarrow \\text{AgCl}\\downarrow", keyConceptVi: "nhận biết ion qua phản ứng trao đổi tạo kết tủa đặc trưng trong phòng thí nghiệm ảo", realLifeVi: "xử lý làm mềm nước cứng trong sinh hoạt" },
  { titleVi: "Trạng thái Vật chất và Chuyển động Phân tử", subject: "chemistry", grade: 6, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "states-of-matter", formulaSlug: "ideal-gas-law", formulaLatex: "\\text{Rắn} \\rightleftharpoons \\text{Lỏng} \\rightleftharpoons \\text{Khí}", keyConceptVi: "ảnh hưởng của nhiệt độ đến động năng trung bình và khoảng cách các hạt", realLifeVi: "vòng tuần hoàn bốc hơi và ngưng tụ của nước trong tự nhiên" },
  { titleVi: "Tốc độ Phản ứng theo Mô hình Va chạm Hạt", subject: "chemistry", grade: 10, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "reaction-rate-particles", formulaSlug: "molar-concentration", formulaLatex: "v = k[A]^a[B]^b", keyConceptVi: "tác động của nhiệt độ, nồng độ, diện tích bề mặt và chất xúc tác", realLifeVi: "bảo quản thực phẩm trong tủ lạnh để làm chậm phản ứng phân hủy" },
  { titleVi: "Biến thiên Enthalpy và Năng lượng Phản ứng", subject: "chemistry", grade: 10, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "reaction-enthalpy", formulaSlug: "moles-from-mass", formulaLatex: "\\Delta_r H^\\circ = \\sum E_{\\text{bền, đầu}} - \\sum E_{\\text{bền, cuối}}", keyConceptVi: "phân biệt phản ứng tỏa nhiệt (ΔH < 0) và phản ứng thu nhiệt (ΔH > 0)", realLifeVi: "túi chườm nóng và túi làm lạnh nhanh trong thể thao" },
  { titleVi: "Mô hình Pin Điện hóa Galvani", subject: "chemistry", grade: 12, chapterSlug: "nguyen-tu-phan-tu-ph", chapterTitleVi: "Nguyên tử, Bảng tuần hoàn, Thang pH & Phản ứng", simulationSlug: "galvanic-cell", formulaSlug: "ohm-law", formulaLatex: "E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}", keyConceptVi: "quá trình oxi hóa tại cực âm (anode) và khử tại cực dương (cathode)", realLifeVi: "pin điện thoại Lithium-ion và pin nhiên liệu hydro" },

  // MATHEMATICS (13 topics)
  { titleVi: "Phân số Trực quan, Tỉ lệ thức và Phần trăm", subject: "mathematics", grade: 6, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "visual-fractions", formulaSlug: "pythagorean-theorem", formulaLatex: "\\frac{a}{b} = \\frac{a \\cdot k}{b \\cdot k}", keyConceptVi: "rút gọn phân số tối giản, quy đổi thập phân và phần trăm trực quan", realLifeVi: "chia khẩu phần ăn, đọc giảm giá phần trăm và pha tỉ lệ sơn" },
  { titleVi: "Số nguyên âm và Trục số Thực", subject: "mathematics", grade: 6, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "number-line", formulaSlug: "pythagorean-theorem", formulaLatex: "|a| \\ge 0, \\quad a + (-a) = 0", keyConceptVi: "giá trị tuyệt đối và khoảng cách giữa hai điểm trên trục số", realLifeVi: "đo nhiệt độ dưới 0 °C và độ sâu dưới mực nước biển" },
  { titleVi: "Phương trình Bậc nhất và Hàm số y = ax + b", subject: "mathematics", grade: 8, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "linear-function", formulaSlug: "quadratic-function", formulaLatex: "y = ax + b \\; (a \\ne 0)", keyConceptVi: "hệ số góc a, tung độ gốc b và giao điểm hai đường thẳng", realLifeVi: "tính cước taxi theo quãng đường đi được" },
  { titleVi: "Hệ Phương trình Bậc nhất Hai ẩn", subject: "mathematics", grade: 9, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "system-of-equations", formulaSlug: "quadratic-function", formulaLatex: "\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}", keyConceptVi: "ý nghĩa hình học của nghiệm duy nhất, vô nghiệm và vô số nghiệm", realLifeVi: "tìm điểm hòa vốn giữa doanh thu và chi phí" },
  { titleVi: "Vector 2D và Tích Vô hướng trong Mặt phẳng", subject: "mathematics", grade: 10, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "vectors-2d", formulaSlug: "pythagorean-theorem", formulaLatex: "\\vec{u}\\cdot\\vec{v} = u_x v_x + u_y v_y", keyConceptVi: "quy tắc hình bình hành, độ dài vector và điều kiện vuông góc", realLifeVi: "tổng hợp vận tốc máy bay khi có gió ngang và tính công của lực" },
  { titleVi: "Đường tròn Lượng giác và Các hàm sin, cos, tan", subject: "mathematics", grade: 11, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "unit-circle", formulaSlug: "pendulum-period", formulaLatex: "\\sin^2\\alpha + \\cos^2\\alpha = 1", keyConceptVi: "mối liên hệ giữa tọa độ điểm quay trên đường tròn đơn vị và sóng hình sin", realLifeVi: "mô hình hóa dao động điều hòa, thủy triều và dòng điện xoay chiều" },
  { titleVi: "Hàm số Mũ và Hàm số Logarithm", subject: "mathematics", grade: 11, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "exponential-function", formulaSlug: "ph-formula", formulaLatex: "y = a^x \\iff x = \\log_a y", keyConceptVi: "tốc độ tăng trưởng hàm mũ và hàm ngược đối xứng qua đường y = x", realLifeVi: "tính lãi kép ngân hàng, thang pH và độ lớn động đất Richter" },
  { titleVi: "Giới hạn Hàm số và Ý nghĩa Hình học của Đạo hàm", subject: "mathematics", grade: 11, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "derivative-explorer", formulaSlug: "quadratic-function", formulaLatex: "f'(x_0) = \\lim_{h \\to 0}\\frac{f(x_0+h)-f(x_0)}{h}", keyConceptVi: "cát tuyến tiến dần về tiếp tuyến và tốc độ biến thiên tức thời", realLifeVi: "tìm vận tốc tức thời từ đồ thị quãng đường và tối ưu hóa chi phí" },
  { titleVi: "Tích phân Riemann và Diện tích Hình phẳng", subject: "mathematics", grade: 12, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "integral-riemann", formulaSlug: "quadratic-function", formulaLatex: "S = \\int_a^b |f(x)|\\,dx", keyConceptVi: "xấp xỉ diện tích bằng tổng các hình chữ nhật mịn dần", realLifeVi: "tính quãng đường từ đồ thị vận tốc biến thiên bất kỳ" },
  { titleVi: "Hình học Không gian 3D: Lăng trụ, Hình chóp và Khối tròn xoay", subject: "mathematics", grade: 12, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "geometry-3d-solids", formulaSlug: "cube-volume", formulaLatex: "V_{\\text{chóp}} = \\frac{1}{3}S_{\\text{đáy}}h", keyConceptVi: "tính thể tích, diện tích toàn phần, thiết diện cắt và lưới trải phẳng", realLifeVi: "thiết kế bao bì hộp tiết kiệm vật liệu nhất" },
  { titleVi: "Xác suất Thực nghiệm và Luật Số lớn", subject: "mathematics", grade: 9, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "probability-lab", formulaSlug: "pythagorean-theorem", formulaLatex: "P(A) = \\frac{n(A)}{n(\\Omega)}", keyConceptVi: "tần suất thực nghiệm hội tụ về xác suất lý thuyết khi số phép thử lớn", realLifeVi: "dự báo rủi ro bảo hiểm và kiểm soát chất lượng sản xuất" },
  { titleVi: "Thống kê Mô tả: Trung bình, Phương sai và Độ lệch chuẩn", subject: "mathematics", grade: 10, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "statistics-explorer", formulaSlug: "pythagorean-theorem", formulaLatex: "\\sigma = \\sqrt{\\frac{1}{n}\\sum (x_i - \\bar{x})^2}", keyConceptVi: "đo mức độ tập trung và mức độ phân tán của mẫu số liệu", realLifeVi: "phân tích điểm thi và đánh giá độ ổn định của kết quả đo thực nghiệm" },
  { titleVi: "Cấp số Cộng và Cấp số Nhân", subject: "mathematics", grade: 11, chapterSlug: "ham-so-va-hinh-hoc-tuong-tac", chapterTitleVi: "Hàm số bậc hai, Pythagoras & Hình học 3D", simulationSlug: "arithmetic-sequence", formulaSlug: "quadratic-function", formulaLatex: "u_n = u_1 + (n-1)d, \\quad u_n = u_1 q^{n-1}", keyConceptVi: "quy luật tăng tuyến tính so với tăng theo lũy thừa", realLifeVi: "lập kế hoạch tiết kiệm định kỳ và mô hình phân chia tế bào" },

  // BIOLOGY (6 topics)
  { titleVi: "So sánh Tế bào Thực vật và Tế bào Động vật", subject: "biology", grade: 6, chapterSlug: "the-gioi-song-va-vu-tru", chapterTitleVi: "Thế giới Tế bào, Quang hợp & Đài Thiên văn", simulationSlug: "plant-cell", formulaSlug: "hardy-weinberg", formulaLatex: "\\text{Thành cellulose} + \\text{Lục lạp} + \\text{Không bào lớn}", keyConceptVi: "vai trò của lục lạp, thành tế bào, nhân và ti thể", realLifeVi: "giải thích vì sao thân cây đứng vững và lá có màu xanh lục" },
  { titleVi: "Cấu trúc Xoắn kép DNA và Nguyên tắc Bổ sung", subject: "biology", grade: 9, chapterSlug: "the-gioi-song-va-vu-tru", chapterTitleVi: "Thế giới Tế bào, Quang hợp & Đài Thiên văn", simulationSlug: "dna-structure", formulaSlug: "hardy-weinberg", formulaLatex: "A = T, \\quad G = C", keyConceptVi: "liên kết hydro đặc hiệu giữa các cặp bazơ nitơ A–T và G–C", realLifeVi: "xét nghiệm ADN nhận dạng sinh học và y học cá thể hóa" },
  { titleVi: "Quy luật Di truyền Mendel và Bảng Punnett", subject: "biology", grade: 9, chapterSlug: "the-gioi-song-va-vu-tru", chapterTitleVi: "Thế giới Tế bào, Quang hợp & Đài Thiên văn", simulationSlug: "mendelian-inheritance", formulaSlug: "hardy-weinberg", formulaLatex: "\\text{Aa} \\times \\text{Aa} \\Rightarrow 1\\text{AA} : 2\\text{Aa} : 1\\text{aa}", keyConceptVi: "kiểu gen đồng hợp, dị hợp và tỉ lệ phân li kiểu hình 3:1", realLifeVi: "chọn giống cây trồng năng suất cao và tư vấn di truyền" },
  { titleVi: "Quá trình Quang hợp và Hô hấp Tế bào", subject: "biology", grade: 7, chapterSlug: "the-gioi-song-va-vu-tru", chapterTitleVi: "Thế giới Tế bào, Quang hợp & Đài Thiên văn", simulationSlug: "photosynthesis", formulaSlug: "hardy-weinberg", formulaLatex: "6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{ánh sáng}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2", keyConceptVi: "chuyển hóa quang năng thành hóa năng và chu trình trao đổi khí", realLifeVi: "trồng cây xanh điều hòa không khí và tối ưu ánh sáng nhà kính" },
  { titleVi: "Hệ Tuần hoàn, Hệ Hô hấp và Cơ thể Người", subject: "biology", grade: 8, chapterSlug: "the-gioi-song-va-vu-tru", chapterTitleVi: "Thế giới Tế bào, Quang hợp & Đài Thiên văn", simulationSlug: "human-circulatory", formulaSlug: "hardy-weinberg", formulaLatex: "\\text{Tim} \\rightarrow \\text{Động mạch} \\rightarrow \\text{Mao mạch} \\rightarrow \\text{Tĩnh mạch}", keyConceptVi: "vòng tuần hoàn phổi và vòng tuần hoàn cơ thể vận chuyển oxi", realLifeVi: "đo nhịp tim khi vận động thể thao và phòng ngừa bệnh tim mạch" },
  { titleVi: "Chuỗi Thức ăn, Hệ Sinh thái và Vòng Tuần hoàn Nước", subject: "biology", grade: 8, chapterSlug: "the-gioi-song-va-vu-tru", chapterTitleVi: "Thế giới Tế bào, Quang hợp & Đài Thiên văn", simulationSlug: "food-chains", formulaSlug: "hardy-weinberg", formulaLatex: "\\text{Sinh vật sản xuất} \\rightarrow \\text{Tiêu thụ} \\rightarrow \\text{Phân giải}", keyConceptVi: "dòng năng lượng sinh thái và cân bằng đa dạng sinh học", realLifeVi: "bảo vệ rừng ngập mặn và ngăn ngừa suy giảm loài bản địa" },

  // ASTRONOMY (4 topics)
  { titleVi: "Các Pha của Mặt Trăng và Chu kỳ Tuần trăng", subject: "astronomy", grade: 6, chapterSlug: "the-gioi-song-va-vu-tru", chapterTitleVi: "Thế giới Tế bào, Quang hợp & Đài Thiên văn", simulationSlug: "moon-phases", formulaSlug: "universal-gravitation", formulaLatex: "T_{\\text{tuần trăng}} \\approx 29.53 \\text{ ngày}", keyConceptVi: "vị trí tương đối giữa Mặt Trời – Trái Đất – Mặt Trăng tạo ra trăng non, bán nguyệt, trăng tròn", realLifeVi: "lịch âm truyền thống Việt Nam và hiện tượng triều cường" },
  { titleVi: "Hiện tượng Nhật thực và Nguyệt thực", subject: "astronomy", grade: 6, chapterSlug: "the-gioi-song-va-vu-tru", chapterTitleVi: "Thế giới Tế bào, Quang hợp & Đài Thiên văn", simulationSlug: "solar-eclipse", formulaSlug: "universal-gravitation", formulaLatex: "\\text{Thẳng hàng: } \\text{Mặt Trời} - \\text{Mặt Trăng} - \\text{Trái Đất}", keyConceptVi: "vùng bóng tối, vùng bóng nửa tối và độ nghiêng 5° của quỹ đạo Mặt Trăng", realLifeVi: "quan sát nhật thực an toàn bằng kính lọc chuyên dụng" },
  { titleVi: "Độ nghiêng Trục Trái Đất và Bốn mùa Xuân – Hạ – Thu – Đông", subject: "astronomy", grade: 6, chapterSlug: "the-gioi-song-va-vu-tru", chapterTitleVi: "Thế giới Tế bào, Quang hợp & Đài Thiên văn", simulationSlug: "earth-seasons", formulaSlug: "universal-gravitation", formulaLatex: "\\varepsilon \\approx 23.44^\\circ", keyConceptVi: "góc chiếu tia sáng Mặt Trời thay đổi theo mùa chứ không phải do khoảng cách gần hay xa", realLifeVi: "giải thích mùa đông Bắc bán cầu trùng mùa hè Nam bán cầu" },
  { titleVi: "Cơ học Quỹ đạo, Định luật Kepler và Tốc độ Vũ trụ", subject: "astronomy", grade: 10, chapterSlug: "the-gioi-song-va-vu-tru", chapterTitleVi: "Thế giới Tế bào, Quang hợp & Đài Thiên văn", simulationSlug: "orbital-mechanics-sandbox", formulaSlug: "orbital-velocity", formulaLatex: "v_1 = \\sqrt{\\frac{GM}{r}}, \\quad v_2 = \\sqrt{2}\\,v_1", keyConceptVi: "quỹ đạo tròn, elip và tốc độ thoát ly khỏi trường hấp dẫn", realLifeVi: "phóng vệ tinh viễn thông địa tĩnh và tàu thăm dò Sao Hỏa" },
];

const TRACKS: Array<{
  suffixSlug: string;
  prefixTitleVi: string;
  duration: number;
  gradeShift: number;
  focusVi: string;
}> = [
  {
    suffixSlug: "kham-pha",
    prefixTitleVi: "Khám phá trực quan:",
    duration: 18,
    gradeShift: 0,
    focusVi: "quan sát hiện tượng cốt lõi và tương tác trực tiếp với mô phỏng",
  },
  {
    suffixSlug: "thuc-hanh",
    prefixTitleVi: "Thực hành thí nghiệm:",
    duration: 22,
    gradeShift: 0,
    focusVi: "thay đổi từng biến số, ghi bảng số liệu và rút ra quy luật thực nghiệm",
  },
  {
    suffixSlug: "van-dung",
    prefixTitleVi: "Vận dụng công thức:",
    duration: 25,
    gradeShift: 1,
    focusVi: "giải bài toán định lượng, đổi đơn vị SI và phân tích đồ thị",
  },
  {
    suffixSlug: "on-tap",
    prefixTitleVi: "Tổng hợp & Mở rộng:",
    duration: 20,
    gradeShift: 1,
    focusVi: "nhận diện sai lầm thường gặp, liên hệ đời sống và luyện tập phân hóa",
  },
];

function clampGrade(g: number): GradeLevel {
  return Math.max(6, Math.min(12, g)) as GradeLevel;
}

export const CURRICULUM_EXTRA_LESSONS: LessonDefinition[] = (() => {
  const list: LessonDefinition[] = [];
  let seq = 1;
  for (const seed of SEEDS) {
    for (const track of TRACKS) {
      const id = `LES-CUR-${String(seq).padStart(3, "0")}`;
      const slug = `${seed.simulationSlug}-${track.suffixSlug}-${seq}`;
      const grade = clampGrade(seed.grade + track.gradeShift);
      const guide = SUBJECT_GUIDE[seed.subject];
      list.push({
        id,
        slug,
        titleVi: `${track.prefixTitleVi} ${seed.titleVi}`,
        subject: seed.subject,
        grade,
        chapterSlug: seed.chapterSlug,
        chapterTitleVi: seed.chapterTitleVi,
        durationMinutes: track.duration,
        status: "implemented",
        curriculumNoteVi: `Lộ trình GDPT 2018 — Lớp ${grade} (${seed.chapterTitleVi}).`,
        objectivesVi: [
          `Hiểu rõ bản chất ${seed.keyConceptVi}.`,
          `Thực hành ${track.focusVi} ngay trong phòng thí nghiệm tương tác.`,
          `Liên hệ vận dụng vào thực tiễn: ${seed.realLifeVi}.`,
        ],
        prerequisitesVi: ["Kiến thức nền tảng chương trước", "Đổi đơn vị chuẩn SI"],
        simulationSlug: seed.simulationSlug,
        formulaSlugs: [seed.formulaSlug],
        guideCharacter: guide,
        quizId: SUBJECT_QUIZ[seed.subject],
        sections: [
          {
            id: `${id}-1`,
            stage: "observe",
            titleVi: "1. Quan sát hiện tượng",
            contentVi: `Mở mô phỏng "${seed.titleVi}" bên dưới và quan sát sự thay đổi của hệ khi điều chỉnh từng thanh trượt thông số.`,
            characterDialogue: {
              character: guide,
              state: "Explaining",
              textVi: `Trong buổi học này, chúng ta cùng tập trung vào ${track.focusVi} đối với ${seed.titleVi}!`,
            },
          },
          {
            id: `${id}-2`,
            stage: "predict",
            titleVi: "2. Dự đoán trước khi chạy",
            contentVi: `Trước khi thay đổi biến điều khiển chính, hãy dự đoán chiều hướng biến thiên của đại lượng đầu ra liên quan đến ${seed.keyConceptVi}.`,
            calloutVi: "Ghi nhanh dự đoán của em rồi chuyển sang chế độ Dự đoán trong khung mô phỏng để kiểm chứng!",
          },
          {
            id: `${id}-3`,
            stage: "experiment",
            titleVi: "3. Thực nghiệm tương tác",
            contentVi: `Thay đổi lần lượt từng thông số trong khi giữ cố định các biến còn lại, sau đó lưu lại cấu hình thí nghiệm của em vào Kho thí nghiệm cá nhân.`,
          },
          {
            id: `${id}-4`,
            stage: "analyze",
            titleVi: "4. Phân tích mô hình toán học",
            contentVi: `Quan sát biểu thức mô tả chính xác ${seed.keyConceptVi} và đối chiếu số liệu đo được trên màn hình:`,
            formulaLatex: seed.formulaLatex,
          },
          {
            id: `${id}-5`,
            stage: "explain",
            titleVi: "5. Giải thích bản chất khoa học",
            contentVi: `Mọi kết quả trong mô phỏng được tính xác định từ định luật gốc (không dùng số giả lập ngẫu nhiên), giúp em thấy rõ mối quan hệ nhân – quả giữa các đại lượng.`,
          },
          {
            id: `${id}-6`,
            stage: "apply",
            titleVi: "6. Vận dụng thực tế",
            contentVi: `Ứng dụng tiêu biểu trong đời sống: ${seed.realLifeVi}. Hãy thử tái hiện tình huống này bằng cách nhập các thông số phù hợp.`,
          },
          {
            id: `${id}-7`,
            stage: "review",
            titleVi: "7. Ôn tập & Kiểm tra hiểu bài",
            contentVi: `Hoàn thành bài kiểm tra tự động chấm điểm ở cuối trang và ghi tóm tắt bài học vào Sổ tay cá nhân Aetheria.`,
          },
        ],
      });
      seq += 1;
    }
  }
  return list;
})();

export interface BiologyHotspot {
  id: string;
  nameVi: string;
  xPct: number;
  yPct: number;
  color: string;
  functionVi: string;
  analogyVi: string;
}

export interface BiologyModelSpec {
  slug: string;
  titleVi: string;
  categoryVi: string;
  summaryVi: string;
  hotspots: BiologyHotspot[];
  interactiveControl?: {
    labelVi: string;
    unit: string;
    min: number;
    max: number;
    defaultValue: number;
    describeEffect: (val: number) => string;
  };
}

export const BIOLOGY_MODELS: Record<string, BiologyModelSpec> = {
  "animal-cell": {
    slug: "animal-cell",
    titleVi: "Cấu tạo Tế bào Động vật",
    categoryVi: "Tế bào học",
    summaryVi: "Nhấp vào từng bào quan để tìm hiểu chức năng sinh học và mối liên hệ giữa chúng trong tế bào nhân thực động vật.",
    hotspots: [
      { id: "nucleus", nameVi: "Nhân tế bào", xPct: 50, yPct: 48, color: "#7E57C2", functionVi: "Chứa vật chất di truyền DNA và điều khiển mọi hoạt động sống của tế bào.", analogyVi: "Trung tâm chỉ huy & thư viện lưu giữ bản thiết kế." },
      { id: "mitochondria", nameVi: "Ti thể", xPct: 28, yPct: 62, color: "#D96B43", functionVi: "Thực hiện hô hấp tế bào, phân giải đường tạo năng lượng ATP.", analogyVi: "Nhà máy phát điện của tế bào." },
      { id: "membrane", nameVi: "Màng sinh chất", xPct: 86, yPct: 50, color: "#426B57", functionVi: "Kiểm soát chọn lọc sự trao đổi các chất đi vào và đi ra khỏi tế bào.", analogyVi: "Cổng kiểm soát thông minh." },
      { id: "er", nameVi: "Lưới nội chất", xPct: 36, yPct: 32, color: "#3B74B8", functionVi: "Tổng hợp protein (lưới hạt) và lipid (lưới trơn), vận chuyển nội bào.", analogyVi: "Xưởng sản xuất và hệ thống đường ống." },
      { id: "golgi", nameVi: "Bộ máy Golgi", xPct: 69, yPct: 34, color: "#C99A43", functionVi: "Đóng gói, chỉnh sửa và phân phối protein đến đúng vị trí đích.", analogyVi: "Bưu cục phân loại và đóng gói." },
      { id: "lysosome", nameVi: "Lysosome", xPct: 67, yPct: 68, color: "#8C3B47", functionVi: "Chứa enzyme tiêu hóa phân hủy bào quan già và mảnh vụn tế bào.", analogyVi: "Trạm tái chế sinh học." },
    ],
  },
  "plant-cell": {
    slug: "plant-cell",
    titleVi: "Cấu tạo Tế bào Thực vật",
    categoryVi: "Tế bào học",
    summaryVi: "Khám phá 3 cấu trúc đặc trưng của tế bào thực vật so với tế bào động vật: thành tế bào cellulose, lục lạp và không bào trung tâm lớn.",
    hotspots: [
      { id: "cell-wall", nameVi: "Thành tế bào Cellulose", xPct: 90, yPct: 50, color: "#355E3B", functionVi: "Quy định hình dạng vững chắc và bảo vệ cơ học cho tế bào thực vật.", analogyVi: "Bức tường thành kiên cố." },
      { id: "chloroplast", nameVi: "Lục lạp", xPct: 26, yPct: 30, color: "#4CAF50", functionVi: "Chứa sắc tố diệp lục hấp thụ năng lượng ánh sáng để thực hiện quang hợp.", analogyVi: "Tấm pin năng lượng mặt trời tạo tinh bột." },
      { id: "vacuole", nameVi: "Không bào trung tâm", xPct: 55, yPct: 55, color: "#5FA8D3", functionVi: "Dự trữ nước, muối khoáng, sắc tố và duy trì sức trương của tế bào.", analogyVi: "Hồ chứa nước điều hòa áp suất." },
      { id: "nucleus", nameVi: "Nhân tế bào", xPct: 28, yPct: 66, color: "#7E57C2", functionVi: "Lưu trữ bộ gen DNA điều khiển sinh trưởng và phân bào.", analogyVi: "Thư viện trung tâm." },
      { id: "mitochondria", nameVi: "Ti thể", xPct: 73, yPct: 28, color: "#D96B43", functionVi: "Tạo năng lượng ATP cho hoạt động sống cả ngày lẫn đêm.", analogyVi: "Trạm năng lượng dự phòng 24/7." },
    ],
  },
  photosynthesis: {
    slug: "photosynthesis",
    titleVi: "Quá trình Quang hợp ở Lá cây",
    categoryVi: "Sinh lý thực vật",
    summaryVi: "6CO₂ + 6H₂O + Ánh sáng → C₆H₁₂O₆ + 6O₂. Điều chỉnh cường độ ánh sáng để quan sát tốc độ tạo bọt khí O₂.",
    hotspots: [
      { id: "sunlight", nameVi: "Năng lượng ánh sáng", xPct: 20, yPct: 22, color: "#F6CD91", functionVi: "Cung cấp năng lượng kích thích electron trong phân tử diệp lục.", analogyVi: "Nguồn năng lượng đầu vào." },
      { id: "stomata", nameVi: "Khí khổng (CO₂ vào, O₂ ra)", xPct: 50, yPct: 74, color: "#426B57", functionVi: "Đóng mở điều tiết trao đổi khí CO₂, O₂ và thoát hơi nước.", analogyVi: "Cửa sổ trao đổi khí của lá." },
      { id: "chloroplast", nameVi: "Lục lạp (Pha sáng & Chu trình Calvin)", xPct: 52, yPct: 44, color: "#2E8B57", functionVi: "Quang phân ly nước giải phóng O₂ và cố định CO₂ tạo đường glucose.", analogyVi: "Dây chuyền tổng hợp chất hữu cơ." },
    ],
    interactiveControl: {
      labelVi: "Cường độ ánh sáng",
      unit: "%",
      min: 0,
      max: 100,
      defaultValue: 70,
      describeEffect: (val) =>
        val < 15
          ? "Ánh sáng rất yếu: tốc độ quang hợp gần bằng 0, cây chủ yếu hô hấp."
          : val < 80
          ? `Ánh sáng ${val}%: tốc độ giải phóng O₂ tăng gần tuyến tính theo cường độ sáng (~${Math.round(val * 0.45)} bọt/phút).`
          : `Ánh sáng ${val}%: đạt gần điểm bão hòa ánh sáng — tốc độ quang hợp chững lại do giới hạn nồng độ CO₂ và enzyme.`,
    },
  },
  "dna-structure": {
    slug: "dna-structure",
    titleVi: "Cấu trúc chuỗi xoắn kép DNA",
    categoryVi: "Di truyền học",
    summaryVi: "Khám phá nguyên tắc bổ sung giữa các cặp bazơ nitơ A–T (2 liên kết hydro) và G–X (3 liên kết hydro).",
    hotspots: [
      { id: "backbone", nameVi: "Khung Đường – Photphat", xPct: 24, yPct: 48, color: "#243447", functionVi: "Tạo khung xương xoắn kép bền vững cho hai mạch polinucleotit ngược chiều.", analogyVi: "Hai tay vịn của chiếc thang xoắn." },
      { id: "at", nameVi: "Cặp Bazơ A – T", xPct: 52, yPct: 35, color: "#C99A43", functionVi: "Adenine liên kết bổ sung với Thymine bằng 2 liên kết hydro.", analogyVi: "Bậc thang loại 2 chốt nối." },
      { id: "gc", nameVi: "Cặp Bazơ G – X", xPct: 52, yPct: 62, color: "#426B57", functionVi: "Guanine liên kết bổ sung với Cytosine bằng 3 liên kết hydro.", analogyVi: "Bậc thang loại 3 chốt nối bền hơn." },
    ],
  },
  "cell-organelles": {
    slug: "cell-organelles",
    titleVi: "So sánh Bào quan Tế bào Nhân thực",
    categoryVi: "Tế bào học",
    summaryVi: "Đối chiếu chức năng chuyên hóa của các bào quan có màng kép, màng đơn và không màng.",
    hotspots: [
      { id: "double-mem", nameVi: "Màng kép (Nhân, Ti thể, Lục lạp)", xPct: 32, yPct: 38, color: "#7E57C2", functionVi: "Chứa vật chất di truyền riêng (ti thể, lục lạp có DNA vòng) và phụ trách năng lượng hoặc điều khiển.", analogyVi: "Các phòng kỹ thuật bảo mật hai lớp cửa." },
      { id: "single-mem", nameVi: "Màng đơn (ER, Golgi, Lysosome)", xPct: 66, yPct: 42, color: "#3B74B8", functionVi: "Tham gia hệ thống nội màng tổng hợp, vận chuyển và xử lý protein, lipid.", analogyVi: "Dây chuyền kho vận nội bộ." },
      { id: "ribosome", nameVi: "Ribosome (Không màng)", xPct: 48, yPct: 70, color: "#C99A43", functionVi: "Cấu tạo từ rRNA và protein, là nơi dịch mã mRNA tổng hợp chuỗi polypeptide.", analogyVi: "Máy in 3D chế tạo protein." },
    ],
  },
  "cellular-respiration": {
    slug: "cellular-respiration",
    titleVi: "Hô hấp Tế bào tại Ti thể",
    categoryVi: "Chuyển hóa Năng lượng",
    summaryVi: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Năng lượng (~30–32 ATP). Gồm 3 giai đoạn nối tiếp nhau.",
    hotspots: [
      { id: "glycolysis", nameVi: "Đường phân (Tế bào chất)", xPct: 22, yPct: 50, color: "#C99A43", functionVi: "Phân giải 1 phân tử glucose (6C) thành 2 axit piruvic (3C), thu lãi 2 ATP và 2 NADH.", analogyVi: "Bước sơ chế nhiên liệu đầu vào." },
      { id: "krebs", nameVi: "Chu trình Krebs (Chất nền ti thể)", xPct: 52, yPct: 44, color: "#D96B43", functionVi: "Oxi hóa hoàn toàn acetyl-CoA, giải phóng CO₂ và tạo nhiều chất khử NADH, FADH₂.", analogyVi: "Lò phản ứng nạp năng lượng trung tâm." },
      { id: "etc", nameVi: "Chuỗi truyền electron (Màng trong)", xPct: 78, yPct: 56, color: "#426B57", functionVi: "Dùng O₂ làm chất nhận electron cuối cùng để tổng hợp lượng lớn ATP (~26–28 ATP).", analogyVi: "Tua-bin phát điện công suất lớn." },
    ],
    interactiveControl: {
      labelVi: "Nồng độ O₂ cung cấp",
      unit: "%",
      min: 0,
      max: 100,
      defaultValue: 80,
      describeEffect: (val) =>
        val < 15
          ? "Thiếu O₂ nghiêm trọng: tế bào chuyển sang lên men kỵ khí, chỉ tạo ~2 ATP/glucose và tích tụ axit lactic/ethanol."
          : `O₂ ở mức ${val}%: hô hấp hiếu khí diễn ra mạnh tại ti thể, hiệu suất đạt ~${Math.round(18 + val * 0.14)} ATP/phân tử glucose.`,
    },
  },
  "human-circulatory": {
    slug: "human-circulatory",
    titleVi: "Hệ Tuần hoàn Người — Vòng Tuần hoàn Lớn & Nhỏ",
    categoryVi: "Sinh lý người",
    summaryVi: "Tim 4 ngăn bơm máu giàu O₂ đi nuôi cơ thể qua động mạch và thu hồi máu giàu CO₂ về phổi trao đổi khí.",
    hotspots: [
      { id: "heart", nameVi: "Tim 4 ngăn", xPct: 50, yPct: 50, color: "#8C3B47", functionVi: "Gồm 2 tâm nhĩ và 2 tâm thất co bóp nhịp nhàng tạo áp lực đẩy máu đi khắp cơ thể.", analogyVi: "Trạm bơm đôi hoạt động không ngừng nghỉ." },
      { id: "lungs-loop", nameVi: "Vòng tuần hoàn nhỏ (Phổi)", xPct: 50, yPct: 22, color: "#3B74B8", functionVi: "Đưa máu giàu CO₂ từ tâm thất phải lên phổi để thải CO₂ và nhận O₂.", analogyVi: "Trạm tiếp dưỡng khí." },
      { id: "arteries", nameVi: "Động mạch chủ (Máu giàu O₂)", xPct: 24, yPct: 54, color: "#D94E4E", functionVi: "Thành dày đàn hồi, dẫn máu áp suất cao giàu O₂ từ tâm thất trái đến các cơ quan.", analogyVi: "Tuyến cao tốc vận chuyển dưỡng khí." },
      { id: "capillaries", nameVi: "Mao mạch mô (Trao đổi chất)", xPct: 50, yPct: 78, color: "#C99A43", functionVi: "Thành mỏng 1 lớp tế bào giúp O₂, glucose khuếch tán vào tế bào và nhận CO₂.", analogyVi: "Mạng lưới giao hàng tận nhà." },
      { id: "veins", nameVi: "Tĩnh mạch chủ (Máu về tim)", xPct: 76, yPct: 54, color: "#4A6FA5", functionVi: "Có van một chiều giúp đưa máu giàu CO₂ trở về tâm nhĩ phải.", analogyVi: "Tuyến đường hồi lưu có van chống chảy ngược." },
    ],
    interactiveControl: {
      labelVi: "Nhịp tim (lần/phút)",
      unit: "bpm",
      min: 50,
      max: 160,
      defaultValue: 72,
      describeEffect: (val) =>
        `Với thể tích tâm thu ~70 mL và nhịp tim ${val} bpm, cung lượng tim đạt ~${((val * 70) / 1000).toFixed(1)} lít máu/phút.`,
    },
  },
  "human-digestive": {
    slug: "human-digestive",
    titleVi: "Hệ Tiêu hóa Người — Cơ học & Enzyme",
    categoryVi: "Sinh lý người",
    summaryVi: "Biến đổi thức ăn phức tạp thành các chất dinh dưỡng đơn giản (đường đơn, axit amin, axit béo) để hấp thụ.",
    hotspots: [
      { id: "mouth", nameVi: "Khoang miệng (Amylase)", xPct: 50, yPct: 18, color: "#C99A43", functionVi: "Nhai nghiền cơ học và enzyme amylase nước bọt thủy phân bước đầu tinh bột chín thành đường maltose.", analogyVi: "Xưởng nghiền sơ bộ." },
      { id: "stomach", nameVi: "Dạ dày (HCl & Pepsin)", xPct: 44, yPct: 44, color: "#8C3B47", functionVi: "Môi trường axit pH ≈ 2 diệt khuẩn và kích hoạt pepsin phân cắt protein thành chuỗi peptide ngắn.", analogyVi: "Bồn trộn hóa học axit." },
      { id: "small-intestine", nameVi: "Ruột non (Hấp thụ chính)", xPct: 54, yPct: 68, color: "#426B57", functionVi: "Nhận dịch mật, dịch tụy tiêu hóa triệt để và có hàng triệu lông ruột hấp thụ chất dinh dưỡng vào máu.", analogyVi: "Khu chiết xuất & hấp thụ siêu rộng." },
      { id: "large-intestine", nameVi: "Ruột già", xPct: 72, yPct: 76, color: "#74513C", functionVi: "Hấp thụ lại nước, muối khoáng và tạo khuôn chất thải nhờ hệ vi sinh vật cộng sinh.", analogyVi: "Trạm thu hồi nước cuối cùng." },
    ],
  },
  "human-respiratory": {
    slug: "human-respiratory",
    titleVi: "Hệ Hô hấp & Trao đổi Khí tại Phế nang",
    categoryVi: "Sinh lý người",
    summaryVi: "Cử động co giãn của cơ hoành và cơ liên sườn thay đổi thể tích lồng ngực giúp không khí lưu thông.",
    hotspots: [
      { id: "trachea", nameVi: "Khí quản & Phế quản", xPct: 50, yPct: 24, color: "#3B74B8", functionVi: "Dẫn khí vào phổi, có vòng sụn giữ ống mở và lớp nhầy – lông rung lọc bụi.", analogyVi: "Ống dẫn khí kèm màng lọc." },
      { id: "alveoli", nameVi: "Phế nang (Trao đổi O₂/CO₂)", xPct: 34, yPct: 54, color: "#D96B43", functionVi: "Bề mặt ẩm mỏng bao quanh bởi mạng mao mạch giúp O₂ khuếch tán vào máu và CO₂ thoát ra.", analogyVi: "Hàng trăm triệu túi trao đổi khí siêu nhỏ." },
      { id: "diaphragm", nameVi: "Cơ hoành", xPct: 50, yPct: 78, color: "#8C3B47", functionVi: "Hạ xuống khi hít vào (tăng thể tích phổi, giảm áp suất) và nâng lên khi thở ra.", analogyVi: "Piston tự nhiên dưới đáy lồng ngực." },
    ],
    interactiveControl: {
      labelVi: "Nhịp thở (lần/phút)",
      unit: "lần/phút",
      min: 10,
      max: 40,
      defaultValue: 16,
      describeEffect: (val) =>
        `Với khí lưu thông ~0.5 L/lần và tần số ${val} lần/phút, thông khí phổi đạt ~${(val * 0.5).toFixed(1)} L không khí/phút.`,
    },
  },
  "nervous-system": {
    slug: "nervous-system",
    titleVi: "Hệ Thần kinh & Cung Phản xạ",
    categoryVi: "Sinh lý người",
    summaryVi: "Xung thần kinh truyền theo chiều một chiều: Cơ quan thụ cảm → Nơron hướng tâm → Trung ương → Nơron ly tâm → Cơ quan đáp ứng.",
    hotspots: [
      { id: "receptor", nameVi: "Cơ quan thụ cảm", xPct: 18, yPct: 60, color: "#C99A43", functionVi: "Tiếp nhận kích thích nhiệt, ánh sáng, cơ học và biến thành xung điện thần kinh.", analogyVi: "Cảm biến đầu vào." },
      { id: "cns", nameVi: "Não bộ & Tủy sống", xPct: 50, yPct: 28, color: "#7E57C2", functionVi: "Phân tích thông tin, ra quyết định (não) hoặc điều khiển phản xạ nhanh tự vệ (tủy sống).", analogyVi: "Bộ vi xử lý trung tâm." },
      { id: "synapse", nameVi: "Synapse (Khớp thần kinh)", xPct: 66, yPct: 52, color: "#3B74B8", functionVi: "Truyền tín hiệu qua khe synap nhờ chất trung gian hóa học (như acetylcholine).", analogyVi: "Trạm chuyển tiếp tín hiệu một chiều." },
      { id: "effector", nameVi: "Cơ quan đáp ứng (Cơ/Tuyến)", xPct: 82, yPct: 66, color: "#426B57", functionVi: "Thực hiện co cơ rụt tay hoặc tiết dịch đáp lại kích thích ban đầu.", analogyVi: "Bộ chấp hành thực thi lệnh." },
    ],
  },
  "food-chains": {
    slug: "food-chains",
    titleVi: "Chuỗi & Lưới Thức ăn — Tháp Năng lượng",
    categoryVi: "Sinh thái học",
    summaryVi: "Năng lượng truyền qua mỗi bậc dinh dưỡng chỉ giữ lại khoảng 10% (quy tắc Lindeman), phần lớn thất thoát dưới dạng nhiệt.",
    hotspots: [
      { id: "producer", nameVi: "Sinh vật sản xuất (Thực vật)", xPct: 18, yPct: 68, color: "#426B57", functionVi: "Quang hợp tổng hợp chất hữu cơ từ CO₂, nước và ánh sáng Mặt Trời (100% năng lượng nền).", analogyVi: "Nguồn tạo năng lượng sinh học." },
      { id: "primary", nameVi: "Tiêu thụ bậc 1 (ĐV ăn cỏ)", xPct: 42, yPct: 54, color: "#C99A43", functionVi: "Sử dụng thực vật làm thức ăn, tích lũy ~10% năng lượng từ bậc trước.", analogyVi: "Bậc truyền năng lượng đầu tiên." },
      { id: "secondary", nameVi: "Tiêu thụ bậc 2–3 (ĐV ăn thịt)", xPct: 66, yPct: 38, color: "#8C3B47", functionVi: "Kiểm soát mật độ quần thể con mồi, tích lũy ~1% đến 0.1% năng lượng ban đầu.", analogyVi: "Người giữ cân bằng trên đỉnh tháp." },
      { id: "decomposer", nameVi: "Sinh vật phân giải (Vi khuẩn, Nấm)", xPct: 84, yPct: 72, color: "#74513C", functionVi: "Phân hủy xác sinh vật thành muối khoáng trả lại cho đất để thực vật tái sử dụng.", analogyVi: "Đội ngũ tái chế tuần hoàn của thiên nhiên." },
    ],
    interactiveControl: {
      labelVi: "Năng lượng Sinh vật sản xuất",
      unit: "kcal",
      min: 1000,
      max: 20000,
      defaultValue: 10000,
      describeEffect: (val) =>
        `Theo quy tắc 10%: Bậc 1 nhận ${val} kcal → Tiêu thụ bậc 1: ~${Math.round(val * 0.1)} kcal → Bậc 2: ~${Math.round(val * 0.01)} kcal → Bậc 3: ~${Math.round(val * 0.001)} kcal.`,
    },
  },
  "ecosystems-balance": {
    slug: "ecosystems-balance",
    titleVi: "Cân bằng Động Hệ Sinh thái (Con mồi – Vật săn mồi)",
    categoryVi: "Sinh thái học",
    summaryVi: "Quần thể sinh vật tự điều chỉnh theo cơ chế khống chế sinh học và giới hạn sức chứa của môi trường.",
    hotspots: [
      { id: "habitat", nameVi: "Nhân tố vô sinh (Ánh sáng, Nước, Đất)", xPct: 24, yPct: 32, color: "#3B74B8", functionVi: "Quy định sức chứa tối đa của môi trường sống đối với quần xã sinh vật.", analogyVi: "Nền tảng tài nguyên của ngôi nhà chung." },
      { id: "prey", nameVi: "Quần thể Con mồi (Thỏ)", xPct: 48, yPct: 62, color: "#426B57", functionVi: "Tăng nhanh khi thức ăn dồi dào, kéo theo sự tăng trưởng chậm pha của vật săn mồi.", analogyVi: "Nhịp sóng tăng trưởng." },
      { id: "predator", nameVi: "Quần thể Vật săn mồi (Cáo)", xPct: 76, yPct: 42, color: "#8C3B47", functionVi: "Khống chế mật độ con mồi giúp thảm thực vật không bị cạn kiệt.", analogyVi: "Bộ điều tốc sinh học." },
    ],
    interactiveControl: {
      labelVi: "Độ che phủ thảm thực vật",
      unit: "%",
      min: 10,
      max: 100,
      defaultValue: 75,
      describeEffect: (val) =>
        val < 30
          ? "Thảm thực vật suy giảm nặng: chuỗi thức ăn bị đứt gãy, nguy cơ suy thoái hệ sinh thái."
          : `Độ che phủ ${val}%: sức chứa môi trường ổn định, duy trì cân bằng động giữa con mồi và vật ăn thịt.`,
    },
  },
  "water-cycle": {
    slug: "water-cycle",
    titleVi: "Vòng Tuần hoàn Nước trong Tự nhiên",
    categoryVi: "Khoa học Trái Đất & Sinh thái",
    summaryVi: "Dưới tác dụng của năng lượng Mặt Trời và trọng lực, nước liên tục chuyển thể giữa đại dương, khí quyển và lục địa.",
    hotspots: [
      { id: "evaporation", nameVi: "Bốc hơi & Thoát hơi nước", xPct: 24, yPct: 68, color: "#3B74B8", functionVi: "Nước biển, sông hồ hấp thụ nhiệt Mặt Trời chuyển thành hơi nước bay lên khí quyển.", analogyVi: "Máy bơm nhiệt tự nhiên của Mặt Trời." },
      { id: "condensation", nameVi: "Ngưng tụ tạo mây", xPct: 50, yPct: 22, color: "#7E57C2", functionVi: "Hơi nước lên cao gặp lạnh ngưng tụ thành các giọt nước và tinh thể băng li ti tạo mây.", analogyVi: "Kho dự trữ nước trên bầu trời." },
      { id: "precipitation", nameVi: "Mưa & Tuyết rơi", xPct: 74, yPct: 44, color: "#426B57", functionVi: "Giọt nước trong mây đủ nặng sẽ rơi xuống mặt đất dưới tác dụng của trọng lực.", analogyVi: "Hệ thống tưới tiêu toàn cầu." },
      { id: "runoff", nameVi: "Dòng chảy mặt & Nước ngầm", xPct: 62, yPct: 78, color: "#C99A43", functionVi: "Nước thấm xuống tầng đất tạo mạch nước ngầm và theo sông suối quay trở về đại dương.", analogyVi: "Mạng lưới dẫn nước hoàn nguyên." },
    ],
    interactiveControl: {
      labelVi: "Bức xạ nhiệt Mặt Trời",
      unit: "%",
      min: 20,
      max: 100,
      defaultValue: 65,
      describeEffect: (val) =>
        `Cường độ bức xạ ${val}%: tốc độ bốc hơi đại dương tăng tỉ lệ thuận, thúc đẩy quá trình tạo mây và lưu lượng mưa tuần hoàn.`,
    },
  },
};

export interface PunnettResult {
  parent1: string;
  parent2: string;
  grid: string[][];
  genotypeRatios: Record<string, number>;
  dominantCount: number;
  recessiveCount: number;
  phenotypeSummaryVi: string;
}

export function computeMendelianPunnett(
  parent1: "AA" | "Aa" | "aa",
  parent2: "AA" | "Aa" | "aa",
  dominantTraitVi = "Hạt vàng",
  recessiveTraitVi = "Hạt xanh"
): PunnettResult {
  const g1 = [parent1[0], parent1[1]];
  const g2 = [parent2[0], parent2[1]];
  const grid: string[][] = [];
  const counts: Record<string, number> = { AA: 0, Aa: 0, aa: 0 };

  for (let r = 0; r < 2; r++) {
    const row: string[] = [];
    for (let c = 0; c < 2; c++) {
      const pair = [g1[r], g2[c]].sort().join(""); // "A" < "a" in ASCII so AA, Aa, aa!
      row.push(pair);
      counts[pair] = (counts[pair] ?? 0) + 1;
    }
    grid.push(row);
  }

  const dominantCount = (counts.AA ?? 0) + (counts.Aa ?? 0);
  const recessiveCount = counts.aa ?? 0;

  return {
    parent1,
    parent2,
    grid,
    genotypeRatios: counts,
    dominantCount,
    recessiveCount,
    phenotypeSummaryVi: `${dominantCount * 25}% ${dominantTraitVi} : ${recessiveCount * 25}% ${recessiveTraitVi}`,
  };
}

export function getBiologyModel(slug: string): BiologyModelSpec {
  if (BIOLOGY_MODELS[slug]) return BIOLOGY_MODELS[slug];
  return {
    slug,
    titleVi: "Mô hình Sinh học Trực quan",
    categoryVi: "Sinh học & Hệ sinh thái",
    summaryVi: "Khám phá từng thành phần cấu tạo và dòng năng lượng – vật chất trong hệ sinh học sống.",
    hotspots: [
      { id: "input", nameVi: "Nguồn đầu vào (Vật chất & Năng lượng)", xPct: 24, yPct: 48, color: "#426B57", functionVi: "Cung cấp chất dinh dưỡng, nước và năng lượng cho hệ thống sinh học.", analogyVi: "Đầu vào duy trì sự sống." },
      { id: "core", nameVi: "Cơ quan / Trung tâm chuyển hóa", xPct: 50, yPct: 48, color: "#C99A43", functionVi: "Thực hiện trao đổi chất, truyền tín hiệu hoặc chuyển hóa năng lượng.", analogyVi: "Trái tim vận hành hệ thống." },
      { id: "output", nameVi: "Sản phẩm & Cân bằng nội môi", xPct: 78, yPct: 48, color: "#3B74B8", functionVi: "Tạo ra sản phẩm sinh học và giữ ổn định môi trường bên trong.", analogyVi: "Cơ chế tự điều hòa cân bằng." },
    ],
  };
}

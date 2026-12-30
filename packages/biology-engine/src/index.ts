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

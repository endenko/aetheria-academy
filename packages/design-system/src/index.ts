import type { SubjectId } from "@aetheria/shared-types";

export const AETHERIA_COLORS = {
  academyNavy: "#243447",
  vintageCream: "#FFF8E7",
  parchment: "#F4E4C1",
  antiqueGold: "#C99A43",
  forestGreen: "#426B57",
  burgundy: "#8C3B47",
  walnutBrown: "#74513C",
  softLavender: "#C9B6E4",
  skyBlue: "#A9D9EE",
  sageGreen: "#B8D8B2",
  rosePink: "#F3B8B8",
  softOrange: "#F6CD91",
  inkBlack: "#282622",
} as const;

export const AETHERIA_TYPOGRAPHY = {
  headingFont: "var(--font-lora), 'Lora', Georgia, serif",
  bodyFont: "var(--font-be-vietnam), 'Be Vietnam Pro', system-ui, sans-serif",
  monoFont: "var(--font-ibm-mono), 'IBM Plex Mono', monospace",
  handwrittenFont: "var(--font-patrick-hand), 'Patrick Hand', cursive",
  minBodyPx: 16,
} as const;

export const AETHERIA_RADII = {
  sm: "12px",
  md: "16px",
  lg: "20px",
  xl: "24px",
} as const;

export const AETHERIA_SHADOWS = {
  parchment: "0 8px 24px -6px rgba(36, 52, 71, 0.12), 0 2px 6px rgba(116, 81, 60, 0.08)",
  elevated: "0 16px 36px -10px rgba(36, 52, 71, 0.18), 0 4px 12px rgba(201, 154, 67, 0.14)",
  insetBrass: "inset 0 1px 0 rgba(255, 248, 231, 0.8), 0 0 0 1px rgba(201, 154, 67, 0.55)",
} as const;

export interface SubjectTheme {
  id: SubjectId;
  nameVi: string;
  locationVi: string;
  visualThemeVi: string;
  accentHex: string;
  softBgHex: string;
  borderHex: string;
  route: string;
  characterId: "aurelius" | "rosalie" | "fibonaccius" | "flora" | "lumi";
}

export const SUBJECT_THEMES: Record<SubjectId, SubjectTheme> = {
  physics: {
    id: "physics",
    nameVi: "Vật lý",
    locationVi: "Xưởng Cơ khí & Đài Thiên văn",
    visualThemeVi: "Đài thiên văn và xưởng cơ khí",
    accentHex: "#A9D9EE",
    softBgHex: "#EEF7FB",
    borderHex: "#5B9EC2",
    route: "/physics",
    characterId: "aurelius",
  },
  chemistry: {
    id: "chemistry",
    nameVi: "Hóa học",
    locationVi: "Phòng Thí nghiệm Cổ điển",
    visualThemeVi: "Phòng thí nghiệm cổ điển",
    accentHex: "#F3B8B8",
    softBgHex: "#FDF0F0",
    borderHex: "#C76E6E",
    route: "/chemistry",
    characterId: "rosalie",
  },
  mathematics: {
    id: "mathematics",
    nameVi: "Toán học",
    locationVi: "Thư viện Hoàng gia Hình học",
    visualThemeVi: "Thư viện hình học",
    accentHex: "#F6CD91",
    softBgHex: "#FEF7EB",
    borderHex: "#C99A43",
    route: "/mathematics",
    characterId: "fibonaccius",
  },
  biology: {
    id: "biology",
    nameVi: "Sinh học",
    locationVi: "Nhà kính Thực vật",
    visualThemeVi: "Nhà kính thực vật",
    accentHex: "#B8D8B2",
    softBgHex: "#F1F8EF",
    borderHex: "#426B57",
    route: "/biology",
    characterId: "flora",
  },
  astronomy: {
    id: "astronomy",
    nameVi: "Thiên văn học",
    locationVi: "Tháp Quan sát Bầu trời",
    visualThemeVi: "Tháp quan sát bầu trời",
    accentHex: "#C9B6E4",
    softBgHex: "#F4F0FA",
    borderHex: "#6D5694",
    route: "/astronomy",
    characterId: "lumi",
  },
  "natural-science": {
    id: "natural-science",
    nameVi: "Khoa học Tự nhiên",
    locationVi: "Bảo tàng Khám phá",
    visualThemeVi: "Bảo tàng khám phá",
    accentHex: "#F4E4C1",
    softBgHex: "#FFF8E7",
    borderHex: "#C99A43",
    route: "/subjects",
    characterId: "lumi",
  },
};

export interface TimeMachineEraTheme {
  id: string;
  eraVi: string;
  yearLabel: string;
  experienceVi: string;
  simulationSlug: string;
  bgGradient: string;
  cardBg: string;
  accentHex: string;
  textHex: string;
  chamberDecorVi: string;
  historicalNoteVi: string;
}

export const TIME_MACHINE_ERAS: TimeMachineEraTheme[] = [
  {
    id: "ancient-greece",
    eraVi: "Hy Lạp cổ đại",
    yearLabel: "Khoảng 250 TCN",
    experienceVi: "Khám phá lực đẩy Archimedes tại Syracuse",
    simulationSlug: "archimedes-buoyancy",
    bgGradient: "linear-gradient(135deg, #F4E8D1 0%, #E7D3AD 100%)",
    cardBg: "#FFF9EE",
    accentHex: "#B57B2B",
    textHex: "#2F2418",
    chamberDecorVi: "Cuộn giấy cói, bể nước đá cẩm thạch và vương miện vàng",
    historicalNoteVi: "Archimedes xây dựng nguyên lý lực đẩy thủy tĩnh bằng phương pháp hình học và thực nghiệm cân bằng.",
  },
  {
    id: "seventeenth-century",
    eraVi: "Thế kỷ XVII",
    yearLabel: "1609 – 1638",
    experienceVi: "Khám phá rơi tự do và quán tính cùng Galileo",
    simulationSlug: "free-fall",
    bgGradient: "linear-gradient(135deg, #F0E1C8 0%, #D9C09A 100%)",
    cardBg: "#FCF5E8",
    accentHex: "#8C3B47",
    textHex: "#282622",
    chamberDecorVi: "Máng nghiêng gỗ sồi, đồng hồ nước và kính viễn vọng đồng",
    historicalNoteVi: "Galileo thực nghiệm trên mặt phẳng nghiêng để chứng minh gia tốc rơi tự do không phụ thuộc vào khối lượng khi bỏ qua cản khí.",
  },
  {
    id: "newton-1687",
    eraVi: "Năm 1687",
    yearLabel: "1687 — Principia",
    experienceVi: "Tìm hiểu ba định luật chuyển động Newton",
    simulationSlug: "newton-second-law",
    bgGradient: "linear-gradient(135deg, #EAE3D2 0%, #C9D9E4 100%)",
    cardBg: "#FFF8E7",
    accentHex: "#243447",
    textHex: "#243447",
    chamberDecorVi: "Bản thảo Principia, lăng kính thủy tinh và xe thí nghiệm cơ học",
    historicalNoteVi: "Isaac Newton thống nhất cơ học mặt đất và cơ học thiên thể trong bộ Philosophiæ Naturalis Principia Mathematica.",
  },
  {
    id: "nineteenth-century",
    eraVi: "Thế kỷ XIX",
    yearLabel: "1827 – 1865",
    experienceVi: "Khám phá định luật Ohm và điện từ học",
    simulationSlug: "ohm-law",
    bgGradient: "linear-gradient(135deg, #E2E8EE 0%, #C5D5E2 100%)",
    cardBg: "#F7FAFC",
    accentHex: "#315B7C",
    textHex: "#1E2D3D",
    chamberDecorVi: "Cuộn dây đồng, kim điện kế, pin Volta và nam châm móng ngựa",
    historicalNoteVi: "Georg Ohm, Michael Faraday và James Clerk Maxwell đặt nền móng cho kỹ thuật điện và thuyết điện từ.",
  },
  {
    id: "mendeleev-1869",
    eraVi: "Năm 1869",
    yearLabel: "1869 — Bảng Tuần Hoàn",
    experienceVi: "Khám phá quy luật tuần hoàn các nguyên tố hóa học",
    simulationSlug: "periodic-table",
    bgGradient: "linear-gradient(135deg, #F8E5E5 0%, #ECD1C5 100%)",
    cardBg: "#FFF7F5",
    accentHex: "#8C3B47",
    textHex: "#2C1E20",
    chamberDecorVi: "Bộ thẻ nguyên tố viết tay, bình cầu cổ ngỗng và cân phân tích",
    historicalNoteVi: "Dmitri Mendeleev sắp xếp các nguyên tố theo quy luật tuần hoàn và mạnh dạn để trống các ô dự đoán nguyên tố chưa tìm thấy.",
  },
  {
    id: "twentieth-century",
    eraVi: "Thế kỷ XX",
    yearLabel: "1905 – 1927",
    experienceVi: "Khám phá hiệu ứng quang điện và vật lý hiện đại",
    simulationSlug: "photoelectric-effect",
    bgGradient: "linear-gradient(135deg, #E8E1F2 0%, #CFC3E3 100%)",
    cardBg: "#FAF7FE",
    accentHex: "#5B4582",
    textHex: "#251E33",
    chamberDecorVi: "Ống chân không quang điện, quang phổ kế và bảng phấn phương trình",
    historicalNoteVi: "Albert Einstein giải thích hiệu ứng quang điện bằng khái niệm lượng tử ánh sáng (photon), mở ra kỷ nguyên cơ học lượng tử.",
  },
  {
    id: "space-age",
    eraVi: "Kỷ nguyên Vũ trụ",
    yearLabel: "1957 – Hiện đại",
    experienceVi: "Khám phá quỹ đạo hành tinh và du hành không gian",
    simulationSlug: "planetary-orbits",
    bgGradient: "linear-gradient(135deg, #1E2C3E 0%, #2F4059 100%)",
    cardBg: "#243447",
    accentHex: "#C99A43",
    textHex: "#FFF8E7",
    chamberDecorVi: "Bản đồ sao quỹ đạo, mô hình vệ tinh và đồng hồ thiên văn",
    historicalNoteVi: "Các định luật Kepler và Newton được áp dụng trực tiếp để tính toán quỹ đạo vệ tinh và tàu thăm dò liên hành tinh.",
  },
];

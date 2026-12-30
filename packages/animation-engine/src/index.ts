import type { CharacterAnimationState, CharacterId, SubjectId } from "@aetheria/shared-types";

export interface AcademyCharacterProfile {
  id: CharacterId;
  nameVi: string;
  roleVi: string;
  subject: SubjectId;
  appearanceVi: string;
  personalityVi: string;
  signaturePropVi: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  sampleQuoteVi: string;
}

export const ALL_CHARACTER_STATES: CharacterAnimationState[] = [
  "Idle",
  "Blink",
  "Thinking",
  "Explaining",
  "Pointing",
  "Reading",
  "Writing",
  "Surprised",
  "Happy",
  "Confused",
  "Celebrating",
  "Encouraging",
  "Sleeping",
  "Flying",
  "Discovering",
];

export const ACADEMY_CHARACTERS: Record<CharacterId, AcademyCharacterProfile> = {
  aurelius: {
    id: "aurelius",
    nameVi: "Giáo sư Aurelius",
    roleVi: "Giáo sư Vật lý",
    subject: "physics",
    appearanceVi: "Tóc bạc, kính tròn, áo khoác xanh navy, cầm đồng hồ quả quýt.",
    personalityVi: "Vui vẻ, ấm áp và luôn khơi gợi tư duy bằng những câu hỏi dự đoán.",
    signaturePropVi: "Đồng hồ quả quýt đồng thau",
    primaryColor: "#243447",
    secondaryColor: "#A9D9EE",
    accentColor: "#C99A43",
    sampleQuoteVi: "Nếu thầy đẩy chiếc xe mạnh gấp đôi, theo em gia tốc sẽ thay đổi như thế nào?",
  },
  rosalie: {
    id: "rosalie",
    nameVi: "Giáo sư Rosalie",
    roleVi: "Giáo sư Hóa học",
    subject: "chemistry",
    appearanceVi: "Tóc nâu xoăn, áo blouse phong cách cổ điển, đeo kính bảo hộ.",
    personalityVi: "Tỉ mỉ, yêu thí nghiệm trực quan và luôn đề cao an toàn phòng thí nghiệm.",
    signaturePropVi: "Bình tam giác thủy tinh phát sáng nhẹ",
    primaryColor: "#8C3B47",
    secondaryColor: "#F3B8B8",
    accentColor: "#C99A43",
    sampleQuoteVi: "Hãy quan sát màu sắc dung dịch thay đổi khi độ pH dịch chuyển qua mốc trung tính nhé!",
  },
  fibonaccius: {
    id: "fibonaccius",
    nameVi: "Giáo sư Fibonaccius",
    roleVi: "Giáo sư Toán học",
    subject: "mathematics",
    appearanceVi: "Áo ghi lê màu nâu gỗ, mang theo compa và thước kẻ đồng.",
    personalityVi: "Sâu sắc, yêu vẻ đẹp đối xứng của đồ thị và các câu đố hình học.",
    signaturePropVi: "Compa vàng & thước thẳng cổ điển",
    primaryColor: "#74513C",
    secondaryColor: "#F6CD91",
    accentColor: "#C99A43",
    sampleQuoteVi: "Mỗi hệ số trong phương trình đều kể một câu chuyện về hình dáng của đường cong.",
  },
  flora: {
    id: "flora",
    nameVi: "Nhà nghiên cứu Flora",
    roleVi: "Nhà nghiên cứu Sinh học",
    subject: "biology",
    appearanceVi: "Trang phục xanh lá nhã nhặn, mang theo sổ tay thực vật và kính lúp.",
    personalityVi: "Dịu dàng, yêu thiên nhiên và giỏi giải thích cấu trúc sống phức tạp thành sơ đồ dễ hiểu.",
    signaturePropVi: "Sổ thực vật ép lá & kính lúp",
    primaryColor: "#426B57",
    secondaryColor: "#B8D8B2",
    accentColor: "#C99A43",
    sampleQuoteVi: "Bên trong mỗi chiếc lá nhỏ là hàng triệu nhà máy quang hợp đang miệt mài hoạt động!",
  },
  lumi: {
    id: "lumi",
    nameVi: "Lumi",
    roleVi: "Linh vật & Trợ lý AI Học viện",
    subject: "astronomy",
    appearanceVi: "Chú cú phép thuật lông màu kem, kính tròn vàng, áo choàng tốt nghiệp xanh navy và cuốn sổ bay.",
    personalityVi: "Thông minh, thân thiện, khích lệ học sinh tự tìm ra quy luật trước khi đưa đáp án.",
    signaturePropVi: "Cuốn sổ ghi chép bay lơ lửng",
    primaryColor: "#243447",
    secondaryColor: "#C9B6E4",
    accentColor: "#C99A43",
    sampleQuoteVi: "Chào em! Hôm nay chúng ta chạm vào định luật nào của vũ trụ đây?",
  },
};

export interface CharacterMotionSpec {
  cssAnimation: string;
  eyeExpression: "normal" | "blink" | "wide" | "happy" | "sleep" | "focused";
  mouthExpression: "smile" | "open" | "thinking" | "surprised" | "cheer";
  badgeIcon: string;
  labelVi: string;
}

export const CHARACTER_STATE_SPECS: Record<CharacterAnimationState, CharacterMotionSpec> = {
  Idle: { cssAnimation: "animate-float-gentle", eyeExpression: "normal", mouthExpression: "smile", badgeIcon: "✦", labelVi: "Nghỉ nhẹ" },
  Blink: { cssAnimation: "animate-float-gentle", eyeExpression: "blink", mouthExpression: "smile", badgeIcon: "•", labelVi: "Chớp mắt" },
  Thinking: { cssAnimation: "animate-pulse-soft", eyeExpression: "focused", mouthExpression: "thinking", badgeIcon: "?", labelVi: "Suy nghĩ" },
  Explaining: { cssAnimation: "animate-nod-gentle", eyeExpression: "normal", mouthExpression: "open", badgeIcon: "!", labelVi: "Giải thích" },
  Pointing: { cssAnimation: "animate-float-gentle", eyeExpression: "focused", mouthExpression: "smile", badgeIcon: "→", labelVi: "Chỉ dẫn" },
  Reading: { cssAnimation: "animate-none", eyeExpression: "focused", mouthExpression: "thinking", badgeIcon: "📖", labelVi: "Đọc sách" },
  Writing: { cssAnimation: "animate-nod-gentle", eyeExpression: "focused", mouthExpression: "smile", badgeIcon: "✎", labelVi: "Ghi chép" },
  Surprised: { cssAnimation: "animate-pop-once", eyeExpression: "wide", mouthExpression: "surprised", badgeIcon: "!!", labelVi: "Ngạc nhiên" },
  Happy: { cssAnimation: "animate-bounce-gentle", eyeExpression: "happy", mouthExpression: "cheer", badgeIcon: "★", labelVi: "Vui vẻ" },
  Confused: { cssAnimation: "animate-tilt-soft", eyeExpression: "wide", mouthExpression: "thinking", badgeIcon: "?!", labelVi: "Thắc mắc" },
  Celebrating: { cssAnimation: "animate-bounce-gentle", eyeExpression: "happy", mouthExpression: "cheer", badgeIcon: "★", labelVi: "Chúc mừng" },
  Encouraging: { cssAnimation: "animate-nod-gentle", eyeExpression: "happy", mouthExpression: "smile", badgeIcon: "♥", labelVi: "Khích lệ" },
  Sleeping: { cssAnimation: "animate-none", eyeExpression: "sleep", mouthExpression: "thinking", badgeIcon: "zZ", labelVi: "Đang ngủ" },
  Flying: { cssAnimation: "animate-fly-soft", eyeExpression: "happy", mouthExpression: "smile", badgeIcon: "✧", labelVi: "Bay lượn" },
  Discovering: { cssAnimation: "animate-pop-once", eyeExpression: "wide", mouthExpression: "cheer", badgeIcon: "✦", labelVi: "Khám phá" },
};

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

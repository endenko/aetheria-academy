import type { GradeLevel, SubjectId } from "@aetheria/shared-types";

export interface YouTubeTimestampCue {
  time: string;
  noteVi: string;
}

export interface RealYouTubeVideo {
  id: string;
  youtubeId: string;
  titleVi: string;
  originalTitle: string;
  channel: string;
  subject: SubjectId;
  grades: GradeLevel[];
  durationLabel: string;
  localThumbPath: string;
  summaryVi: string;
  observationPromptsVi: string[];
  timestamps: YouTubeTimestampCue[];
  relatedSimSlugs: string[];
  relatedLessonSlugs: string[];
}

export interface RealVisualAsset {
  id: string;
  titleVi: string;
  captionVi: string;
  subject: SubjectId;
  kind: "photo" | "animation" | "historical_plate" | "microscope";
  src: string;
  creditVi: string;
  license: string;
  relatedSimSlugs: string[];
}

export interface OfflineLabVideoClip {
  id: string;
  titleVi: string;
  descVi: string;
  subject: SubjectId;
  videoSrc: string;
  downloadFilename: string;
  durationSec: number;
  sizeLabel: string;
  keyTakeawayVi: string;
  relatedSimSlugs: string[];
}

export interface ExperimentDataset {
  id: string;
  titleVi: string;
  descVi: string;
  subject: SubjectId;
  csvPath: string;
  jsonPath: string;
  sourceVi: string;
  relatedSimSlugs: string[];
  previewHeaders: string[];
  previewRows: (string | number)[][];
}

export const VERIFIED_YOUTUBE_VIDEOS: RealYouTubeVideo[] = [
  {
    id: "yt-apollo15-nasa",
    youtubeId: "oYEgdZ3iEKA",
    titleVi: "Thí nghiệm lịch sử Apollo 15: Thả Búa & Lông Chim trên Mặt Trăng",
    originalTitle: "Apollo 15 Hammer-Feather Drop",
    channel: "NASA Solar System",
    subject: "physics",
    grades: [7, 10],
    durationLabel: "01:22",
    localThumbPath: "/media/yt-thumbs/oYEgdZ3iEKA.jpg",
    summaryVi:
      "Phi hành gia David Scott thực hiện trực tiếp thí nghiệm của Galileo trên bề mặt Mặt Trăng không có khí quyển: chiếc búa 1,32 kg và lông chim ưng 0,03 kg chạm đất cùng một khoảnh khắc.",
    observationPromptsVi: [
      "Quan sát tư thế giữ hai vật ngang bằng nhau trước khi buông tay.",
      "So sánh chuyển động rơi của lông chim trên Mặt Trăng với khi có không khí ở Trái Đất.",
    ],
    timestamps: [
      { time: "00:12", noteVi: "Giới thiệu chiếc búa địa chất & lông chim" },
      { time: "00:40", noteVi: "Khoảnh khắc buông tay và chạm đất đồng thời" },
    ],
    relatedSimSlugs: ["free-fall", "newton-first-law", "planetary-orbits"],
    relatedLessonSlugs: ["roi-tu-do", "dinh-luat-i-newton"],
  },
  {
    id: "yt-apollo15-physics",
    youtubeId: "SOx4J_4YdVA",
    titleVi: "Phân tích Vật lý Rơi Tự Do Apollo 15 (Không sức cản không khí)",
    originalTitle: "Apollo 15 feather drop",
    channel: "Hands on Physics Education",
    subject: "physics",
    grades: [10],
    durationLabel: "00:50",
    localThumbPath: "/media/yt-thumbs/SOx4J_4YdVA.jpg",
    summaryVi:
      "Đoạn tư liệu quay chậm nhấn mạnh định luật rơi tự do: khi bỏ qua lực cản khí quyển, gia tốc rơi không phụ thuộc khối lượng hay chất liệu của vật.",
    observationPromptsVi: [
      "Chú ý thời gian rơi vào khoảng ~1,2 s với độ cao thả ~1,2 m ở trọng lực Mặt Trăng (g ≈ 1,62 m/s²).",
    ],
    timestamps: [{ time: "00:18", noteVi: "Khung hình chạm bề mặt Mặt Trăng đồng thời" }],
    relatedSimSlugs: ["free-fall"],
    relatedLessonSlugs: ["roi-tu-do"],
  },
  {
    id: "yt-newton2-pasco",
    youtubeId: "FOFvcNH6IR0",
    titleVi: "Thí nghiệm Định luật II Newton trên Băng đệm Khí & Xe cảm biến",
    originalTitle: "Newton's Second Law",
    channel: "pascoscientific",
    subject: "physics",
    grades: [8, 10],
    durationLabel: "05:30",
    localThumbPath: "/media/yt-thumbs/FOFvcNH6IR0.jpg",
    summaryVi:
      "Đo trực tiếp gia tốc a của xe trượt trên thanh ray ít ma sát khi thay đổi quả nặng kéo F và giữ tổng khối lượng hệ không đổi, vẽ đồ thị F theo a thẳng tắp.",
    observationPromptsVi: [
      "Khi lực kéo tăng gấp đôi ở cùng khối lượng m, độ dốc đồ thị v(t) (tức gia tốc a) thay đổi ra sao?",
    ],
    timestamps: [
      { time: "01:05", noteVi: "Thiết lập ròng rọc & cảm biến chuyển động" },
      { time: "03:10", noteVi: "Đồ thị đường thẳng chứng minh F = m·a" },
    ],
    relatedSimSlugs: ["newton-second-law", "uniformly-accelerated-motion", "friction-force"],
    relatedLessonSlugs: ["dinh-luat-ii-newton", "chuyen-dong-bien-doi-deu"],
  },
  {
    id: "yt-newton2-cart",
    youtubeId: "EQOel8BLwyM",
    titleVi: "Khảo sát Tương quan Lực – Khối lượng – Gia tốc (F = ma)",
    originalTitle: "Newton's Second Law: Experiment",
    channel: "QuantumBoffin",
    subject: "physics",
    grades: [10],
    durationLabel: "04:15",
    localThumbPath: "/media/yt-thumbs/EQOel8BLwyM.jpg",
    summaryVi:
      "Thí nghiệm xe động lực kết hợp cổng quang điện đo vận tốc tức thời và gia tốc thực tế khi chất thêm khối lượng lên xe.",
    observationPromptsVi: [
      "Quan sát thời gian xe vượt qua cổng quang thay đổi thế nào khi tăng gấp đôi khối lượng.",
    ],
    timestamps: [{ time: "01:40", noteVi: "Thêm quả cân lên xe & đo lại gia tốc" }],
    relatedSimSlugs: ["newton-second-law", "newton-first-law", "momentum"],
    relatedLessonSlugs: ["dinh-luat-ii-newton"],
  },
  {
    id: "yt-shoot-monkey",
    youtubeId: "0jGZnMf3rPo",
    titleVi: "Thí nghiệm Ném Xiên Độc Đáo: Bắn Mục Tiêu Rơi Tự Do (ĐH Harvard)",
    originalTitle: "Shoot the Monkey",
    channel: "Harvard Natural Sciences Lecture Demonstrations",
    subject: "physics",
    grades: [10, 11],
    durationLabel: "02:35",
    localThumbPath: "/media/yt-thumbs/0jGZnMf3rPo.jpg",
    summaryVi:
      "Chứng minh chuyển động ngang đều và rơi tự do thẳng đứng độc lập nhau: quả bóng bắn thẳng về hướng mục tiêu rơi cùng gia tốc g sẽ luôn va chạm giữa không trung.",
    observationPromptsVi: [
      "Vì sao tia la-de ngắm thẳng vào mục tiêu ban đầu vẫn bắn trúng dù mục tiêu đang rơi?",
    ],
    timestamps: [
      { time: "00:35", noteVi: "Ngắm thẳng đường tia la-de" },
      { time: "01:50", noteVi: "Quay chậm pha va chạm giữa không trung" },
    ],
    relatedSimSlugs: ["projectile-motion", "free-fall"],
    relatedLessonSlugs: ["nem-xien", "roi-tu-do"],
  },
  {
    id: "yt-pendulum-wave",
    youtubeId: "RwhagdXloi4",
    titleVi: "Thí nghiệm Chuỗi Con Lắc Đa Chu Kỳ (Pendulum Wave)",
    originalTitle: "Pendulum Wave Experiment",
    channel: "Physics Ninja",
    subject: "physics",
    grades: [11],
    durationLabel: "03:45",
    localThumbPath: "/media/yt-thumbs/RwhagdXloi4.jpg",
    summaryVi:
      "Các con lắc đơn với chiều dài dây tăng dần nhẹ tạo ra hiệu ứng sóng uốn lượn tuyệt đẹp nhờ công thức T = 2π√(l/g) phụ thuộc duy nhất vào chiều dài l và gia tốc g.",
    observationPromptsVi: [
      "Quan sát con lắc dây ngắn dao động nhanh hơn con lắc dây dài tạo độ lệch pha liên tục.",
    ],
    timestamps: [{ time: "00:55", noteVi: "Khởi động đồng pha và tách thành sóng hình sin" }],
    relatedSimSlugs: ["simple-pendulum", "simple-harmonic-motion", "mechanical-waves"],
    relatedLessonSlugs: ["con-lac-don", "dao-dong-dieu-hoa"],
  },
  {
    id: "yt-double-slit-veritasium",
    youtubeId: "Iuv6hY6zsd0",
    titleVi: "Thí nghiệm Hai Khe Young Nguyên Bản Về Giao Thoa Ánh Sáng",
    originalTitle: "The Original Double Slit Experiment",
    channel: "Veritasium",
    subject: "physics",
    grades: [11, 12],
    durationLabel: "07:40",
    localThumbPath: "/media/yt-thumbs/Iuv6hY6zsd0.jpg",
    summaryVi:
      "Tái hiện thí nghiệm hộp gỗ của Thomas Young dưới ánh sáng mặt trời thật và so sánh trực tiếp với thí nghiệm sóng mặt nước hai nguồn kết hợp.",
    observationPromptsVi: [
      "Tìm vị trí các dải sáng – tối xen kẽ và dải đường gợn triệt tiêu nhau trong khay nước.",
    ],
    timestamps: [
      { time: "02:15", noteVi: "Sóng mặt nước tạo dải cực đại & cực tiểu giao thoa" },
      { time: "05:30", noteVi: "Vân giao thoa ánh sáng thu được trong buồng tối" },
    ],
    relatedSimSlugs: ["wave-interference", "light-dispersion", "light-refraction"],
    relatedLessonSlugs: ["giao-thoa-song", "tan-sac-anh-sang"],
  },
  {
    id: "yt-double-slit-demo",
    youtubeId: "PVyJFzx7zig",
    titleVi: "Thí nghiệm Chiếu Laser Qua Hai Khe Hẹp Trong Phòng Thí Nghiệm",
    originalTitle: "Interference Demo: Double Slit",
    channel: "Physics Demos",
    subject: "physics",
    grades: [11, 12],
    durationLabel: "02:10",
    localThumbPath: "/media/yt-thumbs/PVyJFzx7zig.jpg",
    summaryVi:
      "Quan sát hệ vân sáng tối đều đặn trên màn ảnh khi thay đổi bước sóng ánh sáng và khoảng cách hai khe.",
    observationPromptsVi: ["Khoảng vân i thay đổi ra sao khi dùng ánh sáng đỏ so với ánh sáng lục?"],
    timestamps: [{ time: "00:48", noteVi: "Hệ vân sáng tối rõ nét trên màn" }],
    relatedSimSlugs: ["wave-interference"],
    relatedLessonSlugs: ["giao-thoa-song"],
  },
  {
    id: "yt-faraday-coils",
    youtubeId: "Hh58afwzHfA",
    titleVi: "Thí nghiệm Cảm ứng Điện từ Faraday Với Cuộn Dây & Nam Châm",
    originalTitle: "Faraday's Law Demo: Induction Coils",
    channel: "Physics Demos",
    subject: "physics",
    grades: [9, 11, 12],
    durationLabel: "01:55",
    localThumbPath: "/media/yt-thumbs/Hh58afwzHfA.jpg",
    summaryVi:
      "Đưa nam châm lại gần và ra xa cuộn dây nối điện kế: kim điện kế lập tức lệch về hai chiều ngược nhau khi từ thông qua cuộn dây biến thiên.",
    observationPromptsVi: [
      "Khi giữ nam châm đứng yên hoàn toàn bên trong cuộn dây, kim điện kế chỉ số mấy?",
    ],
    timestamps: [
      { time: "00:25", noteVi: "Đẩy nam châm vào: kim lệch chiều dương" },
      { time: "00:50", noteVi: "Giữ đứng yên: I = 0 A; rút ra: kim lệch ngược chiều" },
    ],
    relatedSimSlugs: ["electromagnetic-induction", "magnetic-field"],
    relatedLessonSlugs: ["cam-ung-dien-tu", "tu-truong"],
  },
  {
    id: "yt-faraday-lenz-penn",
    youtubeId: "BZaTW6lnaEg",
    titleVi: "Định luật Lenz & Cảm ứng Điện từ Thực Nghiệm (ĐH Pennsylvania)",
    originalTitle: "Faraday's Law of Induction Demonstration - Penn Physics",
    channel: "Penn Online Learning",
    subject: "physics",
    grades: [11, 12],
    durationLabel: "03:20",
    localThumbPath: "/media/yt-thumbs/BZaTW6lnaEg.jpg",
    summaryVi:
      "Minh họa dòng điện cảm ứng luôn có chiều sinh ra từ trường chống lại nguyên nhân biến thiên từ thông ban đầu.",
    observationPromptsVi: ["So sánh tốc độ biến thiên từ thông khi đưa nam châm nhanh so với chậm."],
    timestamps: [{ time: "01:12", noteVi: "Đổi cực nam châm làm đảo chiều suất điện động cảm ứng" }],
    relatedSimSlugs: ["electromagnetic-induction", "magnetic-field"],
    relatedLessonSlugs: ["cam-ung-dien-tu"],
  },
  {
    id: "yt-ohms-law-circuit",
    youtubeId: "o5NBfWv_pao",
    titleVi: "Thí nghiệm Khảo sát Định luật Ohm (Vôn kế & Ampe kế thực tế)",
    originalTitle: "Ohm's Law Experiment Video",
    channel: "Juddy Productions",
    subject: "physics",
    grades: [9, 11],
    durationLabel: "04:05",
    localThumbPath: "/media/yt-thumbs/o5NBfWv_pao.jpg",
    summaryVi:
      "Lắp mạch điện thực tế gồm nguồn một chiều biến thiên, ampe kế mắc nối tiếp và vôn kế mắc song song qua điện trở mẫu để xác minh I = U / R.",
    observationPromptsVi: [
      "Cách mắc ampe kế nối tiếp vs vôn kế song song an toàn trên mạch thật.",
    ],
    timestamps: [{ time: "01:55", noteVi: "Tăng điện áp U từng bước và đọc giá trị I" }],
    relatedSimSlugs: ["ohm-law", "series-circuit", "parallel-circuit", "electric-power"],
    relatedLessonSlugs: ["dinh-luat-ohm"],
  },
  {
    id: "yt-ph-rainbow",
    youtubeId: "QBAy12rKk5I",
    titleVi: "Phản ứng Đổi màu Cầu vồng Với Chất Chỉ Thị Vạn Năng (pH 0–14)",
    originalTitle: "A Colorful Chemistry Experiment with Universal Indicator",
    channel: "Chemistry Affinity",
    subject: "chemistry",
    grades: [8, 11],
    durationLabel: "02:48",
    localThumbPath: "/media/yt-thumbs/QBAy12rKk5I.jpg",
    summaryVi:
      "Cho dung dịch chỉ thị vạn năng vào dãy cốc chứa axit, trung tính và kiềm để quan sát quang phổ 7 sắc từ đỏ rực (pH 1) qua lục (pH 7) đến tím (pH 13).",
    observationPromptsVi: [
      "Ghi lại sự biến đổi màu sắc khi nhỏ thêm kiềm vào dung dịch axit có sẵn chỉ thị.",
    ],
    timestamps: [{ time: "01:05", noteVi: "Hàng cốc chuyển dải màu từ pH 1 đến pH 14" }],
    relatedSimSlugs: ["ph-scale", "color-indicators", "ion-dissociation"],
    relatedLessonSlugs: ["thang-ph"],
  },
  {
    id: "yt-acid-base-activity",
    youtubeId: "GRNslAaXu9k",
    titleVi: "Thực hành Nhận biết Axit & Bazơ Qua Độ pH Thực Tế",
    originalTitle: "Acids & Bases Activity using Universal Indicator Solution",
    channel: "Robert Hildebrand",
    subject: "chemistry",
    grades: [8, 11],
    durationLabel: "03:50",
    localThumbPath: "/media/yt-thumbs/GRNslAaXu9k.jpg",
    summaryVi:
      "Thử nghiệm nhiều mẫu dung dịch đời sống với chỉ thị màu và đối chiếu trực tiếp với bảng pH tiêu chuẩn.",
    observationPromptsVi: ["So sánh độ pH của nước chanh, nước lọc và dung dịch xà phòng."],
    timestamps: [{ time: "01:30", noteVi: "Đối chiếu màu ống nghiệm với thang đo pH" }],
    relatedSimSlugs: ["ph-scale", "color-indicators"],
    relatedLessonSlugs: ["thang-ph"],
  },
  {
    id: "yt-flame-test-harvard",
    youtubeId: "cBGTskrLn18",
    titleVi: "Thí Nghiệm Thử Màu Ngọn Lửa Ion Kim Loại (ĐH Harvard)",
    originalTitle: "Flame Tests of Metals",
    channel: "Harvard Natural Sciences Lecture Demonstrations",
    subject: "chemistry",
    grades: [10, 12],
    durationLabel: "01:45",
    localThumbPath: "/media/yt-thumbs/cBGTskrLn18.jpg",
    summaryVi:
      "Mỗi nguyên tố kim loại phát ra màu ngọn lửa và vạch quang phổ phát xạ đặc trưng khi electron chuyển mức năng lượng (Li đỏ thẫm, Na vàng, Cu xanh lục lam, K tím nhạt).",
    observationPromptsVi: [
      "Liên hệ màu sắc ngọn lửa với phổ vạch phát xạ nguyên tử và vị trí trong Bảng tuần hoàn.",
    ],
    timestamps: [{ time: "00:35", noteVi: "So sánh màu ngọn lửa Li, Na, Cu, K đặt cạnh nhau" }],
    relatedSimSlugs: ["atomic-emission", "periodic-table", "atomic-structure", "electron-configuration"],
    relatedLessonSlugs: ["bang-tuan-hoan"],
  },
  {
    id: "yt-pythagoras-water",
    youtubeId: "3j18i164Hys",
    titleVi: "Chứng Minh Trực Quan Định Lý Pythagoras Bằng Nước Màu (a² + b² = c²)",
    originalTitle: "The Pythagorean Theorem Water Demonstration",
    channel: "Illustrative Tutor",
    subject: "mathematics",
    grades: [7, 8],
    durationLabel: "01:38",
    localThumbPath: "/media/yt-thumbs/3j18i164Hys.jpg",
    summaryVi:
      "Mô hình acrylic quay với ba hộp vuông dựng trên 3 cạnh tam giác vuông: toàn bộ lượng nước từ hai hình vuông cạnh góc vuông a và b chảy vừa khít đầy hình vuông cạnh huyền c.",
    observationPromptsVi: [
      "Quan sát thể tích/diện tích hai hình vuông nhỏ ghép lại bằng đúng diện tích hình vuông lớn c².",
    ],
    timestamps: [{ time: "00:42", noteVi: "Lượng nước từ hai hình vuông nhỏ vừa đầy hình vuông c²" }],
    relatedSimSlugs: ["pythagorean-theorem", "similar-triangles", "circle-geometry"],
    relatedLessonSlugs: ["dinh-ly-pythagoras"],
  },
  {
    id: "yt-elodea-microscope",
    youtubeId: "sNBe1u6QKK0",
    titleVi: "Quan Sát Lục Lạp Chuyển Động Trong Tế Bào Thực Vật Elodea (Kính hiển vi)",
    originalTitle: "Elodea under the microscope | Cytoplasmic streaming in plant cells",
    channel: "Fun Science",
    subject: "biology",
    grades: [6, 10],
    durationLabel: "02:04",
    localThumbPath: "/media/yt-thumbs/sNBe1u6QKK0.jpg",
    summaryVi:
      "Hình ảnh quay thật dưới kính hiển vi quang học độ phóng đại 400x: thấy rõ vách tế bào đa giác vững chắc và hàng chục lục lạp xanh di chuyển dọc dòng tế bào chất (cyclosis).",
    observationPromptsVi: [
      "Phân biệt thành tế bào xenlulozơ cứng bên ngoài với không bào trung tâm và lục lạp đang di chuyển.",
    ],
    timestamps: [{ time: "00:45", noteVi: "Các hạt lục lạp trôi theo vòng quanh rìa tế bào" }],
    relatedSimSlugs: ["plant-cell", "photosynthesis", "cell-organelles"],
    relatedLessonSlugs: ["te-bao-thuc-vat", "quang-hop"],
  },
  {
    id: "yt-mitosis-onion",
    youtubeId: "5-ur7bWqlDQ",
    titleVi: "Thực Hành Làm Tiêu Bản & Quan Sát Nguyên Phân Tế Bào Rễ Hành",
    originalTitle: "Mitosis in Onion Root tip Experiment",
    channel: "ThomasTKtungnung",
    subject: "biology",
    grades: [9, 10],
    durationLabel: "04:20",
    localThumbPath: "/media/yt-thumbs/5-ur7bWqlDQ.jpg",
    summaryVi:
      "Hướng dẫn từng bước nhuộm và ép tiêu bản rễ hành để phân biệt kỳ đầu, kỳ giữa, kỳ sau và kỳ cuối dưới kính hiển vi thật.",
    observationPromptsVi: [
      "Tìm tế bào có các nhiễm sắc thể xếp thành 1 hàng ở mặt phẳng xích đạo (kỳ giữa).",
    ],
    timestamps: [{ time: "02:50", noteVi: "Quan sát các kỳ phân bào thực tế trên kính hiển vi" }],
    relatedSimSlugs: ["dna-structure", "cell-organelles", "animal-cell", "plant-cell"],
    relatedLessonSlugs: ["cau-truc-dna"],
  },
  {
    id: "yt-solar-system-natgeo",
    youtubeId: "libKVRa01L8",
    titleVi: "Hệ Mặt Trời Toàn Cảnh: Cấu Tạo 8 Hành Tinh & Quỹ Đạo Thiên Văn",
    originalTitle: "Solar System 101 | National Geographic",
    channel: "National Geographic",
    subject: "astronomy",
    grades: [6, 10, 11],
    durationLabel: "04:10",
    localThumbPath: "/media/yt-thumbs/libKVRa01L8.jpg",
    summaryVi:
      "Phim tư liệu phân loại nhóm 4 hành tinh đất đá vòng trong (Thủy, Kim, Trái Đất, Hỏa) và 4 hành tinh khí/băng khổng lồ vòng ngoài cùng quy luật quỹ đạo quanh Mặt Trời.",
    observationPromptsVi: [
      "So sánh khoảng cách đơn vị thiên văn (AU) và nhiệt độ bề mặt giữa hành tinh trong và ngoài.",
    ],
    timestamps: [
      { time: "01:10", noteVi: "Nhóm hành tinh đất đá vòng trong" },
      { time: "02:25", noteVi: "Sao Mộc & Sao Thổ khí khổng lồ" },
    ],
    relatedSimSlugs: ["solar-system", "planetary-orbits", "gravity-law", "saturn"],
    relatedLessonSlugs: ["he-mat-troi"],
  },
];

export const REAL_VISUAL_ASSETS: RealVisualAsset[] = [
  {
    id: "img-apollo15-gif",
    titleVi: "Ảnh động NASA Apollo 15: Thả Búa & Lông Chim trên Mặt Trăng (1971)",
    captionVi: "Tư liệu ảnh động thật quay trực tiếp trên bề mặt Mặt Trăng trong sứ mệnh Apollo 15, chứng minh mọi vật rơi tự do với cùng gia tốc g khi không có sức cản không khí.",
    subject: "physics",
    kind: "animation",
    src: "/media/real/apollo15-hammer-feather.gif",
    creditVi: "NASA / Apollo 15 Archive (Public Domain)",
    license: "Public Domain",
    relatedSimSlugs: ["free-fall", "newton-first-law", "gravity-law"],
  },
  {
    id: "img-newtons-cradle",
    titleVi: "Ảnh động Con lắc Newton — Va chạm Đàn hồi & Bảo toàn Động lượng",
    captionVi: "Minh họa bảo toàn đồng thời động lượng và cơ năng qua chuỗi va chạm nối tiếp.",
    subject: "physics",
    kind: "animation",
    src: "/media/real/newtons-cradle.gif",
    creditVi: "Wikimedia Commons (CC BY-SA 3.0)",
    license: "CC BY-SA 3.0",
    relatedSimSlugs: ["momentum", "elastic-collision", "inelastic-collision", "mechanical-energy-conservation", "newton-third-law"],
  },
  {
    id: "img-principia-orbit",
    titleVi: "Bản khắc Đại bác Newton (Principia) — Quỹ đạo Vệ tinh Nhân tạo",
    captionVi: "Bản vẽ kinh điển cho thấy khi bắn vật đủ nhanh từ đỉnh núi cao, độ cong rơi của vật khớp với độ cong bề mặt Trái Đất tạo thành quỹ đạo tròn/elip.",
    subject: "physics",
    kind: "historical_plate",
    src: "/media/real/principia-orbit-1846.png",
    creditVi: "Isaac Newton / Wikimedia Commons (Public Domain)",
    license: "Public Domain",
    relatedSimSlugs: ["projectile-motion", "planetary-orbits", "gravity-law", "newton-second-law"],
  },
  {
    id: "img-chladni-plate",
    titleVi: "Hoa văn Chladni — Minh họa trực quan Sóng dừng 2D trên Bản kim loại",
    captionVi: "Cát mịn tụ lại đúng tại các đường nút sóng nơi biên độ dao động bằng 0, làm hiện hình trực tiếp tần số cộng hưởng.",
    subject: "physics",
    kind: "photo",
    src: "/media/real/chladni-plate.jpg",
    creditVi: "Wikimedia Commons (CC BY-SA 4.0)",
    license: "CC BY-SA 4.0",
    relatedSimSlugs: ["mechanical-waves", "wave-interference", "sound-waves", "simple-harmonic-motion"],
  },
  {
    id: "img-ph-paper",
    titleVi: "Cuộn Giấy Chỉ thị Vạn năng & Thang màu pH 1–14 Thực tế",
    captionVi: "Bảng đối chiếu màu thực tế dùng trong phòng thí nghiệm hóa học phổ thông để xác định tính axit, trung tính và kiềm.",
    subject: "chemistry",
    kind: "photo",
    src: "/media/real/universal-indicator-paper.jpg",
    creditVi: "Wikimedia Commons (CC0)",
    license: "CC0 Public Domain",
    relatedSimSlugs: ["ph-scale", "color-indicators", "ion-dissociation", "virtual-chemistry-lab"],
  },
  {
    id: "img-elodea-cells",
    titleVi: "Ảnh Kính Hiển Vi Tế Bào Thực Vật Elodea Canadensis & Lục Lạp",
    captionVi: "Quan sát thật dưới kính hiển vi quang học: thành tế bào hình chữ nhật đều đặn và hàng loạt lục lạp màu xanh lục thực hiện quang hợp.",
    subject: "biology",
    kind: "microscope",
    src: "/media/real/elodea-chloroplasts.jpg",
    creditVi: "Wikimedia Commons (CC BY-SA 4.0)",
    license: "CC BY-SA 4.0",
    relatedSimSlugs: ["plant-cell", "photosynthesis", "cell-organelles", "respiration"],
  },
  {
    id: "img-dna-helix",
    titleVi: "Mô hình Cấu trúc Xoắn kép DNA & Bậc thang Bazơ Nitơ",
    captionVi: "Hai mạch polynucleotide xoắn đều ngược chiều nhau, liên kết hiđrô giữa các cặp bổ sung A–T và G–C.",
    subject: "biology",
    kind: "photo",
    src: "/media/real/dna-double-helix.png",
    creditVi: "Wikimedia Commons (Public Domain)",
    license: "Public Domain",
    relatedSimSlugs: ["dna-structure", "mendelian-genetics"],
  },
  {
    id: "img-solar-eclipse",
    titleVi: "Ảnh Thực tế Nhật thực Toàn phần (8/4/2024) & Vầng Nhật hoa Mặt Trời",
    captionVi: "Khoảnh khắc Mặt Trăng che khuất hoàn toàn đĩa sáng Mặt Trời, để lộ khí quyển nhật hoa và tai lửa hồng.",
    subject: "astronomy",
    kind: "photo",
    src: "/media/real/solar-eclipse-2024.jpg",
    creditVi: "Wikimedia Commons (CC BY-SA 4.0)",
    license: "CC BY-SA 4.0",
    relatedSimSlugs: ["solar-eclipse", "lunar-eclipse", "moon-phases", "solar-system"],
  },
  {
    id: "img-lunar-eclipse",
    titleVi: "Ảnh Nguyệt thực Toàn phần (NASA) — Hiện tượng Trăng Máu",
    captionVi: "Ánh sáng đỏ bước sóng dài bị khí quyển Trái Đất khúc xạ rọi lên bề mặt Mặt Trăng khi Mặt Trăng đi vào vùng bóng tối.",
    subject: "astronomy",
    kind: "photo",
    src: "/media/real/lunar-eclipse-nasa.jpg",
    creditVi: "NASA HQ Image Archive (Public Domain)",
    license: "Public Domain",
    relatedSimSlugs: ["lunar-eclipse", "moon-phases", "light-refraction", "light-dispersion"],
  },
  {
    id: "img-saturn-hubble",
    titleVi: "Ảnh Hành tinh Sao Thổ & Hệ Vành đai từ Kính viễn vọng Hubble",
    captionVi: "Quan sát độ phân giải cao của Sao Thổ với hệ vành đai băng đá quay quanh theo định luật hấp dẫn và Kepler.",
    subject: "astronomy",
    kind: "photo",
    src: "/media/real/saturn-hubble.jpg",
    creditVi: "NASA / ESA / Hubble (Public Domain)",
    license: "Public Domain",
    relatedSimSlugs: ["solar-system", "planetary-orbits", "circular-motion"],
  },
  {
    id: "img-carina-jwst",
    titleVi: "Tinh vân Carina Qua Kính Viễn Vọng Không Gian James Webb (NASA)",
    captionVi: "Vách đá vũ trụ nơi các ngôi sao trẻ hình thành, minh họa sức mạnh quan sát thiên văn học hồng ngoại hiện đại.",
    subject: "astronomy",
    kind: "photo",
    src: "/media/real/carina-nebula-jwst.jpg",
    creditVi: "NASA / ESA / CSA / STScI (Public Domain)",
    license: "Public Domain",
    relatedSimSlugs: ["solar-system", "gravity-law", "planetary-orbits"],
  },
];

export const OFFLINE_LAB_VIDEOS: OfflineLabVideoClip[] = [
  {
    id: "clip-apollo15-mp4",
    titleVi: "Video Tư liệu Gốc NASA: Apollo 15 Thả Búa & Lông Chim (.MP4)",
    descVi: "Phiên bản MP4 dung lượng nhẹ (288 KB) đóng gói sẵn để học sinh xem và tải về ngoại tuyến không phụ thuộc mạng.",
    subject: "physics",
    videoSrc: "/media/videos/apollo15-archival.mp4",
    downloadFilename: "aetheria-apollo15-nasa-archival.mp4",
    durationSec: 4,
    sizeLabel: "288 KB",
    keyTakeawayVi: "Hai vật khối lượng chênh lệch hơn 40 lần vẫn chạm đất cùng khoảnh khắc trong chân không.",
    relatedSimSlugs: ["free-fall", "newton-first-law"],
  },
  {
    id: "clip-freefall-mp4",
    titleVi: "Video Phân tích Đối chiếu Rơi Tự Do: Trái Đất vs Mặt Trăng (.MP4)",
    descVi: "Mô phỏng hai buồng chân không đặt cạnh nhau kèm đồng hồ bấm giờ và số liệu vị trí h(t), vận tốc v(t) theo từng giây.",
    subject: "physics",
    videoSrc: "/media/videos/freefall-vacuum-comparison.mp4",
    downloadFilename: "aetheria-freefall-earth-vs-moon.mp4",
    durationSec: 3,
    sizeLabel: "43 KB",
    keyTakeawayVi: "Cùng độ cao thả, rơi trên Trái Đất (g = 9,81 m/s²) nhanh gấp ~2,46 lần về thời gian so với Mặt Trăng.",
    relatedSimSlugs: ["free-fall", "uniformly-accelerated-motion"],
  },
  {
    id: "clip-newton2-mp4",
    titleVi: "Video Thực Nghiệm Xe Trượt Định Luật II Newton (.MP4)",
    descVi: "So sánh hai xe m₁ = 5 kg và m₂ = 10 kg cùng chịu hợp lực 20 N: xe nhẹ hơn tăng tốc gấp đôi.",
    subject: "physics",
    videoSrc: "/media/videos/newton-second-law-carts.mp4",
    downloadFilename: "aetheria-newton-second-law-carts.mp4",
    durationSec: 3,
    sizeLabel: "37 KB",
    keyTakeawayVi: "Gia tốc tỉ lệ nghịch với khối lượng (a = F/m): khối lượng gấp 2 ⇒ gia tốc giảm một nửa.",
    relatedSimSlugs: ["newton-second-law", "newton-first-law"],
  },
  {
    id: "clip-pendulum-mp4",
    titleVi: "Video Chuyển Hóa Động Năng – Thế Năng Con Lắc Đơn (.MP4)",
    descVi: "Biểu diễn đồng bộ vị trí con lắc dao động cùng cột năng lượng KE và PE giữ tổng cơ năng không đổi.",
    subject: "physics",
    videoSrc: "/media/videos/pendulum-harmonic-energy.mp4",
    downloadFilename: "aetheria-pendulum-energy.mp4",
    durationSec: 3,
    sizeLabel: "48 KB",
    keyTakeawayVi: "Tại vị trí cân bằng động năng cực đại, thế năng bằng 0; tại biên thế năng cực đại, vận tốc bằng 0.",
    relatedSimSlugs: ["simple-pendulum", "simple-harmonic-motion", "mechanical-energy-conservation"],
  },
  {
    id: "clip-ph-mp4",
    titleVi: "Video Chuẩn Độ Quang Phổ Chỉ Thị Vạn Năng pH 0 → 14 (.MP4)",
    descVi: "Quan sát liên tục dung dịch đổi từ đỏ axit → cam → lục trung tính → lam → tím bazơ kèm vạch đo pH.",
    subject: "chemistry",
    videoSrc: "/media/videos/ph-indicator-rainbow.mp4",
    downloadFilename: "aetheria-ph-indicator-rainbow.mp4",
    durationSec: 3,
    sizeLabel: "43 KB",
    keyTakeawayVi: "Mỗi khoảng pH đặc trưng cho độ ưu thế của ion H⁺ hay OH⁻ và tạo phổ màu rõ rệt trên chất chỉ thị.",
    relatedSimSlugs: ["ph-scale", "color-indicators", "ion-dissociation", "virtual-chemistry-lab"],
  },
  {
    id: "clip-wave-mp4",
    titleVi: "Video Giao Thoa Sóng Hai Nguồn Kết Hợp 2D (.MP4)",
    descVi: "Mô hình hóa trực tiếp các đường cực đại tăng cường và cực tiểu triệt tiêu trong bể gợn sóng.",
    subject: "physics",
    videoSrc: "/media/videos/wave-interference-ripples.mp4",
    downloadFilename: "aetheria-wave-interference-2d.mp4",
    durationSec: 3,
    sizeLabel: "60 KB",
    keyTakeawayVi: "Giao thoa là đặc trưng của chuyển động sóng khi hai sóng kết hợp chồng chất lên nhau.",
    relatedSimSlugs: ["wave-interference", "mechanical-waves", "sound-waves"],
  },
  {
    id: "clip-kepler-mp4",
    titleVi: "Video Quỹ Đạo Elip Kepler & Bán Kính Véc-tơ Mặt Trời (.MP4)",
    descVi: "Hành tinh chuyển động theo quỹ đạo elip nhận Mặt Trời làm một tiêu điểm.",
    subject: "astronomy",
    videoSrc: "/media/videos/kepler-elliptical-orbit.mp4",
    downloadFilename: "aetheria-kepler-orbit.mp4",
    durationSec: 3,
    sizeLabel: "49 KB",
    keyTakeawayVi: "Khi hành tinh ở gần Mặt Trời hơn (cận nhật), tốc độ quỹ đạo nhanh hơn so với ở viễn nhật.",
    relatedSimSlugs: ["planetary-orbits", "solar-system", "gravity-law", "circular-motion"],
  },
];

export const EXPERIMENT_DATASETS: ExperimentDataset[] = [
  {
    id: "ds-apollo15-freefall",
    titleVi: "Số liệu Rơi Tự Do Trái Đất vs Mặt Trăng (Apollo 15)",
    descVi: "Bảng 13 mốc thời gian (0.0s – 2.4s) đối chiếu quãng đường h(m) và vận tốc v(m/s) trong buồng chân không.",
    subject: "physics",
    csvPath: "/datasets/apollo15-vacuum-freefall.csv",
    jsonPath: "/datasets/apollo15-vacuum-freefall.json",
    sourceVi: "Dữ liệu chuẩn động học SI (g = 9.81 & g_Mặt_Trăng = 1.62 m/s²)",
    relatedSimSlugs: ["free-fall", "newton-first-law", "gravity-law"],
    previewHeaders: ["t (s)", "h Trái Đất (m)", "v Trái Đất (m/s)", "h Mặt Trăng (m)", "v Mặt Trăng (m/s)"],
    previewRows: [
      [0.0, 0.0, 0.0, 0.0, 0.0],
      [0.6, 1.766, 5.886, 0.292, 0.972],
      [1.2, 7.063, 11.772, 1.166, 1.944],
      [2.0, 19.62, 19.62, 3.24, 3.24],
    ],
  },
  {
    id: "ds-newton2-trials",
    titleVi: "Bộ Số Liệu 8 Phép Thử Định Luật II Newton (F = ma)",
    descVi: "Thử nghiệm thay đổi khối lượng, lực kéo và hệ số ma sát trượt để xác định hợp lực và gia tốc.",
    subject: "physics",
    csvPath: "/datasets/newton-second-law-trials.csv",
    jsonPath: "/datasets/newton-second-law-trials.json",
    sourceVi: "Phòng Thí nghiệm Cơ học Aetheria (Đơn vị chuẩn SI)",
    relatedSimSlugs: ["newton-second-law", "friction-force", "uniformly-accelerated-motion"],
    previewHeaders: ["m (kg)", "F kéo (N)", "μ", "F hợp lực (N)", "a (m/s²)"],
    previewRows: [
      [2, 10, 0, 10, 5.0],
      [5, 20, 0, 20, 4.0],
      [10, 20, 0, 20, 2.0],
      [5, 20, 0.1, 15.095, 3.019],
    ],
  },
  {
    id: "ds-pendulum-gravity",
    titleVi: "Chu Kỳ Con Lắc Đơn Trên Trái Đất, Mặt Trăng & Sao Hỏa",
    descVi: "So sánh chu kỳ dao động nhỏ T = 2π√(l/g) với góc lệch lớn 30° theo chiều dài dây 0.25m – 2.0m.",
    subject: "physics",
    csvPath: "/datasets/pendulum-gravity-comparison.csv",
    jsonPath: "/datasets/pendulum-gravity-comparison.json",
    sourceVi: "Tính toán giải tích & hiệu chỉnh biên độ lớn",
    relatedSimSlugs: ["simple-pendulum", "simple-harmonic-motion"],
    previewHeaders: ["l (m)", "T Trái Đất (s)", "T (góc 30°) (s)", "T Mặt Trăng (s)", "T Sao Hỏa (s)"],
    previewRows: [
      [0.25, 1.003, 1.0202, 2.4682, 1.6311],
      [0.5, 1.4185, 1.4428, 3.4906, 2.3067],
      [1.0, 2.0061, 2.0405, 4.9364, 3.2621],
      [2.0, 2.837, 2.8856, 6.9812, 4.6134],
    ],
  },
  {
    id: "ds-ph-spectrum",
    titleVi: "Bảng Số Liệu Đổi Màu Chỉ Thị Theo Thang pH (1.0 – 13.0)",
    descVi: "Đối chiếu màu của Quỳ tím, Phenolphthalein và Bromothymol xanh với 8 mẫu dung dịch quen thuộc.",
    subject: "chemistry",
    csvPath: "/datasets/ph-indicator-spectrum.csv",
    jsonPath: "/datasets/ph-indicator-spectrum.json",
    sourceVi: "Hóa học Phân tích Phổ thông (25°C)",
    relatedSimSlugs: ["ph-scale", "color-indicators", "virtual-chemistry-lab"],
    previewHeaders: ["pH", "Mẫu thực tế", "Quỳ tím", "Phenolphthalein", "Bromothymol xanh"],
    previewRows: [
      [2.5, "Nước chanh tự nhiên", "Đỏ hồng", "Không màu", "Vàng"],
      [7.0, "Nước tinh khiết", "Tím chuẩn", "Không màu", "Xanh lục"],
      [8.2, "Nước biển / Baking soda", "Xanh lam", "Hồng nhạt", "Xanh dương"],
      [13.0, "Bazơ mạnh (NaOH 0.1M)", "Xanh tím", "Đỏ tím đậm", "Xanh dương"],
    ],
  },
  {
    id: "ds-kepler-nasa",
    titleVi: "Dữ Liệu Thiên Văn NASA 8 Hành Tinh Hệ Mặt Trời (Kepler III)",
    descVi: "Kiểm chứng tỉ số T²/a³ ≈ 1.000 từ Sao Thủy đến Sao Hải Vương kèm độ lệch tâm quỹ đạo.",
    subject: "astronomy",
    csvPath: "/datasets/kepler-solar-system-nasa.csv",
    jsonPath: "/datasets/kepler-solar-system-nasa.json",
    sourceVi: "NASA Planetary Fact Sheet / IAU",
    relatedSimSlugs: ["planetary-orbits", "solar-system", "gravity-law"],
    previewHeaders: ["Hành tinh", "a (AU)", "Chu kỳ (năm)", "Lệch tâm e", "T²/a³"],
    previewRows: [
      ["Sao Thủy (Mercury)", 0.387, 0.241, 0.2056, 0.999],
      ["Trái Đất (Earth)", 1.0, 1.0, 0.0167, 1.0],
      ["Sao Hỏa (Mars)", 1.524, 1.881, 0.0934, 0.999],
      ["Sao Thổ (Saturn)", 9.583, 29.457, 0.0565, 0.985],
    ],
  },
  {
    id: "ds-ohms-law",
    titleVi: "Bảng Đo Cường Độ Dòng Điện & Công Suất (Định Luật Ohm)",
    descVi: "Đo cặp I và công suất P khi tăng điện áp U từ 1.5V tới 12V qua hai điện trở R₁ = 10 Ω và R₂ = 25 Ω.",
    subject: "physics",
    csvPath: "/datasets/ohms-law-circuit-trials.csv",
    jsonPath: "/datasets/ohms-law-circuit-trials.json",
    sourceVi: "Phòng Thí nghiệm Điện học Aetheria",
    relatedSimSlugs: ["ohm-law", "series-circuit", "parallel-circuit", "electric-power"],
    previewHeaders: ["U (V)", "R₁ = 10Ω → I₁ (A)", "P₁ (W)", "R₂ = 25Ω → I₂ (A)", "P₂ (W)"],
    previewRows: [
      [1.5, 0.15, 0.225, 0.06, 0.09],
      [6.0, 0.6, 3.6, 0.24, 1.44],
      [12.0, 1.2, 14.4, 0.48, 5.76],
    ],
  },
  {
    id: "ds-projectile",
    titleVi: "Dữ Liệu Tầm Xa & Độ Cao Ném Xiên (v₀ = 20 m/s)",
    descVi: "So sánh góc bắn 15° đến 75° thấy cặp góc phụ nhau (30° và 60°) cho cùng tầm xa và 45° đạt cực đại.",
    subject: "mathematics",
    csvPath: "/datasets/projectile-launch-angles.csv",
    jsonPath: "/datasets/projectile-launch-angles.json",
    sourceVi: "Cơ học & Hàm bậc hai Parabol",
    relatedSimSlugs: ["projectile-motion", "quadratic-function"],
    previewHeaders: ["v₀ (m/s)", "Góc (°)", "t bay (s)", "h_max (m)", "Tầm xa R (m)"],
    previewRows: [
      [20, 30, 2.039, 5.097, 35.312],
      [20, 45, 2.883, 10.194, 40.775],
      [20, 60, 3.531, 15.291, 35.312],
    ],
  },
  {
    id: "ds-archimedes",
    titleVi: "Khối Lượng Riêng & Lực Đẩy Archimedes Các Vật Liệu Quen Thuộc",
    descVi: "Dự đoán điều kiện chìm – nổi qua trọng lượng P và lực đẩy F_A cho gỗ, đá, nhôm, sắt và nước muối.",
    subject: "chemistry",
    csvPath: "/datasets/archimedes-buoyancy-materials.csv",
    jsonPath: "/datasets/archimedes-buoyancy-materials.json",
    sourceVi: "Bảng vật lý chất lỏng & khối lượng riêng chuẩn",
    relatedSimSlugs: ["archimedes-buoyancy", "pressure", "fluid-density"],
    previewHeaders: ["Vật liệu", "ρ vật (kg/m³)", "ρ lỏng (kg/m³)", "F_A (N)", "Trạng thái"],
    previewRows: [
      ["Gỗ thông khô", 550, 1000, 5.39, "Nổi một phần (55% chìm)"],
      ["Nước đá", 917, 1000, 8.99, "Nổi trên mặt nước (~92% chìm)"],
      ["Nhôm nguyên chất", 2700, 1000, 9.81, "Chìm xuống đáy (P > F_A)"],
    ],
  },
];

export interface ContextualMediaBundle {
  videos: RealYouTubeVideo[];
  assets: RealVisualAsset[];
  clips: OfflineLabVideoClip[];
  datasets: ExperimentDataset[];
}

export function getMediaBundleForContext(opts: {
  simSlug?: string;
  subject?: SubjectId;
  lessonSlug?: string;
}): ContextualMediaBundle {
  const { simSlug, subject, lessonSlug } = opts;

  const pick = <T extends { subject: SubjectId; relatedSimSlugs: string[]; relatedLessonSlugs?: string[] }>(
    list: T[],
    minCount: number
  ): T[] => {
    const exact = list.filter(
      (item) =>
        (simSlug && item.relatedSimSlugs.includes(simSlug)) ||
        (lessonSlug && item.relatedLessonSlugs?.includes(lessonSlug))
    );
    if (exact.length >= minCount) return exact;
    const sameSub = list.filter((item) => !exact.includes(item) && (!subject || subject === "natural-science" || item.subject === subject));
    const combined = [...exact, ...sameSub];
    if (combined.length >= minCount) return combined.slice(0, Math.max(minCount, exact.length));
    const rest = list.filter((item) => !combined.includes(item));
    return [...combined, ...rest].slice(0, minCount);
  };

  return {
    videos: pick(VERIFIED_YOUTUBE_VIDEOS, 3),
    assets: pick(REAL_VISUAL_ASSETS, 3),
    clips: pick(OFFLINE_LAB_VIDEOS, 2),
    datasets: pick(EXPERIMENT_DATASETS, 2),
  };
}

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { GradeLevel, SubjectId, UserProfile } from "@aetheria/shared-types";
import { computeLevelFromXp } from "@aetheria/educational-content";

export interface StoredUser extends UserProfile {
  passwordHash: string;
  passwordSalt: string;
  resetToken?: string;
}

export interface StoredExperiment {
  id: string;
  userId: string;
  name: string;
  simulationId: string;
  subject: SubjectId;
  lessonSlug?: string;
  hypothesis: string;
  studentExplanation: string;
  conclusion: string;
  initialParameters: Record<string, number | string | boolean>;
  finalParameters: Record<string, number | string | boolean>;
  results: Record<string, number | string | boolean>;
  relatedFormulas: string[];
  createdAt: string;
}

export interface StoredNote {
  id: string;
  userId: string;
  title: string;
  folder: string;
  subject: SubjectId;
  content: string;
  formulas: string[];
  tags: string[];
  experimentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StoredQuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  xpEarned: number;
  detectedMisconceptions: string[];
  createdAt: string;
}

export interface StoredClassroom {
  id: string;
  teacherId: string;
  teacherName: string;
  name: string;
  grade: GradeLevel;
  subject: SubjectId;
  description: string;
  inviteCode: string;
  memberIds: string[];
  createdAt: string;
}

export interface StoredAssignment {
  id: string;
  classroomId: string;
  title: string;
  type: "lesson" | "simulation" | "quiz";
  targetSlug: string;
  dueDate: string;
  instructions: string;
  submissions: Array<{ studentId: string; studentName: string; score?: number; submittedAt: string }>;
  createdAt: string;
}

export interface StoredPoll {
  id: string;
  classroomId: string;
  questionVi: string;
  options: string[];
  votes: Record<string, number>; // userId -> optionIndex
  revealed: boolean;
  simulationSlug?: string;
  syncedParams?: Record<string, number | string | boolean>;
  createdAt: string;
}

export interface StoredContentEntry {
  slug: string;
  titleVi: string;
  subject: SubjectId;
  grade: GradeLevel;
  status: "verified" | "implemented" | "draft" | "planned";
  summaryVi: string;
  updatedBy: string;
  updatedAt: string;
}

export interface AuditLogEntry {
  id: string;
  actorId: string;
  actorName: string;
  action: string;
  targetRef: string;
  details: string;
  createdAt: string;
}

export interface AetheriaDatabase {
  users: StoredUser[];
  xpKeys: Record<string, boolean>; // `${userId}:${activityKey}` anti-farming guard
  experiments: StoredExperiment[];
  notes: StoredNote[];
  quizAttempts: StoredQuizAttempt[];
  classrooms: StoredClassroom[];
  assignments: StoredAssignment[];
  polls: StoredPoll[];
  customContent: StoredContentEntry[];
  auditLogs: AuditLogEntry[];
}

export function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const s = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, s, 64).toString("hex");
  return { hash, salt: s };
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  const computed = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(computed, "hex"), Buffer.from(hash, "hex"));
}

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", ".aetheria-data")
  : path.resolve(process.cwd(), ".aetheria-data");
const DB_FILE = path.join(DATA_DIR, "db.json");

function createSeedDatabase(): AetheriaDatabase {
  const studentPw = hashPassword("aetheria123", "seed-student-salt");
  const teacherPw = hashPassword("aetheria123", "seed-teacher-salt");
  const adminPw = hashPassword("aetheria123", "seed-admin-salt");
  const now = new Date().toISOString();

  const studentId = "usr-student-nguyen";
  const teacherId = "usr-teacher-minh";
  const adminId = "usr-admin-aetheria";

  return {
    users: [
      {
        id: studentId,
        email: "nguyen@aetheria.edu.vn",
        displayName: "Nguyên",
        role: "student",
        grade: 10,
        favoriteSubjects: ["physics", "chemistry", "mathematics"],
        learningGoalVi: "Hiểu sâu các định luật Vật lý và làm chủ công thức Toán – Hóa lớp 10.",
        xp: 285,
        level: 3,
        streakDays: 5,
        completedLessons: ["dinh-luat-i-newton", "dinh-luat-ii-newton"],
        completedSimulations: ["newton-first-law", "newton-second-law", "ph-scale"],
        unlockedAchievements: ["ach-little-physicist", "ach-force-master", "ach-young-chemist"],
        unlockedRoomItems: ["shelf-oak", "desk-lamp", "desk-globe", "obs-telescope", "wall-periodic", "mascot-scholar"],
        equippedRoomItems: {
          bookshelf: "shelf-oak",
          desk: "desk-globe",
          observatory: "obs-telescope",
          wall: "wall-periodic",
          mascot: "mascot-scholar",
        },
        preferences: {
          reducedMotion: false,
          lowPerformanceMode: false,
          highContrast: false,
          fontScale: 1,
          soundEffects: true,
        },
        createdAt: now,
        passwordHash: studentPw.hash,
        passwordSalt: studentPw.salt,
      },
      {
        id: teacherId,
        email: "giaovien@aetheria.edu.vn",
        displayName: "Cô Minh Anh",
        role: "teacher",
        grade: 10,
        favoriteSubjects: ["physics", "mathematics"],
        learningGoalVi: "Trình chiếu thí nghiệm trực quan và theo dõi tiến độ lớp học.",
        xp: 900,
        level: 5,
        streakDays: 12,
        completedLessons: ["dinh-luat-i-newton", "dinh-luat-ii-newton", "dinh-luat-iii-newton"],
        completedSimulations: ["newton-first-law", "newton-second-law", "free-fall"],
        unlockedAchievements: ["ach-little-physicist", "ach-newton-conqueror"],
        unlockedRoomItems: ["shelf-oak", "shelf-gold", "desk-globe", "obs-telescope", "wall-star-map", "mascot-astronomer"],
        equippedRoomItems: {
          bookshelf: "shelf-gold",
          desk: "desk-globe",
          observatory: "obs-telescope",
          wall: "wall-star-map",
          mascot: "mascot-astronomer",
        },
        preferences: {
          reducedMotion: false,
          lowPerformanceMode: false,
          highContrast: false,
          fontScale: 1,
          soundEffects: true,
        },
        createdAt: now,
        passwordHash: teacherPw.hash,
        passwordSalt: teacherPw.salt,
      },
      {
        id: adminId,
        email: "admin@aetheria.edu.vn",
        displayName: "Quản trị Học viện",
        role: "admin",
        grade: 12,
        favoriteSubjects: ["physics", "chemistry", "mathematics", "biology", "astronomy"],
        learningGoalVi: "Kiểm duyệt học thuật và quản trị hệ thống Aetheria Academy.",
        xp: 2200,
        level: 8,
        streakDays: 20,
        completedLessons: [],
        completedSimulations: [],
        unlockedAchievements: ["ach-polymath"],
        unlockedRoomItems: ["shelf-gold", "desk-orrery", "obs-telescope", "wall-star-map", "mascot-astronomer"],
        equippedRoomItems: {
          bookshelf: "shelf-gold",
          desk: "desk-orrery",
          observatory: "obs-telescope",
          wall: "wall-star-map",
          mascot: "mascot-astronomer",
        },
        preferences: {
          reducedMotion: false,
          lowPerformanceMode: false,
          highContrast: false,
          fontScale: 1,
          soundEffects: false,
        },
        createdAt: now,
        passwordHash: adminPw.hash,
        passwordSalt: adminPw.salt,
      },
    ],
    xpKeys: {},
    experiments: [
      {
        id: "exp-seed-1",
        userId: studentId,
        name: "So sánh xe 5 kg và 10 kg dưới cùng hợp lực 20 N",
        simulationId: "newton-second-law",
        subject: "physics",
        lessonSlug: "dinh-luat-ii-newton",
        hypothesis: "Xe nặng gấp đôi sẽ có gia tốc giảm đi một nửa.",
        studentExplanation: "Cùng F = 20 N, xe A (5 kg) đạt a = 4 m/s² còn xe B (10 kg) đạt a = 2 m/s².",
        conclusion: "Gia tốc tỉ lệ nghịch với khối lượng khi giữ nguyên hợp lực.",
        initialParameters: { massA: 5, appliedForceA: 20, massB: 10, appliedForceB: 20, frictionCoeff: 0 },
        finalParameters: { massA: 5, appliedForceA: 20, massB: 10, appliedForceB: 20, frictionCoeff: 0 },
        results: { acceleration: 4, accelerationB: 2, netForce: 20 },
        relatedFormulas: ["newton-second-law"],
        createdAt: now,
      },
    ],
    notes: [
      {
        id: "note-seed-1",
        userId: studentId,
        title: "Ghi chép Định luật II Newton & Thí nghiệm Xe gỗ",
        folder: "Vật lý 10",
        subject: "physics",
        content: "Khi giữ nguyên khối lượng m = 5 kg và tăng hợp lực từ 20 N lên 40 N, gia tốc tăng gấp đôi từ 4 m/s² lên 8 m/s². Lưu ý: khối lượng đo bằng kg, hợp lực đo bằng Newton (N).",
        formulas: ["F_{\\text{net}} = m \\cdot a", "a = \\frac{F_{\\text{net}}}{m}"],
        tags: ["newton", "dong-luc-hoc", "thuc-nghiem"],
        experimentId: "exp-seed-1",
        createdAt: now,
        updatedAt: now,
      },
    ],
    quizAttempts: [
      {
        id: "qa-seed-1",
        userId: studentId,
        quizId: "quiz-newton-laws",
        scorePercent: 88,
        correctCount: 7,
        totalQuestions: 8,
        xpEarned: 145,
        detectedMisconceptions: ["action-reaction-cancel"],
        createdAt: now,
      },
    ],
    classrooms: [
      {
        id: "cls-10a1-physics",
        teacherId,
        teacherName: "Cô Minh Anh",
        name: "Lớp 10A1 — Vật lý Thực nghiệm",
        grade: 10,
        subject: "physics",
        description: "Phòng học tương tác cơ học Newton, rơi tự do và ném xiên học kỳ I.",
        inviteCode: "AETH-10A1",
        memberIds: [studentId],
        createdAt: now,
      },
    ],
    assignments: [
      {
        id: "asg-seed-1",
        classroomId: "cls-10a1-physics",
        title: "Thí nghiệm Định luật II Newton & Báo cáo so sánh 2 xe",
        type: "simulation",
        targetSlug: "newton-second-law",
        dueDate: "2027-01-15",
        instructions: "Thử nghiệm ít nhất 2 cặp (F, m), lưu kết quả và giải thích mối liên hệ tỉ lệ nghịch giữa m và a.",
        submissions: [
          { studentId, studentName: "Nguyên", score: 95, submittedAt: now },
        ],
        createdAt: now,
      },
    ],
    polls: [
      {
        id: "poll-seed-1",
        classroomId: "cls-10a1-physics",
        questionVi: "Dự đoán nhanh: Thả bi sắt và lông vũ trong ống chân không — vật nào chạm đáy trước?",
        options: ["Bi sắt chạm trước", "Hai vật chạm cùng lúc", "Lông vũ không rơi"],
        votes: { [studentId]: 1 },
        revealed: false,
        simulationSlug: "free-fall",
        syncedParams: { gravity: 9.8, airResistance: false, height: 25 },
        createdAt: now,
      },
    ],
    customContent: [],
    auditLogs: [
      {
        id: "aud-1",
        actorId: adminId,
        actorName: "Quản trị Học viện",
        action: "INIT_PLATFORM",
        targetRef: "system",
        details: "Khởi tạo kho dữ liệu Aetheria Academy với 135 trải nghiệm tương tác.",
        createdAt: now,
      },
    ],
  };
}

let cachedDb: AetheriaDatabase | null = null;

export function readDb(): AetheriaDatabase {
  if (cachedDb) return cachedDb;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const seed = createSeedDatabase();
      fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf8");
      cachedDb = seed;
      return seed;
    }
    const raw = fs.readFileSync(DB_FILE, "utf8");
    cachedDb = JSON.parse(raw) as AetheriaDatabase;
    return cachedDb;
  } catch {
    cachedDb = createSeedDatabase();
    return cachedDb;
  }
}

export function writeDb(db: AetheriaDatabase): void {
  cachedDb = db;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmp = `${DB_FILE}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf8");
    fs.renameSync(tmp, DB_FILE);
  } catch {
    // Fallback in read-only environments keeps in-memory state intact
  }
}

export function sanitizeUser(user: StoredUser): UserProfile {
  const { passwordHash: _ph, passwordSalt: _ps, resetToken: _rt, ...safe } = user;
  void _ph;
  void _ps;
  void _rt;
  return safe;
}

export function awardXpOnce(
  db: AetheriaDatabase,
  userId: string,
  activityKey: string,
  amount: number
): { awarded: boolean; newXp: number; newLevel: number } {
  const user = db.users.find((u) => u.id === userId);
  if (!user) return { awarded: false, newXp: 0, newLevel: 1 };
  const dedupKey = `${userId}:${activityKey}`;
  if (db.xpKeys[dedupKey]) {
    return { awarded: false, newXp: user.xp, newLevel: user.level };
  }
  db.xpKeys[dedupKey] = true;
  user.xp += Math.max(0, amount);
  user.level = computeLevelFromXp(user.xp).current.level;
  writeDb(db);
  return { awarded: true, newXp: user.xp, newLevel: user.level };
}

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email("Địa chỉ email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
  displayName: z.string().min(2, "Tên hiển thị tối thiểu 2 ký tự").max(60),
  role: z.enum(["student", "teacher", "admin"]).default("student"),
  grade: z.number().int().min(6).max(12).default(10),
});

export const loginSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
});

export const onboardingSchema = z.object({
  displayName: z.string().min(2).max(60),
  grade: z.number().int().min(6).max(12),
  favoriteSubjects: z
    .array(z.enum(["physics", "chemistry", "mathematics", "biology", "astronomy", "natural-science"]))
    .min(1, "Hãy chọn ít nhất 1 môn học yêu thích"),
  learningGoalVi: z.string().min(3).max(200),
  preferences: z.object({
    reducedMotion: z.boolean(),
    lowPerformanceMode: z.boolean(),
    highContrast: z.boolean(),
    fontScale: z.number().min(0.9).max(1.35),
    soundEffects: z.boolean(),
  }),
});

export const experimentSaveSchema = z.object({
  name: z.string().min(2, "Đặt tên thí nghiệm tối thiểu 2 ký tự").max(120),
  simulationId: z.string().min(1),
  subject: z.enum(["physics", "chemistry", "mathematics", "biology", "astronomy", "natural-science"]),
  lessonSlug: z.string().optional(),
  hypothesis: z.string().max(500).optional(),
  studentExplanation: z.string().max(1000).optional(),
  conclusion: z.string().max(500).optional(),
  initialParameters: z.record(z.union([z.number(), z.string(), z.boolean()])),
  finalParameters: z.record(z.union([z.number(), z.string(), z.boolean()])),
  results: z.record(z.union([z.number(), z.string(), z.boolean()])),
  relatedFormulas: z.array(z.string()).optional(),
});

export const noteCreateSchema = z.object({
  title: z.string().min(1, "Tiêu đề ghi chú không được trống").max(140),
  folder: z.string().min(1).max(60).default("Ghi chú chung"),
  subject: z.enum(["physics", "chemistry", "mathematics", "biology", "astronomy", "natural-science"]).default("physics"),
  content: z.string().min(1, "Nội dung ghi chú không được trống").max(10000),
  formulas: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  experimentId: z.string().optional(),
});

export const classroomCreateSchema = z.object({
  name: z.string().min(2, "Tên lớp tối thiểu 2 ký tự").max(80),
  grade: z.number().int().min(6).max(12),
  subject: z.enum(["physics", "chemistry", "mathematics", "biology", "astronomy", "natural-science"]),
  description: z.string().max(300).optional(),
});

export const assignmentCreateSchema = z.object({
  classroomId: z.string().min(1),
  title: z.string().min(2).max(120),
  type: z.enum(["lesson", "simulation", "quiz"]),
  targetSlug: z.string().min(1),
  dueDate: z.string().min(4),
  instructions: z.string().max(500).optional(),
});

export const tutorRequestSchema = z.object({
  message: z.string().min(1, "Hãy nhập câu hỏi của em").max(1000),
  context: z
    .object({
      grade: z.number().int().min(6).max(12).default(10),
      subject: z
        .enum(["physics", "chemistry", "mathematics", "biology", "astronomy", "natural-science"])
        .default("physics"),
      lesson: z.string().optional(),
      simulationSlug: z.string().optional(),
      parameters: z.record(z.union([z.number(), z.string(), z.boolean()])).optional(),
      results: z.record(z.union([z.number(), z.string(), z.boolean()])).optional(),
      learningMode: z
        .enum(["guided", "sandbox", "prediction", "challenge", "comparison", "story", "exam", "teacher"])
        .optional(),
    })
    .optional(),
});

export const contentAdminSchema = z.object({
  slug: z.string().min(2).max(80),
  titleVi: z.string().min(3).max(150),
  subject: z.enum(["physics", "chemistry", "mathematics", "biology", "astronomy", "natural-science"]),
  grade: z.number().int().min(6).max(12),
  status: z.enum(["verified", "implemented", "draft", "planned"]),
  summaryVi: z.string().min(5).max(500),
});

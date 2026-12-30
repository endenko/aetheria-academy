import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { UserProfile } from "@aetheria/shared-types";
import { readDb, sanitizeUser } from "./db";

export const SESSION_COOKIE = "aetheria_session";
const SECRET = process.env.AETHERIA_SESSION_SECRET || "aetheria-academy-local-dev-secret-2026";

export function signSessionToken(userId: string): string {
  const payload = Buffer.from(JSON.stringify({ uid: userId, iat: Date.now() })).toString("base64url");
  const sig = crypto.createHmac("sha256", SECRET).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): string | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", SECRET).update(payload).digest("base64url");
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { uid?: string };
    return parsed.uid ?? null;
  } catch {
    return null;
  }
}

export const GUEST_PROFILE: UserProfile = {
  id: "guest",
  email: "guest@aetheria.local",
  displayName: "Khách Khám phá",
  role: "guest",
  grade: 10,
  favoriteSubjects: ["physics", "chemistry", "mathematics"],
  learningGoalVi: "Trải nghiệm tự do phòng thí nghiệm và công thức tương tác.",
  xp: 0,
  level: 1,
  streakDays: 1,
  completedLessons: [],
  completedSimulations: [],
  unlockedAchievements: [],
  unlockedRoomItems: ["shelf-oak", "desk-lamp", "obs-telescope", "wall-periodic", "mascot-scholar"],
  equippedRoomItems: {
    bookshelf: "shelf-oak",
    desk: "desk-lamp",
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
  createdAt: "2026-12-30T00:00:00.000Z",
};

export async function getCurrentUser(): Promise<UserProfile> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const uid = verifySessionToken(token);
  if (!uid) {
    return GUEST_PROFILE;
  }
  const db = readDb();
  const user = db.users.find((u) => u.id === uid);
  return user ? sanitizeUser(user) : GUEST_PROFILE;
}

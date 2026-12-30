export interface PlanetData {
  id: string;
  nameVi: string;
  nameEn: string;
  distanceAU: number;
  radiusEarth: number;
  orbitalPeriodDays: number;
  rotationHours: number;
  axialTiltDeg: number;
  gravityMs2: number;
  colorHex: string;
  hasRings?: boolean;
  factVi: string;
}

export const SOLAR_SYSTEM_PLANETS: PlanetData[] = [
  { id: "mercury", nameVi: "Sao Thủy", nameEn: "Mercury", distanceAU: 0.39, radiusEarth: 0.38, orbitalPeriodDays: 88, rotationHours: 1407.6, axialTiltDeg: 0.03, gravityMs2: 3.7, colorHex: "#A89F91", factVi: "Hành tinh nhỏ nhất và gần Mặt Trời nhất, biên độ nhiệt ngày đêm cực lớn." },
  { id: "venus", nameVi: "Sao Kim", nameEn: "Venus", distanceAU: 0.72, radiusEarth: 0.95, orbitalPeriodDays: 224.7, rotationHours: -5832.5, axialTiltDeg: 177.4, gravityMs2: 8.87, colorHex: "#E3BB76", factVi: "Tự quay ngược chiều và nóng nhất Hệ Mặt Trời do hiệu ứng nhà kính cực mạnh." },
  { id: "earth", nameVi: "Trái Đất", nameEn: "Earth", distanceAU: 1.0, radiusEarth: 1.0, orbitalPeriodDays: 365.25, rotationHours: 23.93, axialTiltDeg: 23.44, gravityMs2: 9.8, colorHex: "#4B9CD3", factVi: "Trục nghiêng 23.44° tạo ra 4 mùa rõ rệt và duy trì nước lỏng trên bề mặt." },
  { id: "mars", nameVi: "Sao Hỏa", nameEn: "Mars", distanceAU: 1.52, radiusEarth: 0.53, orbitalPeriodDays: 687, rotationHours: 24.62, axialTiltDeg: 25.19, gravityMs2: 3.71, colorHex: "#C75B39", factVi: "Hành tinh Đỏ giàu oxit sắt, có ngọn núi lửa Olympus Mons cao nhất Hệ Mặt Trời." },
  { id: "jupiter", nameVi: "Sao Mộc", nameEn: "Jupiter", distanceAU: 5.2, radiusEarth: 11.2, orbitalPeriodDays: 4332.6, rotationHours: 9.93, axialTiltDeg: 3.13, gravityMs2: 24.79, colorHex: "#D4A373", factVi: "Hành tinh khí khổng lồ lớn nhất, tự quay nhanh nhất chỉ mất dưới 10 giờ." },
  { id: "saturn", nameVi: "Sao Thổ", nameEn: "Saturn", distanceAU: 9.58, radiusEarth: 9.45, orbitalPeriodDays: 10759, rotationHours: 10.7, axialTiltDeg: 26.73, gravityMs2: 10.44, colorHex: "#E6C78B", hasRings: true, factVi: "Nổi tiếng với hệ thống vành đai băng và đá rộng lớn nhưng rất mỏng." },
  { id: "uranus", nameVi: "Sao Thiên Vương", nameEn: "Uranus", distanceAU: 19.2, radiusEarth: 4.01, orbitalPeriodDays: 30687, rotationHours: -17.24, axialTiltDeg: 97.77, gravityMs2: 8.69, colorHex: "#8ED1E0", hasRings: true, factVi: "Trục quay nghiêng tới 97.8°, gần như lăn ngang trên mặt phẳng quỹ đạo." },
  { id: "neptune", nameVi: "Sao Hải Vương", nameEn: "Neptune", distanceAU: 30.05, radiusEarth: 3.88, orbitalPeriodDays: 60190, rotationHours: 16.11, axialTiltDeg: 28.32, gravityMs2: 11.15, colorHex: "#4668B8", factVi: "Hành tinh xa Mặt Trời nhất với những cơn bão gió siêu thanh." },
];

export interface MoonPhaseInfo {
  dayOfCycle: number;
  phaseFraction: number;
  illuminationPct: number;
  phaseNameVi: string;
  explanationVi: string;
}

export function computeMoonPhase(dayOfCycle: number): MoonPhaseInfo {
  const synodicMonth = 29.53;
  const d = ((dayOfCycle % synodicMonth) + synodicMonth) % synodicMonth;
  const frac = d / synodicMonth;
  const illumination = 0.5 * (1 - Math.cos(2 * Math.PI * frac));

  let phaseNameVi = "Trăng tròn";
  if (frac < 0.04 || frac >= 0.96) phaseNameVi = "Không trăng (Trăng mới)";
  else if (frac < 0.22) phaseNameVi = "Trăng lưỡi liềm đầu tháng";
  else if (frac < 0.28) phaseNameVi = "Trăng bán nguyệt đầu tháng";
  else if (frac < 0.46) phaseNameVi = "Trăng khuyết đầu tháng";
  else if (frac < 0.54) phaseNameVi = "Trăng tròn (Rằm)";
  else if (frac < 0.72) phaseNameVi = "Trăng khuyết cuối tháng";
  else if (frac < 0.78) phaseNameVi = "Trăng bán nguyệt cuối tháng";
  else phaseNameVi = "Trăng lưỡi liềm cuối tháng";

  return {
    dayOfCycle: Number(d.toFixed(1)),
    phaseFraction: Number(frac.toFixed(3)),
    illuminationPct: Math.round(illumination * 100),
    phaseNameVi,
    explanationVi:
      "Mặt Trăng luôn được Mặt Trời chiếu sáng một nửa; các pha ta thấy từ Trái Đất thay đổi theo góc hợp giữa Mặt Trời – Trái Đất – Mặt Trăng.",
  };
}

/* ============================================================================
 * 2-Body Gravitational Orbital Simulator (RK4, Astronomical Units normalized)
 * ==========================================================================*/
export interface OrbitState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  trail: Array<{ x: number; y: number }>;
  timeYears: number;
}

export function createInitialOrbit(distanceAU = 1.0, initialSpeedFactor = 1.0, starMassSolar = 1.0): OrbitState {
  const mu = 4 * Math.PI * Math.PI * starMassSolar; // AU^3 / year^2
  const vCircular = Math.sqrt(mu / distanceAU);
  return {
    x: distanceAU,
    y: 0,
    vx: 0,
    vy: vCircular * initialSpeedFactor,
    trail: [{ x: distanceAU, y: 0 }],
    timeYears: 0,
  };
}

export function stepOrbitRK4(state: OrbitState, starMassSolar: number, dtYears = 0.004): OrbitState {
  const mu = 4 * Math.PI * Math.PI * Math.max(0.1, starMassSolar);
  const acc = (x: number, y: number): [number, number] => {
    const r2 = x * x + y * y + 0.001;
    const r3 = Math.pow(r2, 1.5);
    return [(-mu * x) / r3, (-mu * y) / r3];
  };

  const { x, y, vx, vy } = state;
  const [ax1, ay1] = acc(x, y);
  const [ax2, ay2] = acc(x + 0.5 * dtYears * vx, y + 0.5 * dtYears * vy);
  const vx2 = vx + 0.5 * dtYears * ax1;
  const vy2 = vy + 0.5 * dtYears * ay1;

  const [ax3, ay3] = acc(x + 0.5 * dtYears * vx2, y + 0.5 * dtYears * vy2);
  const vx3 = vx + 0.5 * dtYears * ax2;
  const vy3 = vy + 0.5 * dtYears * ay2;

  const [ax4, ay4] = acc(x + dtYears * vx3, y + dtYears * vy3);
  const vx4 = vx + dtYears * ax3;
  const vy4 = vy + dtYears * ay3;

  const nx = x + (dtYears / 6) * (vx + 2 * vx2 + 2 * vx3 + vx4);
  const ny = y + (dtYears / 6) * (vy + 2 * vy2 + 2 * vy3 + vy4);
  const nvx = vx + (dtYears / 6) * (ax1 + 2 * ax2 + 2 * ax3 + ax4);
  const nvy = vy + (dtYears / 6) * (ay1 + 2 * ay2 + 2 * ay3 + ay4);

  const trail = [...state.trail, { x: nx, y: ny }];
  if (trail.length > 260) trail.shift();

  return {
    x: nx,
    y: ny,
    vx: nvx,
    vy: nvy,
    trail,
    timeYears: state.timeYears + dtYears,
  };
}

export function classifyOrbitType(distanceAU: number, speedFactor: number): string {
  if (Math.abs(speedFactor - 1) < 0.05) return "Quỹ đạo gần tròn ổn định";
  if (speedFactor < 1) return "Quỹ đạo Elip gần sao chủ hơn";
  if (speedFactor < Math.SQRT2) return "Quỹ đạo Elip mở rộng xa sao chủ";
  return "Đạt hoặc vượt vận tốc vũ trụ cấp II — Hành tinh thoát khỏi quỹ đạo!";
}

import { BaseSimulationEngine } from "@aetheria/simulation-core";
import type { ValidationResult } from "@aetheria/shared-types";

export const STANDARD_GRAVITY = 9.8;

export const PLANET_GRAVITIES: Record<string, { nameVi: string; g: number; color: string }> = {
  earth: { nameVi: "Trái Đất", g: 9.8, color: "#426B57" },
  moon: { nameVi: "Mặt Trăng", g: 1.62, color: "#9BA5B4" },
  mars: { nameVi: "Sao Hỏa", g: 3.71, color: "#C2593F" },
  jupiter: { nameVi: "Sao Mộc", g: 24.79, color: "#C99A43" },
};

/* ============================================================================
 * PHY01 — Newton's First Law (Quán tính)
 * ==========================================================================*/
export interface Newton1Parameters extends Record<string, number | string | boolean> {
  mass: number; // 0.5 - 50 kg
  initialVelocity: number; // -20 to 20 m/s
  frictionCoeff: number; // 0 - 1
  appliedForce: number; // -100 to 100 N
  scenario: "stationary" | "constant-motion" | "friction-stop" | "sudden-stop";
  suddenBrakeTime: number; // seconds when brake engages in sudden-stop mode
}

export interface Newton1State extends Record<string, unknown> {
  time: number;
  position: number;
  velocity: number;
  acceleration: number;
  netForce: number;
  frictionForce: number;
  stoppingDistance: number | null;
  braked: boolean;
  topBoxOffset: number; // inertia shift of unsecured box during sudden stop
  topBoxVelocity: number;
}

export interface Newton1Results extends Record<string, number | string | boolean> {
  time: number;
  position: number;
  velocity: number;
  acceleration: number;
  netForce: number;
  frictionForce: number;
  stoppingDistance: number;
  isConstantVelocity: boolean;
}

export class NewtonFirstLawEngine extends BaseSimulationEngine<
  Newton1Parameters,
  Newton1State,
  Newton1Results
> {
  constructor(initial?: Partial<Newton1Parameters>) {
    super("PHY01", {
      mass: 5,
      initialVelocity: 5,
      frictionCoeff: 0,
      appliedForce: 0,
      scenario: "constant-motion",
      suddenBrakeTime: 1.8,
      ...initial,
    });
  }

  protected createInitialState(p: Newton1Parameters): Newton1State {
    const v0 = p.scenario === "stationary" ? 0 : p.initialVelocity;
    const mu = p.scenario === "friction-stop" ? Math.max(p.frictionCoeff, 0.2) : p.frictionCoeff;
    const stoppingDist = mu > 0 && p.appliedForce === 0 ? (v0 * v0) / (2 * mu * STANDARD_GRAVITY) : null;
    return {
      time: 0,
      position: 0,
      velocity: v0,
      acceleration: 0,
      netForce: 0,
      frictionForce: 0,
      stoppingDistance: stoppingDist,
      braked: false,
      topBoxOffset: 0,
      topBoxVelocity: v0,
    };
  }

  protected computeStep(dt: number): void {
    const p = this.parameters;
    const s = this.state;
    const mu = Math.max(0, Math.min(1, p.frictionCoeff));
    const normalForce = p.mass * STANDARD_GRAVITY;
    const maxFriction = mu * normalForce;

    if (p.scenario === "sudden-stop" && s.time >= p.suddenBrakeTime) {
      s.braked = true;
      // Cart suddenly stops; unsecured top box continues forward due to inertia
      const prevCartV = s.velocity;
      if (Math.abs(prevCartV) > 0.01) {
        s.topBoxVelocity = prevCartV;
      }
      s.velocity = 0;
      s.acceleration = 0;
      s.netForce = 0;
      s.frictionForce = 0;
      // Top box slides forward until gentle contact friction slows it
      const boxFrictionDecel = 2.4;
      if (Math.abs(s.topBoxVelocity) > 0.02) {
        const sign = Math.sign(s.topBoxVelocity);
        const nextBoxV = s.topBoxVelocity - sign * boxFrictionDecel * dt;
        s.topBoxVelocity = Math.sign(nextBoxV) !== sign ? 0 : nextBoxV;
        s.topBoxOffset = Math.max(-4, Math.min(4, s.topBoxOffset + s.topBoxVelocity * dt));
      }
      s.time += dt;
      this.recorder.recordPoint({ t: Number(s.time.toFixed(3)), x: Number(s.position.toFixed(3)), v: 0, a: 0 });
      return;
    }

    let frictionForce = 0;
    let netForce = p.appliedForce;

    if (Math.abs(s.velocity) > 1e-4) {
      frictionForce = -Math.sign(s.velocity) * maxFriction;
      netForce = p.appliedForce + frictionForce;
    } else if (Math.abs(p.appliedForce) <= maxFriction) {
      frictionForce = -p.appliedForce;
      netForce = 0;
      s.velocity = 0;
    } else {
      frictionForce = -Math.sign(p.appliedForce) * maxFriction;
      netForce = p.appliedForce + frictionForce;
    }

    const a = netForce / p.mass;
    let nextVelocity = s.velocity + a * dt;

    // Prevent friction alone from reversing cart direction when appliedForce is 0
    if (p.appliedForce === 0 && s.velocity !== 0 && Math.sign(nextVelocity) !== Math.sign(s.velocity)) {
      nextVelocity = 0;
      frictionForce = 0;
      netForce = 0;
    }

    const effectiveA = (nextVelocity - s.velocity) / dt;
    s.position += 0.5 * (s.velocity + nextVelocity) * dt;
    s.velocity = nextVelocity;
    s.topBoxVelocity = nextVelocity;
    s.acceleration = Math.abs(effectiveA) < 1e-6 ? 0 : effectiveA;
    s.netForce = Math.abs(netForce) < 1e-6 ? 0 : netForce;
    s.frictionForce = frictionForce;
    s.time += dt;

    this.recorder.recordPoint({
      t: Number(s.time.toFixed(3)),
      x: Number(s.position.toFixed(3)),
      v: Number(s.velocity.toFixed(3)),
      a: Number(s.acceleration.toFixed(3)),
    });
  }

  getResults(): Newton1Results {
    const s = this.state;
    return {
      time: Number(s.time.toFixed(3)),
      position: Number(s.position.toFixed(3)),
      velocity: Number(s.velocity.toFixed(3)),
      acceleration: Number(s.acceleration.toFixed(3)),
      netForce: Number(s.netForce.toFixed(3)),
      frictionForce: Number(s.frictionForce.toFixed(3)),
      stoppingDistance: s.stoppingDistance !== null ? Number(s.stoppingDistance.toFixed(3)) : -1,
      isConstantVelocity: Math.abs(s.acceleration) < 1e-4 && Math.abs(s.velocity) > 1e-4,
    };
  }

  validate(): ValidationResult {
    const issues = [];
    if (this.parameters.mass <= 0) {
      issues.push({ field: "mass", message: "Khối lượng phải lớn hơn 0 kg.", severity: "error" as const });
    }
    if (this.parameters.frictionCoeff < 0 || this.parameters.frictionCoeff > 1) {
      issues.push({ field: "frictionCoeff", message: "Hệ số ma sát phải nằm trong [0, 1].", severity: "error" as const });
    }
    return { valid: issues.length === 0, issues };
  }
}

/* ============================================================================
 * PHY02 — Newton's Second Law (F_net = m·a with Dual-Cart Comparison)
 * ==========================================================================*/
export interface Newton2Parameters extends Record<string, number | string | boolean> {
  massA: number;
  appliedForceA: number;
  frictionCoeff: number;
  compareMode: boolean;
  massB: number;
  appliedForceB: number;
}

export interface CartKinematics {
  position: number;
  velocity: number;
  acceleration: number;
  netForce: number;
  frictionForce: number;
}

export interface Newton2State extends Record<string, unknown> {
  time: number;
  cartA: CartKinematics;
  cartB: CartKinematics;
}

export interface Newton2Results extends Record<string, number | string | boolean> {
  time: number;
  netForce: number;
  acceleration: number;
  velocity: number;
  position: number;
  netForceB: number;
  accelerationB: number;
  velocityB: number;
  positionB: number;
}

function stepCart(
  cart: CartKinematics,
  mass: number,
  appliedForce: number,
  mu: number,
  dt: number
): CartKinematics {
  const maxFriction = Math.max(0, mu) * mass * STANDARD_GRAVITY;
  let frictionForce = 0;
  let netForce = appliedForce;

  if (Math.abs(cart.velocity) > 1e-4) {
    frictionForce = -Math.sign(cart.velocity) * maxFriction;
    netForce = appliedForce + frictionForce;
  } else if (Math.abs(appliedForce) <= maxFriction) {
    frictionForce = -appliedForce;
    netForce = 0;
  } else {
    frictionForce = -Math.sign(appliedForce) * maxFriction;
    netForce = appliedForce + frictionForce;
  }

  const a = netForce / mass;
  let nextV = cart.velocity + a * dt;
  if (appliedForce === 0 && cart.velocity !== 0 && Math.sign(nextV) !== Math.sign(cart.velocity)) {
    nextV = 0;
    netForce = 0;
    frictionForce = 0;
  }
  const nextX = cart.position + 0.5 * (cart.velocity + nextV) * dt;
  return {
    position: nextX,
    velocity: nextV,
    acceleration: Math.abs(netForce / mass) < 1e-6 ? 0 : netForce / mass,
    netForce: Math.abs(netForce) < 1e-6 ? 0 : netForce,
    frictionForce,
  };
}

export class NewtonSecondLawEngine extends BaseSimulationEngine<
  Newton2Parameters,
  Newton2State,
  Newton2Results
> {
  constructor(initial?: Partial<Newton2Parameters>) {
    super("PHY02", {
      massA: 5,
      appliedForceA: 20,
      frictionCoeff: 0,
      compareMode: true,
      massB: 10,
      appliedForceB: 20,
      ...initial,
    });
  }

  private computeInstantCart(mass: number, appliedForce: number, mu: number): CartKinematics {
    const maxFriction = Math.max(0, mu) * mass * STANDARD_GRAVITY;
    const netForce =
      Math.abs(appliedForce) <= maxFriction
        ? 0
        : appliedForce - Math.sign(appliedForce) * maxFriction;
    const frictionForce =
      Math.abs(appliedForce) <= maxFriction
        ? -appliedForce
        : -Math.sign(appliedForce) * maxFriction;
    return {
      position: 0,
      velocity: 0,
      acceleration: netForce / mass,
      netForce,
      frictionForce,
    };
  }

  protected createInitialState(p: Newton2Parameters): Newton2State {
    return {
      time: 0,
      cartA: this.computeInstantCart(p.massA, p.appliedForceA, p.frictionCoeff),
      cartB: this.computeInstantCart(p.massB, p.appliedForceB, p.frictionCoeff),
    };
  }

  override updateParameters(partial: Partial<Newton2Parameters>): void {
    super.updateParameters(partial);
    if (this.state.time === 0) {
      this.state = this.createInitialState(this.parameters);
    }
  }

  protected computeStep(dt: number): void {
    const p = this.parameters;
    this.state.cartA = stepCart(this.state.cartA, p.massA, p.appliedForceA, p.frictionCoeff, dt);
    this.state.cartB = stepCart(this.state.cartB, p.massB, p.appliedForceB, p.frictionCoeff, dt);
    this.state.time += dt;
    this.recorder.recordPoint({
      t: Number(this.state.time.toFixed(3)),
      vA: Number(this.state.cartA.velocity.toFixed(3)),
      aA: Number(this.state.cartA.acceleration.toFixed(3)),
      xA: Number(this.state.cartA.position.toFixed(3)),
      vB: Number(this.state.cartB.velocity.toFixed(3)),
      aB: Number(this.state.cartB.acceleration.toFixed(3)),
    });
  }

  getResults(): Newton2Results {
    const { cartA, cartB, time } = this.state;
    return {
      time: Number(time.toFixed(3)),
      netForce: Number(cartA.netForce.toFixed(3)),
      acceleration: Number(cartA.acceleration.toFixed(3)),
      velocity: Number(cartA.velocity.toFixed(3)),
      position: Number(cartA.position.toFixed(3)),
      netForceB: Number(cartB.netForce.toFixed(3)),
      accelerationB: Number(cartB.acceleration.toFixed(3)),
      velocityB: Number(cartB.velocity.toFixed(3)),
      positionB: Number(cartB.position.toFixed(3)),
    };
  }

  validate(): ValidationResult {
    const issues = [];
    if (this.parameters.massA <= 0 || this.parameters.massB <= 0) {
      issues.push({ field: "massA", message: "Khối lượng xe phải lớn hơn 0 kg.", severity: "error" as const });
    }
    return { valid: issues.length === 0, issues };
  }
}

/* ============================================================================
 * PHY03 — Newton's Third Law (F_AB = -F_BA)
 * ==========================================================================*/
export interface Newton3Parameters extends Record<string, number | string | boolean> {
  scene: "skaters" | "spring-carts" | "boat-step" | "balloon" | "rocket";
  massA: number;
  massB: number;
  pushForce: number; // magnitude N
  pushDuration: number; // seconds
}

export interface Newton3State extends Record<string, unknown> {
  time: number;
  posA: number;
  posB: number;
  velA: number;
  velB: number;
  accA: number;
  accB: number;
  forceOnA: number;
  forceOnB: number;
}

export interface Newton3Results extends Record<string, number | string | boolean> {
  time: number;
  forceOnA: number;
  forceOnB: number;
  accelerationA: number;
  accelerationB: number;
  velocityA: number;
  velocityB: number;
  totalMomentum: number;
}

export class NewtonThirdLawEngine extends BaseSimulationEngine<
  Newton3Parameters,
  Newton3State,
  Newton3Results
> {
  constructor(initial?: Partial<Newton3Parameters>) {
    super("PHY03", {
      scene: "skaters",
      massA: 40,
      massB: 80,
      pushForce: 80,
      pushDuration: 0.6,
      ...initial,
    });
  }

  protected createInitialState(p: Newton3Parameters): Newton3State {
    return {
      time: 0,
      posA: -0.6,
      posB: 0.6,
      velA: 0,
      velB: 0,
      accA: -p.pushForce / p.massA,
      accB: p.pushForce / p.massB,
      forceOnA: -p.pushForce,
      forceOnB: p.pushForce,
    };
  }

  override updateParameters(partial: Partial<Newton3Parameters>): void {
    super.updateParameters(partial);
    if (this.state.time === 0) {
      this.state = this.createInitialState(this.parameters);
    }
  }

  protected computeStep(dt: number): void {
    const p = this.parameters;
    const s = this.state;
    const pushing = s.time < p.pushDuration;
    s.forceOnA = pushing ? -p.pushForce : 0;
    s.forceOnB = pushing ? p.pushForce : 0;
    s.accA = s.forceOnA / p.massA;
    s.accB = s.forceOnB / p.massB;
    s.velA += s.accA * dt;
    s.velB += s.accB * dt;
    s.posA += s.velA * dt;
    s.posB += s.velB * dt;
    s.time += dt;
    this.recorder.recordPoint({
      t: Number(s.time.toFixed(3)),
      vA: Number(s.velA.toFixed(3)),
      vB: Number(s.velB.toFixed(3)),
      pTotal: Number((p.massA * s.velA + p.massB * s.velB).toFixed(4)),
    });
  }

  getResults(): Newton3Results {
    const s = this.state;
    const p = this.parameters;
    return {
      time: Number(s.time.toFixed(3)),
      forceOnA: Number(s.forceOnA.toFixed(2)),
      forceOnB: Number(s.forceOnB.toFixed(2)),
      accelerationA: Number(Math.abs(p.pushForce / p.massA).toFixed(3)),
      accelerationB: Number(Math.abs(p.pushForce / p.massB).toFixed(3)),
      velocityA: Number(s.velA.toFixed(3)),
      velocityB: Number(s.velB.toFixed(3)),
      totalMomentum: Number((p.massA * s.velA + p.massB * s.velB).toFixed(4)),
    };
  }

  validate(): ValidationResult {
    const valid = this.parameters.massA > 0 && this.parameters.massB > 0 && this.parameters.pushForce >= 0;
    return {
      valid,
      issues: valid ? [] : [{ field: "massA", message: "Khối lượng phải dương và lực không âm.", severity: "error" }],
    };
  }
}

/* ============================================================================
 * PHY04 — Free Fall (Downward-positive coordinate convention: s = v0*t + 1/2*g*t^2)
 * ==========================================================================*/
export type FallObjectKey = "feather" | "wooden-ball" | "metal-ball" | "paper" | "apple";

export const FALL_OBJECTS: Record<
  FallObjectKey,
  { nameVi: string; mass: number; dragCoeff: number; area: number; color: string }
> = {
  feather: { nameVi: "Lông vũ", mass: 0.004, dragCoeff: 1.4, area: 0.012, color: "#E6D5B8" },
  "wooden-ball": { nameVi: "Bóng gỗ", mass: 0.25, dragCoeff: 0.47, area: 0.008, color: "#9C6B43" },
  "metal-ball": { nameVi: "Bi kim loại", mass: 2.0, dragCoeff: 0.47, area: 0.005, color: "#526273" },
  paper: { nameVi: "Tờ giấy phẳng", mass: 0.005, dragCoeff: 1.28, area: 0.06, color: "#FFFDF7" },
  apple: { nameVi: "Quả táo", mass: 0.18, dragCoeff: 0.5, area: 0.006, color: "#B83B3B" },
};

export interface FreeFallParameters extends Record<string, number | string | boolean> {
  height: number; // m
  initialVelocity: number; // downward positive m/s
  gravity: number; // m/s^2
  airResistance: boolean;
  objectA: FallObjectKey;
  objectB: FallObjectKey;
  planet: "earth" | "moon" | "mars" | "custom";
}

export interface FallBodyState {
  distance: number; // downward displacement from release (0 -> height)
  velocity: number;
  acceleration: number;
  landed: boolean;
  landingTime: number | null;
}

export interface FreeFallState extends Record<string, unknown> {
  time: number;
  bodyA: FallBodyState;
  bodyB: FallBodyState;
}

export interface FreeFallResults extends Record<string, number | string | boolean> {
  time: number;
  distance: number;
  velocity: number;
  distanceB: number;
  velocityB: number;
  theoreticalTimeVacuum: number;
  landedA: boolean;
  landedB: boolean;
}

export class FreeFallEngine extends BaseSimulationEngine<
  FreeFallParameters,
  FreeFallState,
  FreeFallResults
> {
  constructor(initial?: Partial<FreeFallParameters>) {
    super("PHY04", {
      height: 25,
      initialVelocity: 0,
      gravity: 9.8,
      airResistance: false,
      objectA: "metal-ball",
      objectB: "feather",
      planet: "earth",
      ...initial,
    });
  }

  protected createInitialState(p: FreeFallParameters): FreeFallState {
    const initBody = (): FallBodyState => ({
      distance: 0,
      velocity: p.initialVelocity,
      acceleration: p.gravity,
      landed: false,
      landingTime: null,
    });
    return { time: 0, bodyA: initBody(), bodyB: initBody() };
  }

  private stepBody(body: FallBodyState, key: FallObjectKey, dt: number, nextTime: number): void {
    if (body.landed) return;
    const p = this.parameters;
    const obj = FALL_OBJECTS[key];
    const rhoAir = p.airResistance ? 1.225 : 0;

    if (!p.airResistance) {
      // Exact analytical downward-positive kinematics in vacuum for machine precision
      const sExact = p.initialVelocity * nextTime + 0.5 * p.gravity * nextTime * nextTime;
      const vExact = p.initialVelocity + p.gravity * nextTime;
      if (sExact >= p.height) {
        const disc = p.initialVelocity * p.initialVelocity + 2 * p.gravity * p.height;
        const tLand = p.gravity > 0 ? (-p.initialVelocity + Math.sqrt(Math.max(0, disc))) / p.gravity : nextTime;
        body.distance = p.height;
        body.velocity = p.initialVelocity + p.gravity * tLand;
        body.acceleration = 0;
        body.landed = true;
        body.landingTime = tLand;
      } else {
        body.distance = sExact;
        body.velocity = vExact;
        body.acceleration = p.gravity;
      }
      return;
    }

    // Quadratic aerodynamic drag: F_d = 0.5 * rho * C_d * A * v^2
    const drag = 0.5 * rhoAir * obj.dragCoeff * obj.area * body.velocity * Math.abs(body.velocity);
    const a = p.gravity - drag / obj.mass;
    const nextV = body.velocity + a * dt;
    const nextS = body.distance + 0.5 * (body.velocity + nextV) * dt;
    if (nextS >= p.height) {
      body.distance = p.height;
      body.velocity = nextV;
      body.acceleration = 0;
      body.landed = true;
      body.landingTime = nextTime;
    } else {
      body.distance = nextS;
      body.velocity = nextV;
      body.acceleration = a;
    }
  }

  protected computeStep(dt: number): void {
    const nextTime = this.state.time + dt;
    this.stepBody(this.state.bodyA, this.parameters.objectA, dt, nextTime);
    this.stepBody(this.state.bodyB, this.parameters.objectB, dt, nextTime);
    this.state.time = nextTime;
    this.recorder.recordPoint({
      t: Number(this.state.time.toFixed(3)),
      sA: Number(this.state.bodyA.distance.toFixed(3)),
      vA: Number(this.state.bodyA.velocity.toFixed(3)),
      sB: Number(this.state.bodyB.distance.toFixed(3)),
      vB: Number(this.state.bodyB.velocity.toFixed(3)),
    });
  }

  getResults(): FreeFallResults {
    const p = this.parameters;
    const disc = p.initialVelocity * p.initialVelocity + 2 * p.gravity * p.height;
    const tVac = p.gravity > 0 ? (-p.initialVelocity + Math.sqrt(Math.max(0, disc))) / p.gravity : 0;
    return {
      time: Number(this.state.time.toFixed(3)),
      distance: Number(this.state.bodyA.distance.toFixed(3)),
      velocity: Number(this.state.bodyA.velocity.toFixed(3)),
      distanceB: Number(this.state.bodyB.distance.toFixed(3)),
      velocityB: Number(this.state.bodyB.velocity.toFixed(3)),
      theoreticalTimeVacuum: Number(tVac.toFixed(3)),
      landedA: this.state.bodyA.landed,
      landedB: this.state.bodyB.landed,
    };
  }

  validate(): ValidationResult {
    const valid = this.parameters.height > 0 && this.parameters.gravity > 0;
    return {
      valid,
      issues: valid ? [] : [{ field: "height", message: "Độ cao và gia tốc trọng trường phải dương.", severity: "error" }],
    };
  }
}

/* ============================================================================
 * PHY05 — Simple Pendulum (RK4 nonlinear ODE + Small-Angle Period Comparison)
 * ==========================================================================*/
export interface PendulumParameters extends Record<string, number | string | boolean> {
  length: number; // m (0.2 - 5)
  mass: number; // kg (0.2 - 10)
  initialAngleDeg: number; // degrees (-85 to 85)
  gravity: number; // m/s^2
  damping: number; // 0 - 0.5 1/s
}

export interface PendulumState extends Record<string, unknown> {
  time: number;
  angleRad: number;
  angularVelocity: number;
  kineticEnergy: number;
  potentialEnergy: number;
  totalEnergy: number;
}

export interface PendulumResults extends Record<string, number | string | boolean> {
  time: number;
  angleDeg: number;
  angularVelocity: number;
  linearSpeed: number;
  smallAnglePeriod: number;
  exactLargeAnglePeriod: number;
  frequency: number;
  kineticEnergy: number;
  potentialEnergy: number;
  totalEnergy: number;
  isLargeAngle: boolean;
}

export function computePendulumSmallAnglePeriod(length: number, gravity: number): number {
  if (length <= 0 || gravity <= 0) return 0;
  return 2 * Math.PI * Math.sqrt(length / gravity);
}

// High-accuracy Arithmetic-Geometric Mean (AGM) for exact nonlinear pendulum period
export function computePendulumExactPeriod(length: number, gravity: number, angleDeg: number): number {
  const t0 = computePendulumSmallAnglePeriod(length, gravity);
  const halfAngle = (Math.abs(angleDeg) * Math.PI) / 360;
  let a = 1;
  let b = Math.cos(halfAngle);
  if (b <= 1e-6) return t0 * 5;
  for (let i = 0; i < 8; i++) {
    const nextA = 0.5 * (a + b);
    const nextB = Math.sqrt(a * b);
    a = nextA;
    b = nextB;
  }
  return t0 / a;
}

export class PendulumEngine extends BaseSimulationEngine<
  PendulumParameters,
  PendulumState,
  PendulumResults
> {
  constructor(initial?: Partial<PendulumParameters>) {
    super("PHY05", {
      length: 1.0,
      mass: 1.0,
      initialAngleDeg: 15,
      gravity: 9.8,
      damping: 0,
      ...initial,
    });
  }

  private computeEnergies(angleRad: number, omega: number, p: PendulumParameters) {
    const v = p.length * omega;
    const ke = 0.5 * p.mass * v * v;
    const h = p.length * (1 - Math.cos(angleRad));
    const pe = p.mass * p.gravity * h;
    return { ke, pe, total: ke + pe };
  }

  protected createInitialState(p: PendulumParameters): PendulumState {
    const theta0 = (p.initialAngleDeg * Math.PI) / 180;
    const { ke, pe, total } = this.computeEnergies(theta0, 0, p);
    return {
      time: 0,
      angleRad: theta0,
      angularVelocity: 0,
      kineticEnergy: ke,
      potentialEnergy: pe,
      totalEnergy: total,
    };
  }

  protected computeStep(dt: number): void {
    const p = this.parameters;
    const s = this.state;
    const gOverL = p.gravity / p.length;
    const c = p.damping;

    const deriv = (th: number, om: number): [number, number] => [om, -c * om - gOverL * Math.sin(th)];

    // Classic 4th-order Runge-Kutta (RK4)
    const [k1t, k1o] = deriv(s.angleRad, s.angularVelocity);
    const [k2t, k2o] = deriv(s.angleRad + 0.5 * dt * k1t, s.angularVelocity + 0.5 * dt * k1o);
    const [k3t, k3o] = deriv(s.angleRad + 0.5 * dt * k2t, s.angularVelocity + 0.5 * dt * k2o);
    const [k4t, k4o] = deriv(s.angleRad + dt * k3t, s.angularVelocity + dt * k3o);

    s.angleRad += (dt / 6) * (k1t + 2 * k2t + 2 * k3t + k4t);
    s.angularVelocity += (dt / 6) * (k1o + 2 * k2o + 2 * k3o + k4o);
    s.time += dt;

    const { ke, pe, total } = this.computeEnergies(s.angleRad, s.angularVelocity, p);
    s.kineticEnergy = ke;
    s.potentialEnergy = pe;
    s.totalEnergy = total;

    this.recorder.recordPoint({
      t: Number(s.time.toFixed(3)),
      angleDeg: Number(((s.angleRad * 180) / Math.PI).toFixed(2)),
      ke: Number(ke.toFixed(3)),
      pe: Number(pe.toFixed(3)),
    });
  }

  getResults(): PendulumResults {
    const p = this.parameters;
    const s = this.state;
    const smallT = computePendulumSmallAnglePeriod(p.length, p.gravity);
    const exactT = computePendulumExactPeriod(p.length, p.gravity, p.initialAngleDeg);
    return {
      time: Number(s.time.toFixed(3)),
      angleDeg: Number(((s.angleRad * 180) / Math.PI).toFixed(2)),
      angularVelocity: Number(s.angularVelocity.toFixed(3)),
      linearSpeed: Number(Math.abs(p.length * s.angularVelocity).toFixed(3)),
      smallAnglePeriod: Number(smallT.toFixed(4)),
      exactLargeAnglePeriod: Number(exactT.toFixed(4)),
      frequency: smallT > 0 ? Number((1 / smallT).toFixed(4)) : 0,
      kineticEnergy: Number(s.kineticEnergy.toFixed(3)),
      potentialEnergy: Number(s.potentialEnergy.toFixed(3)),
      totalEnergy: Number(s.totalEnergy.toFixed(3)),
      isLargeAngle: Math.abs(p.initialAngleDeg) > 15,
    };
  }

  validate(): ValidationResult {
    const valid = this.parameters.length > 0 && this.parameters.gravity > 0 && this.parameters.mass > 0;
    return {
      valid,
      issues: valid ? [] : [{ field: "length", message: "Chiều dài, khối lượng và g phải lớn hơn 0.", severity: "error" }],
    };
  }
}

/* ============================================================================
 * PHY06 — Projectile Motion (Basketball Hoop Educational Challenge)
 * ==========================================================================*/
export interface ProjectileParameters extends Record<string, number | string | boolean> {
  initialSpeed: number; // m/s
  launchAngleDeg: number; // 5 - 85 deg
  initialHeight: number; // m
  gravity: number; // m/s^2
  dragCoeff: number; // 0 = ideal parabola
  hoopX: number; // target hoop horizontal position (m)
  hoopY: number; // target hoop height (m)
}

export interface ProjectileState extends Record<string, unknown> {
  time: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  maxHeight: number;
  landed: boolean;
  scored: boolean;
  trail: Array<{ x: number; y: number }>;
}

export interface ProjectileResults extends Record<string, number | string | boolean> {
  time: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  maxHeight: number;
  range: number;
  flightDuration: number;
  scored: boolean;
}

export class ProjectileMotionEngine extends BaseSimulationEngine<
  ProjectileParameters,
  ProjectileState,
  ProjectileResults
> {
  constructor(initial?: Partial<ProjectileParameters>) {
    super("PHY06", {
      initialSpeed: 14.14,
      launchAngleDeg: 45,
      initialHeight: 0,
      gravity: 9.8,
      dragCoeff: 0,
      hoopX: 20.4,
      hoopY: 0.2,
      ...initial,
    });
  }

  protected createInitialState(p: ProjectileParameters): ProjectileState {
    const rad = (p.launchAngleDeg * Math.PI) / 180;
    const vx = p.initialSpeed * Math.cos(rad);
    const vy = p.initialSpeed * Math.sin(rad);
    return {
      time: 0,
      x: 0,
      y: p.initialHeight,
      vx,
      vy,
      maxHeight: p.initialHeight,
      landed: false,
      scored: false,
      trail: [{ x: 0, y: p.initialHeight }],
    };
  }

  protected computeStep(dt: number): void {
    const p = this.parameters;
    const s = this.state;
    if (s.landed) return;

    const speed = Math.hypot(s.vx, s.vy);
    const ax = -p.dragCoeff * speed * s.vx;
    const ay = -p.gravity - p.dragCoeff * speed * s.vy;

    const nextVx = s.vx + ax * dt;
    const nextVy = s.vy + ay * dt;
    const nextX = s.x + 0.5 * (s.vx + nextVx) * dt;
    const nextY = s.y + 0.5 * (s.vy + nextVy) * dt;
    s.time += dt;

    if (nextY > s.maxHeight) s.maxHeight = nextY;

    // Check basketball hoop hit
    const distToHoop = Math.hypot(nextX - p.hoopX, nextY - p.hoopY);
    if (distToHoop <= 0.85) {
      s.scored = true;
    }

    if (nextY <= 0 && s.time > dt) {
      s.x = nextX;
      s.y = 0;
      s.vx = nextVx;
      s.vy = nextVy;
      s.landed = true;
    } else {
      s.x = nextX;
      s.y = nextY;
      s.vx = nextVx;
      s.vy = nextVy;
    }

    if (s.trail.length < 400) {
      s.trail.push({ x: Number(s.x.toFixed(3)), y: Number(s.y.toFixed(3)) });
    }
    this.recorder.recordPoint({
      t: Number(s.time.toFixed(3)),
      x: Number(s.x.toFixed(3)),
      y: Number(s.y.toFixed(3)),
      vy: Number(s.vy.toFixed(3)),
    });
  }

  getResults(): ProjectileResults {
    const p = this.parameters;
    const s = this.state;
    const rad = (p.launchAngleDeg * Math.PI) / 180;
    const v0y = p.initialSpeed * Math.sin(rad);
    const v0x = p.initialSpeed * Math.cos(rad);
    const idealFlight = (v0y + Math.sqrt(Math.max(0, v0y * v0y + 2 * p.gravity * p.initialHeight))) / p.gravity;
    const idealRange = v0x * idealFlight;
    const idealMaxH = p.initialHeight + (v0y * v0y) / (2 * p.gravity);

    return {
      time: Number(s.time.toFixed(3)),
      x: Number(s.x.toFixed(3)),
      y: Number(s.y.toFixed(3)),
      vx: Number(s.vx.toFixed(3)),
      vy: Number(s.vy.toFixed(3)),
      speed: Number(Math.hypot(s.vx, s.vy).toFixed(3)),
      maxHeight: Number((p.dragCoeff === 0 ? idealMaxH : s.maxHeight).toFixed(3)),
      range: Number((p.dragCoeff === 0 ? idealRange : s.x).toFixed(3)),
      flightDuration: Number((p.dragCoeff === 0 ? idealFlight : s.time).toFixed(3)),
      scored: s.scored,
    };
  }

  validate(): ValidationResult {
    const valid = this.parameters.initialSpeed >= 0 && this.parameters.gravity > 0;
    return {
      valid,
      issues: valid ? [] : [{ field: "initialSpeed", message: "Vận tốc đầu không âm và trọng lực dương.", severity: "error" }],
    };
  }
}

/* ============================================================================
 * PHY35 — Ohm's Law & Circuit Simulation (I = U / R, P = U * I)
 * ==========================================================================*/
export interface OhmParameters extends Record<string, number | string | boolean> {
  voltage: number; // V (0 - 36)
  resistance: number; // Ohm (1 - 100)
  circuitMode: "single" | "series" | "parallel";
  resistance2: number; // Ohm for series/parallel exploration
}

export interface OhmState extends Record<string, unknown> {
  time: number;
  electronPhase: number;
  energyDissipated: number; // Joules
}

export interface OhmResults extends Record<string, number | string | boolean> {
  voltage: number;
  equivalentResistance: number;
  current: number;
  power: number;
  energyDissipated: number;
  bulbBrightnessPct: number;
}

export class OhmLawEngine extends BaseSimulationEngine<OhmParameters, OhmState, OhmResults> {
  constructor(initial?: Partial<OhmParameters>) {
    super("PHY35", {
      voltage: 12,
      resistance: 6,
      circuitMode: "single",
      resistance2: 6,
      ...initial,
    });
  }

  protected createInitialState(): OhmState {
    return { time: 0, electronPhase: 0, energyDissipated: 0 };
  }

  private getEquivalentResistance(): number {
    const { resistance, resistance2, circuitMode } = this.parameters;
    if (circuitMode === "series") return resistance + resistance2;
    if (circuitMode === "parallel") return (resistance * resistance2) / (resistance + resistance2);
    return resistance;
  }

  protected computeStep(dt: number): void {
    const rEq = this.getEquivalentResistance();
    const current = rEq > 0 ? this.parameters.voltage / rEq : 0;
    const power = this.parameters.voltage * current;
    this.state.time += dt;
    this.state.electronPhase = (this.state.electronPhase + current * dt * 0.4) % 1;
    this.state.energyDissipated += power * dt;
    this.recorder.recordPoint({
      t: Number(this.state.time.toFixed(3)),
      I: Number(current.toFixed(3)),
      P: Number(power.toFixed(3)),
      E: Number(this.state.energyDissipated.toFixed(3)),
    });
  }

  getResults(): OhmResults {
    const rEq = this.getEquivalentResistance();
    const current = rEq > 0 ? this.parameters.voltage / rEq : 0;
    const power = this.parameters.voltage * current;
    const brightness = Math.min(100, Math.round((power / 48) * 100));
    return {
      voltage: Number(this.parameters.voltage.toFixed(2)),
      equivalentResistance: Number(rEq.toFixed(3)),
      current: Number(current.toFixed(3)),
      power: Number(power.toFixed(3)),
      energyDissipated: Number(this.state.energyDissipated.toFixed(3)),
      bulbBrightnessPct: brightness,
    };
  }

  validate(): ValidationResult {
    const valid = this.parameters.resistance > 0 && this.parameters.resistance2 > 0 && this.parameters.voltage >= 0;
    return {
      valid,
      issues: valid ? [] : [{ field: "resistance", message: "Điện trở phải lớn hơn 0 Ω và điện áp không âm.", severity: "error" }],
    };
  }
}

export { PARAMETRIC_PHYSICS_MODELS, evaluateParametricPhysics } from "./parametric";
export type { ParametricPhysicsSpec } from "./parametric";
export {
  BRIDGE_MATERIALS,
  FILTER_LAYERS,
  ARCHIMEDES_MATERIALS,
  ARCHIMEDES_FLUIDS,
  evaluateStemBridge,
  evaluateWaterRocket,
  evaluateStemFiltration,
  evaluateSolarWindTurbine,
  evaluateElasticRacer,
  evaluateSmartGreenhouse,
  evaluateOpticalInstrument,
  evaluateThermistorAlarm,
  evaluateBuoyancyCrane,
  evaluateLeverWorkbench,
} from "./stem-kits";
export type {
  BridgeMaterialKey,
  StemBridgeParams,
  StemBridgeResult,
  NoseConeShape,
  WaterRocketParams,
  WaterRocketResult,
  FilterLayerId,
  StemFiltrationParams,
  StemFiltrationResult,
  StemWindTurbineParams,
  StemWindTurbineResult,
  ElasticRacerParams,
  ElasticRacerResult,
  SpectrumMode,
  SmartGreenhouseParams,
  SmartGreenhouseResult,
  OpticalMode,
  OpticalInstrumentParams,
  OpticalInstrumentResult,
  ThermistorAlarmParams,
  ThermistorAlarmResult,
  ArchimedesObjectMaterial,
  ArchimedesFluidType,
  BuoyancyCraneParams,
  BuoyancyCraneResult,
  LeverWorkbenchParams,
  LeverWorkbenchResult,
} from "./stem-kits";

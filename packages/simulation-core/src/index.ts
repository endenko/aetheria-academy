import type {
  ExperimentData,
  ExperimentSnapshot,
  SimulationCatalogEntry,
  SimulationEngine,
  ValidationResult,
} from "@aetheria/shared-types";

export class FixedTimestepRunner {
  private accumulator = 0;
  private readonly fixedDt: number;
  private readonly maxSubSteps: number;

  constructor(fixedDt = 1 / 120, maxSubSteps = 8) {
    this.fixedDt = fixedDt;
    this.maxSubSteps = maxSubSteps;
  }

  advance(realDeltaSeconds: number, speedMultiplier: number, onStep: (dt: number) => void): number {
    const clampedReal = Math.min(Math.max(realDeltaSeconds, 0), 0.1);
    this.accumulator += clampedReal * Math.max(0.05, Math.min(speedMultiplier, 4));
    let steps = 0;
    while (this.accumulator >= this.fixedDt && steps < this.maxSubSteps) {
      onStep(this.fixedDt);
      this.accumulator -= this.fixedDt;
      steps++;
    }
    if (steps === this.maxSubSteps) {
      this.accumulator = 0;
    }
    return steps;
  }

  reset(): void {
    this.accumulator = 0;
  }
}

export class ExperimentRecorder<
  TParameters extends Record<string, number | string | boolean>,
  TState extends Record<string, unknown>,
  TResults extends Record<string, number | string | boolean>
> {
  private snapshots: Array<ExperimentSnapshot<TParameters, TState, TResults>> = [];
  private timeSeries: Array<Record<string, number>> = [];
  private readonly maxPoints: number;

  constructor(maxPoints = 600) {
    this.maxPoints = maxPoints;
  }

  recordPoint(point: Record<string, number>): void {
    this.timeSeries.push(point);
    if (this.timeSeries.length > this.maxPoints) {
      this.timeSeries.shift();
    }
  }

  captureSnapshot(
    simTime: number,
    parameters: TParameters,
    state: TState,
    results: TResults,
    label?: string
  ): ExperimentSnapshot<TParameters, TState, TResults> {
    const snapshot: ExperimentSnapshot<TParameters, TState, TResults> = {
      id: `snap-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      simTime: Number(simTime.toFixed(4)),
      label,
      parameters: { ...parameters },
      state: structuredClone(state),
      results: { ...results },
    };
    this.snapshots.push(snapshot);
    return snapshot;
  }

  getSnapshots(): Array<ExperimentSnapshot<TParameters, TState, TResults>> {
    return [...this.snapshots];
  }

  getTimeSeries(): Array<Record<string, number>> {
    return [...this.timeSeries];
  }

  clear(): void {
    this.snapshots = [];
    this.timeSeries = [];
  }

  exportCSV(): string {
    if (this.timeSeries.length === 0) return "";
    const headers = Object.keys(this.timeSeries[0]);
    const rows = this.timeSeries.map((pt) =>
      headers.map((h) => (pt[h] !== undefined ? String(pt[h]) : "")).join(",")
    );
    return [headers.join(","), ...rows].join("\n");
  }
}

export abstract class BaseSimulationEngine<
  TParameters extends Record<string, number | string | boolean>,
  TState extends Record<string, unknown>,
  TResults extends Record<string, number | string | boolean>
> implements SimulationEngine<TParameters, TState, TResults>
{
  protected parameters: TParameters;
  protected initialParameters: TParameters;
  protected state: TState;
  protected running = false;
  protected recorder = new ExperimentRecorder<TParameters, TState, TResults>();
  public readonly simulationId: string;

  constructor(simulationId: string, defaultParameters: TParameters) {
    this.simulationId = simulationId;
    this.parameters = { ...defaultParameters };
    this.initialParameters = { ...defaultParameters };
    this.state = this.createInitialState(defaultParameters);
  }

  protected abstract createInitialState(parameters: TParameters): TState;
  protected abstract computeStep(deltaTime: number): void;
  public abstract getResults(): TResults;
  public abstract validate(): ValidationResult;

  initialize(parameters: TParameters): void {
    this.parameters = { ...parameters };
    this.initialParameters = { ...parameters };
    this.state = this.createInitialState(parameters);
    this.recorder.clear();
  }

  start(): void {
    this.running = true;
  }

  pause(): void {
    this.running = false;
  }

  isRunning(): boolean {
    return this.running;
  }

  reset(): void {
    this.running = false;
    this.state = this.createInitialState(this.parameters);
    this.recorder.clear();
  }

  step(deltaTime: number): void {
    if (!Number.isFinite(deltaTime) || deltaTime <= 0) return;
    this.computeStep(deltaTime);
  }

  updateParameters(partial: Partial<TParameters>): void {
    this.parameters = { ...this.parameters, ...partial };
  }

  getParameters(): TParameters {
    return { ...this.parameters };
  }

  getState(): TState {
    return structuredClone(this.state);
  }

  getRecorder(): ExperimentRecorder<TParameters, TState, TResults> {
    return this.recorder;
  }

  exportExperiment(
    meta?: Partial<ExperimentData<TParameters, TState, TResults>>
  ): ExperimentData<TParameters, TState, TResults> {
    return {
      id: meta?.id || `exp-${Date.now()}`,
      name: meta?.name || `Thí nghiệm ${this.simulationId}`,
      simulationId: this.simulationId,
      subject: meta?.subject || "physics",
      lessonSlug: meta?.lessonSlug,
      createdAt: meta?.createdAt || new Date().toISOString(),
      hypothesis: meta?.hypothesis,
      conclusion: meta?.conclusion,
      studentExplanation: meta?.studentExplanation,
      initialParameters: { ...this.initialParameters },
      finalParameters: { ...this.parameters },
      results: this.getResults(),
      snapshots: this.recorder.getSnapshots(),
      timeSeries: this.recorder.getTimeSeries(),
      relatedFormulas: meta?.relatedFormulas || [],
    };
  }

  importExperiment(data: ExperimentData<TParameters, TState, TResults>): void {
    this.initialize(data.finalParameters);
  }

  dispose(): void {
    this.running = false;
    this.recorder.clear();
  }
}

export function convertUnit(
  value: number,
  fromFactorToSI: number,
  toFactorToSI: number,
  fromOffset = 0,
  toOffset = 0
): number {
  const siValue = value * fromFactorToSI + fromOffset;
  return (siValue - toOffset) / toFactorToSI;
}

export function formatScientific(value: number, digits = 3): string {
  if (!Number.isFinite(value)) return "Không xác định";
  if (value === 0) return "0";
  const abs = Math.abs(value);
  if (abs >= 1e5 || abs < 1e-3) {
    return value.toExponential(digits);
  }
  return Number(value.toFixed(digits)).toString();
}

export { SIMULATION_CATALOG, getSimulationBySlug, getSimulationsBySubject, getMvpSimulations, getCatalogStats } from "./catalog";

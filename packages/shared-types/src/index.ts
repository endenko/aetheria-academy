export type SubjectId =
  | "physics"
  | "chemistry"
  | "mathematics"
  | "biology"
  | "astronomy"
  | "natural-science";

export type GradeLevel = 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type UserRole = "student" | "teacher" | "admin" | "guest";

export type ContentStatus = "verified" | "implemented" | "draft" | "planned";

export type LearningMode =
  | "guided"
  | "sandbox"
  | "prediction"
  | "challenge"
  | "comparison"
  | "story"
  | "exam"
  | "teacher";

export type CharacterId =
  | "aurelius"
  | "rosalie"
  | "fibonaccius"
  | "flora"
  | "lumi";

export type CharacterAnimationState =
  | "Idle"
  | "Blink"
  | "Thinking"
  | "Explaining"
  | "Pointing"
  | "Reading"
  | "Writing"
  | "Surprised"
  | "Happy"
  | "Confused"
  | "Celebrating"
  | "Encouraging"
  | "Sleeping"
  | "Flying"
  | "Discovering";

export interface ValidationIssue {
  field: string;
  message: string;
  severity: "error" | "warning";
}

export interface ValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

export interface ExperimentSnapshot<
  TParameters = Record<string, number | string | boolean>,
  TState = Record<string, unknown>,
  TResults = Record<string, number | string | boolean>
> {
  id: string;
  timestamp: number;
  simTime: number;
  label?: string;
  parameters: TParameters;
  state: TState;
  results: TResults;
}

export interface ExperimentData<
  TParameters = Record<string, number | string | boolean>,
  TState = Record<string, unknown>,
  TResults = Record<string, number | string | boolean>
> {
  id: string;
  name: string;
  simulationId: string;
  subject: SubjectId;
  lessonSlug?: string;
  createdAt: string;
  hypothesis?: string;
  conclusion?: string;
  studentExplanation?: string;
  initialParameters: TParameters;
  finalParameters: TParameters;
  results: TResults;
  snapshots: Array<ExperimentSnapshot<TParameters, TState, TResults>>;
  timeSeries: Array<Record<string, number>>;
  relatedFormulas?: string[];
}

export interface SimulationEngine<TParameters, TState, TResults> {
  initialize(parameters: TParameters): void;
  start(): void;
  pause(): void;
  reset(): void;
  step(deltaTime: number): void;
  updateParameters(parameters: Partial<TParameters>): void;
  getState(): TState;
  getResults(): TResults;
  validate(): ValidationResult;
  exportExperiment(meta?: Partial<ExperimentData<TParameters, TState, TResults>>): ExperimentData<TParameters, TState, TResults>;
  importExperiment(data: ExperimentData<TParameters, TState, TResults>): void;
  dispose(): void;
}

export interface SimulationParameterSpec {
  key: string;
  labelVi: string;
  symbol: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  descriptionVi: string;
  convertibleUnits?: Array<{ unit: string; factorToSI: number; offsetToSI?: number }>;
}

export interface SimulationCatalogEntry {
  id: string;
  slug: string;
  titleVi: string;
  shortTitleVi: string;
  subject: SubjectId;
  grades: GradeLevel[];
  mainInteractionVi: string;
  descriptionVi: string;
  status: ContentStatus;
  mvpPriority?: number;
  engineType:
    | "newton-1"
    | "newton-2"
    | "newton-3"
    | "free-fall"
    | "pendulum"
    | "projectile"
    | "ohm-law"
    | "periodic-table"
    | "ph-scale"
    | "equation-balancer"
    | "quadratic-graph"
    | "pythagoras"
    | "chemistry-lab"
    | "molecule-builder"
    | "geometry-3d"
    | "biology-model"
    | "astronomy-3d"
    | "physics-parametric"
    | "chemistry-parametric"
    | "math-parametric";
  formulaSlugs: string[];
  conceptIds: string[];
  guideCharacter: CharacterId;
  predictionQuestion?: {
    promptVi: string;
    options: string[];
    correctIndex: number;
    explanationVi: string;
  };
  challenge?: {
    promptVi: string;
    targetDescriptionVi: string;
    targetMetric: string;
    targetValue: number;
    tolerance: number;
    hintVi: string;
    xpReward: number;
  };
}

export interface FormulaVariable {
  symbol: string;
  latex: string;
  nameVi: string;
  unit: string;
  defaultValue: number;
  min: number;
  max: number;
  step: number;
  descriptionVi: string;
  mustBePositive?: boolean;
  nonZero?: boolean;
  convertibleUnits?: Array<{ unit: string; factorToSI: number; offsetToSI?: number }>;
}

export interface FormulaRearrangement {
  solveFor: string;
  latex: string;
  expression: string;
  explanationVi: string;
  conditionVi?: string;
}

export interface FormulaDefinition {
  id: string;
  slug: string;
  nameVi: string;
  subject: SubjectId;
  grades: GradeLevel[];
  chapterVi: string;
  topicVi: string;
  latex: string;
  expression: string;
  primaryOutput: string;
  variables: FormulaVariable[];
  rearrangements: FormulaRearrangement[];
  explanationVi: string;
  realLifeApplicationVi: string;
  commonMisconceptionsVi: string[];
  workedExampleVi: {
    statement: string;
    given: Record<string, number>;
    steps: string[];
    answer: string;
  };
  linkedSimulationSlug?: string;
  supportsFormulaToWorld?: boolean;
  worldArchetype?:
    | "kinematics-road"
    | "newton-cart"
    | "free-fall"
    | "pendulum"
    | "circuit"
    | "parabola"
    | "orbit"
    | "energy-ramp"
    | "gas-piston"
    | "wave-string";
}

export interface LessonSection {
  id: string;
  stage:
    | "observe"
    | "predict"
    | "experiment"
    | "analyze"
    | "explain"
    | "apply"
    | "review";
  titleVi: string;
  contentVi: string;
  calloutVi?: string;
  formulaLatex?: string;
  characterDialogue?: {
    character: CharacterId;
    state: CharacterAnimationState;
    textVi: string;
  };
}

export interface LessonDefinition {
  id: string;
  slug: string;
  titleVi: string;
  subject: SubjectId;
  grade: GradeLevel;
  chapterSlug: string;
  chapterTitleVi: string;
  durationMinutes: number;
  status: ContentStatus;
  curriculumNoteVi: string;
  objectivesVi: string[];
  prerequisitesVi: string[];
  simulationSlug: string;
  formulaSlugs: string[];
  guideCharacter: CharacterId;
  sections: LessonSection[];
  quizId: string;
}

export interface ScientistProfile {
  id: string;
  slug: string;
  name: string;
  lifespan: string;
  eraId: string;
  eraLabelVi: string;
  nationalityVi: string;
  fields: SubjectId[];
  summaryVi: string;
  biographyVi: string;
  scientificContextVi: string;
  mainDiscoveriesVi: string[];
  relatedFormulaSlugs: string[];
  relatedSimulationSlugs: string[];
  mythsAndCorrections: Array<{ mythVi: string; factVi: string }>;
  sources: string[];
  narratorCharacter: CharacterId;
  accentColor: string;
}

export interface ConceptNode {
  id: string;
  titleVi: string;
  subject: SubjectId;
  grade: GradeLevel;
  summaryVi: string;
  lessonSlug?: string;
  simulationSlug?: string;
  formulaSlug?: string;
  relatedIds: string[];
}

export type QuestionType =
  | "multiple_choice"
  | "multiple_select"
  | "true_false"
  | "numeric_input"
  | "formula_completion"
  | "drag_drop"
  | "matching"
  | "graph_interpretation"
  | "diagram_labeling"
  | "simulation_based"
  | "prediction"
  | "short_explanation"
  | "experiment_challenge"
  | "error_identification"
  | "step_by_step";

export type DifficultyLevel =
  | "nhan_biet"
  | "thong_hieu"
  | "van_dung"
  | "van_dung_cao";

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  difficulty: DifficultyLevel;
  subject: SubjectId;
  grade: GradeLevel;
  promptVi: string;
  formulaLatex?: string;
  options?: string[];
  correctIndex?: number;
  correctIndices?: number[];
  correctBoolean?: boolean;
  numericAnswer?: number;
  numericTolerance?: number;
  numericUnit?: string;
  expectedKeywords?: string[];
  matchingPairs?: Array<{ left: string; right: string }>;
  dragItems?: string[];
  correctOrder?: string[];
  simulationSlug?: string;
  simulationTarget?: {
    parameterKey: string;
    expectedValue: number;
    tolerance: number;
  };
  explanationVi: string;
  misconceptionTag?: string;
  xpValue: number;
}

export interface QuizDefinition {
  id: string;
  titleVi: string;
  subject: SubjectId;
  grade: GradeLevel;
  lessonSlug?: string;
  timeLimitMinutes: number;
  questions: QuizQuestion[];
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  grade: GradeLevel;
  favoriteSubjects: SubjectId[];
  learningGoalVi: string;
  xp: number;
  level: number;
  streakDays: number;
  completedLessons: string[];
  completedSimulations: string[];
  unlockedAchievements: string[];
  unlockedRoomItems: string[];
  equippedRoomItems: Record<string, string>;
  preferences: {
    reducedMotion: boolean;
    lowPerformanceMode: boolean;
    highContrast: boolean;
    fontScale: number;
    soundEffects: boolean;
  };
  createdAt: string;
}

export interface TutorContext {
  grade: GradeLevel;
  subject: SubjectId;
  lesson?: string;
  simulationSlug?: string;
  parameters?: Record<string, number | string | boolean>;
  results?: Record<string, number | string | boolean>;
  learningMode?: LearningMode;
}

export interface TutorMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  verifiedCalculations?: Array<{ label: string; value: string }>;
  suggestedLessons?: Array<{ slug: string; titleVi: string }>;
  sources?: string[];
}

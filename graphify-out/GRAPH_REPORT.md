# Graph Report - TruongDoanTruongNhom  (2027-01-03)

## Corpus Check
- 224 files · ~229,652 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: .csv 8, (none) 4, .example 1)

## Summary
- 1553 nodes · 2910 edges · 142 communities (94 shown, 48 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `75e86e28`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- validation/src/index.ts
- ExploreVisualizers.tsx
- main.py
- scripts
- physics-engine/src/index.ts
- FixedTimestepRunner
- acceptance.test.ts
- BaseSimulationEngine
- compilerOptions
- FormulaBattlePage
- engines.test.ts
- simulation-core/src/index.ts
- curriculum-lessons.ts
- project.yml
- QuickSearchModal.tsx
- web/package.json
- comprehensive-science.test.ts
- Home.md
- dependencies
- simulation-core/src/index.ts
- assessment-engine/src/index.ts
- SettingsPage
- ui/package.json
- formula-engine/src/index.ts
- Định luật I Newton – Quán tính
- shared-types/src/index.ts
- TeacherDashboardPage
- Định luật II Newton
- paths
- steps
- media.ts
- NewtonThirdLawEngine
- Bảng theo dõi 72 bước — Aetheria Academy
- mathematics-engine/package.json
- Cân bằng phương trình hóa học
- MultimediaStudio.tsx
- next
- astronomy-engine/package.json
- biology-engine/package.json
- chemistry-engine/package.json
- formula-engine/package.json
- physics-engine/package.json
- PendulumEngine
- SimulationEngine
- layout.tsx
- animation-engine/package.json
- assessment-engine/package.json
- educational-content/package.json
- simulation-core/package.json
- validation/package.json
- eslint.config.mjs
- chemistry-engine/src/index.ts
- NewtonSecondLawEngine
- ExperimentsPage
- FreeFallEngine
- stem-kits.ts
- scripts
- design-system/package.json
- shared-types/package.json
- Aetheria Academy – Học viện Khoa học Kỳ diệu
- AGENTS.md — Aetheria Academy
- @aetheria/animation-engine@*
- educational-content/src/index.ts
- TeacherAssignmentsPage
- ui/src/index.ts
- ClassroomsPage
- Định lý Pythagoras
- Cấu tạo tế bào.md
- Phase 22 — Nâng Cấp Máy Vẽ Đồ Thị, Bảng Tuần Hoàn 118 Nguyên Tố & Trợ Lý Lumi AI Trực Quan
- ExperimentRecorder
- OhmLawEngine
- PresentationPage
- Hệ thống Thiết kế — Aetheria Academy
- .recordPoint
- SubjectId
- ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ
- biology-engine/src/index.ts
- PeriodicTableSim
- auth.ts
- PhysicsSimulations.tsx
- @aetheria/formula-engine@*
- @aetheria/validation@*
- @aetheria/shared-types@*
- UniversalSimulationWorkspace
- db.ts
- lucide-react@^0.487.0
- NotebookPage
- ValidationResult
- three@^0.175.0
- zustand@^5.0.3
- postcss.config.mjs
- animation_system.md
- architecture.md
- authentication.md
- chemistry_engine.md
- coding_conventions.md
- StemWorkshopStudio.tsx
- curriculum_mapping.md
- database_schema.md
- deployment.md
- design_system.md
- educational_content.md
- gamification.md
- known_issues.md
- mathematics_engine.md
- physics_engine.md
- project_overview.md
- simulation_registry.md
- testing_strategy.md
- TeacherStudentsPage
- InteractiveFormulaPlayground.tsx
- SubjectCatalogView.tsx
- vercel.json
- NewtonFirstLawEngine
- Định luật II Newton.md
- ref_lucide_react
- Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)
- comprehensive-science.test.ts
- evaluateEquationBalance
- ChemistrySimulations.tsx
- acceptance.test.ts
- physics-engine/src/parametric.ts
- AdminContentPage
- System-Architecture.md
- react
- Rơi tự do
- evaluateBuoyancyCrane
- Thang pH và Chất chỉ thị màu
- ExamPrepStudio
- Phase-19-Interactive-Explore-Modes-Visual-Upgrade.md
- @aetheria/chemistry-engine@*
- OnboardingPage
- @aetheria/design-system@*
- @aetheria/physics-engine@*
- @aetheria/ui@*
- katex@^0.16.21
- mathjs@^14.2.1
- Character-Animation-System.md
- Database-Schema.md

## God Nodes (most connected - your core abstractions)
1. `react` - 73 edges
2. `next` - 62 edges
3. `SubjectId` - 39 edges
4. `BaseSimulationEngine` - 28 edges
5. `GradeLevel` - 25 edges
6. `Định luật II Newton` - 18 edges
7. `FixedTimestepRunner` - 17 edges
8. `StemWorkshopStudio()` - 16 edges
9. `compilerOptions` - 16 edges
10. `SimulationEngine` - 15 edges

## Surprising Connections (you probably didn't know these)
- `1. Máy Vẽ Đồ Thị Đa Hàm & Giải Tích (`/graphing` & `MAT09`)` --references--> `QuadraticGraphSim()`  [INFERRED]
  docs/Aetheria-Vault/18-Development-Logs/Phase-22-Graphing-Calculus-Periodic-And-Tutor-Visuals.md → apps/web/src/components/simulations/MathBioAstroSimulations.tsx
- `2. Giao Diện Mới & Tích Hợp Sâu Toàn Học Viện` --references--> `ContextMediaShowcase()`  [INFERRED]
  docs/Aetheria-Vault/18-Development-Logs/Phase-20-Multimedia-Observatory-And-Datasets.md → apps/web/src/components/media/MultimediaStudio.tsx
- `Current Phase` --references--> `QuadraticGraphSim()`  [INFERRED]
  .serena/memories/current_phase.md → apps/web/src/components/simulations/MathBioAstroSimulations.tsx
- `Phase 05 — Universal Simulation & Formula Engine` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/00-Project/72-Step-Checklist.md → packages/simulation-core/src/index.ts
- `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/09-Simulation-Engine/Universal-Simulation-Architecture.md → packages/simulation-core/src/index.ts

## Import Cycles
- 2-file cycle: `packages/physics-engine/src/index.ts -> packages/physics-engine/src/stem-kits.ts -> packages/physics-engine/src/index.ts`

## Communities (142 total, 48 thin omitted)

### Community 0 - "validation/src/index.ts"
Cohesion: 0.06
Nodes (15): POST(), QuizDetailPage(), getQuizById(), gradeQuiz(), TutorContext, assignmentCreateSchema, classroomCreateSchema, contentAdminSchema (+7 more)

### Community 1 - "ExploreVisualizers.tsx"
Cohesion: 0.14
Nodes (13): CASE_KATEX, EraInstrumentSvg(), HistoricalInstrumentStage(), HistoricalInstrumentStageProps, REVERSE_KATEX, ReverseTargetGauge(), ReverseTargetGaugeProps, ScienceDetectiveChamberProps (+5 more)

### Community 2 - "main.py"
Cohesion: 0.11
Nodes (19): api_free_fall(), api_newton2(), api_pendulum(), api_projectile(), api_quadratic(), FreeFallRequest, health(), Newton2Request (+11 more)

### Community 3 - "scripts"
Cohesion: 0.06
Nodes (31): description, devDependencies, @playwright/test@^1.52.0, @types/node@^22.14.0, typescript@^5.8.2, vitest@^3.1.1, engines, node (+23 more)

### Community 4 - "physics-engine/src/index.ts"
Cohesion: 0.08
Nodes (23): CartKinematics, FallBodyState, FreeFallParameters, FreeFallResults, FreeFallState, Newton1Parameters, Newton1Results, Newton1State (+15 more)

### Community 5 - "FixedTimestepRunner"
Cohesion: 0.17
Nodes (7): ProjectileSim(), Phase 05 — Universal Simulation & Formula Engine, ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất, Bối cảnh, Hệ quả, Quyết định, FixedTimestepRunner

### Community 6 - "acceptance.test.ts"
Cohesion: 0.25
Nodes (12): PhScaleSim(), handlePhChange(), generateLumiReply(), computeMoonPhase(), computeMendelianPunnett(), calculateMolarMass(), CHEMICAL_EQUATIONS, evaluatePhState() (+4 more)

### Community 8 - "compilerOptions"
Cohesion: 0.07
Nodes (30): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+22 more)

### Community 9 - "FormulaBattlePage"
Cohesion: 0.29
Nodes (6): BATTLE_ROUNDS, BattleRound, buildArcPoints(), calcMaxHeight(), FormulaBattlePage(), pointAtFraction()

### Community 10 - "engines.test.ts"
Cohesion: 0.12
Nodes (10): AchievementsPage(), StudentDashboardPage(), ProfilePage(), SUBJECT_META, ACADEMY_LEVELS, ACHIEVEMENTS, computeLevelFromXp(), DAILY_DISCOVERY_QUESTIONS (+2 more)

### Community 11 - "simulation-core/src/index.ts"
Cohesion: 0.19
Nodes (8): AdminSimulationsPage(), SimulationDetailPage(), SimulationCatalogEntry, getCatalogStats(), getMvpSimulations(), getSimulationBySlug(), getSimulationsBySubject(), SIMULATION_CATALOG

### Community 12 - "curriculum-lessons.ts"
Cohesion: 0.25
Nodes (8): clampGrade(), CURRICULUM_EXTRA_LESSONS, CurriculumSeed, SEEDS, SUBJECT_GUIDE, SUBJECT_QUIZ, TRACKS, LessonDefinition

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "QuickSearchModal.tsx"
Cohesion: 0.22
Nodes (7): AppShell(), EXPLORE_LINKS, PRIMARY_NAV, QuickSearchModal(), SearchHit, SearchKind, UserProfile

### Community 15 - "web/package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.24.0, eslint-config-next@^15.2.4, tailwindcss@^4.1.3, @tailwindcss/postcss@^4.1.3, @types/katex@^0.16.7, @types/node@^22.14.0, @types/react@^19.0.12 (+16 more)

### Community 16 - "comprehensive-science.test.ts"
Cohesion: 0.17
Nodes (11): StemWorkshopStudio(), 1. Xưởng Thực Hành STEM Chế Tạo & Kiểm Thử (`/explore/stem-workshop`), 1. Bổ sung 4 Bộ Kit STEM Mới (Tổng cộng 8 Bộ Kit trong `/explore/stem-workshop`), evaluateElasticRacer(), evaluateOpticalInstrument(), evaluateSmartGreenhouse(), evaluateSolarWindTurbine(), evaluateStemBridge() (+3 more)

### Community 17 - "Home.md"
Cohesion: 0.09
Nodes (12): Giao diện API & Next.js Route Handlers, Bảng tuần hoàn 118 nguyên tố hóa học, Trò chơi hóa & Phòng học Cá nhân, Kiến trúc Trợ lý Học tập Lumi AI, Chiến lược Kiểm thử & Xác thực Khoa học, Triển khai, CI/CD, Sao lưu & Khôi phục, Chu trình Sư phạm 7 Bước, Nhật ký Phát triển — Phase 01: Foundation & Knowledge Management (+4 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @aetheria/assessment-engine@*, @aetheria/astronomy-engine@*, @aetheria/biology-engine@*, @aetheria/educational-content@*, @aetheria/mathematics-engine@*, clsx@^2.1.1, next@^15.2.4 (+14 more)

### Community 19 - "simulation-core/src/index.ts"
Cohesion: 0.18
Nodes (10): ASTRONOMY_CATALOG, ASTRONOMY_SPECS, BIOLOGY_CATALOG, BIOLOGY_SPECS, CHEMISTRY_CATALOG, EXTRA_CHEMISTRY_SPECS, EXTRA_MATH_SPECS, EXTRA_PHYSICS_SPECS (+2 more)

### Community 20 - "assessment-engine/src/index.ts"
Cohesion: 0.12
Nodes (17): DIFF_LABELS, PracticePage(), checkOne(), DIFF_LABELS, ASSIGNMENT_PRESETS, ExamTrack, LEARNING_MODES, GradedQuestionResult (+9 more)

### Community 22 - "SettingsPage"
Cohesion: 1.00
Nodes (3): SettingsPage(), applyPrefsToDocument(), save()

### Community 23 - "ui/package.json"
Cohesion: 0.13
Nodes (20): dependencies, @aetheria/animation-engine@*, @aetheria/design-system@*, @aetheria/shared-types@*, clsx@^2.1.1, katex@^0.16.21, lucide-react@^0.487.0, tailwind-merge@^3.2.0 (+12 more)

### Community 24 - "formula-engine/src/index.ts"
Cohesion: 0.15
Nodes (12): ARCHETYPE_HINTS, FormulaToWorldPage(), SAMPLE_FORMULAS, FormulasPage(), FormulaDetailPage(), FormulaEvaluationResult, getFormulaBySlug(), math (+4 more)

### Community 25 - "Định luật I Newton – Quán tính"
Cohesion: 0.22
Nodes (7): Công thức, Kiến thức liên quan, Mô hình mô phỏng, Mục tiêu học tập, Định luật I Newton – Quán tính, 2. Hoàn thiện Giải thích Cắt Lớp trên Vật lý, Hóa học & Dashboard, Phase 15 — Nâng cấp Toàn diện 8 Bộ Kit Thực Hành STEM & Cắt Lớp Trực Quan

### Community 26 - "shared-types/src/index.ts"
Cohesion: 0.11
Nodes (14): AcademyMapPage(), BuildingMiniIcon(), BUILDINGS, PROMPTS_BY_SUBJECT, ConceptNode, DifficultyLevel, LearningMode, LessonSection (+6 more)

### Community 27 - "TeacherDashboardPage"
Cohesion: 0.50
Nodes (3): TeacherDashboardPage(), createClassroom(), load()

### Community 28 - "Định luật II Newton"
Cohesion: 0.11
Nodes (18): Biến đầu ra, Biến đầu vào, Bài tập vận dụng, Câu hỏi dự đoán, Công thức, Giải thích lý thuyết, Hoạt ảnh, Kiến thức liên quan (+10 more)

### Community 29 - "paths"
Cohesion: 0.12
Nodes (17): compilerOptions, paths, plugins, @aetheria/animation-engine, @aetheria/assessment-engine, @aetheria/astronomy-engine, @aetheria/biology-engine, @aetheria/chemistry-engine (+9 more)

### Community 30 - "steps"
Cohesion: 0.12
Nodes (16): jobs, verify, name, on, pull_request, push, branches, branches (+8 more)

### Community 31 - "media.ts"
Cohesion: 0.19
Nodes (11): SUBJECT_TABS, ContextualMediaBundle, EXPERIMENT_DATASETS, ExperimentDataset, OFFLINE_LAB_VIDEOS, OfflineLabVideoClip, REAL_VISUAL_ASSETS, RealVisualAsset (+3 more)

### Community 33 - "Bảng theo dõi 72 bước — Aetheria Academy"
Cohesion: 0.15
Nodes (12): Bảng theo dõi 72 bước — Aetheria Academy (72/72 Đã hoàn thành & Kiểm chứng), Phase 01 — Project Foundation & Knowledge Management, Phase 02 — Design System & Art Direction, Phase 03 — Database & Authentication, Phase 04 — Educational Content Management, Phase 06 — Physics Laboratory, Phase 07 — Chemistry Laboratory, Phase 08 — Mathematics, Biology & Astronomy (+4 more)

### Community 34 - "mathematics-engine/package.json"
Cohesion: 0.19
Nodes (12): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, mathjs@^14.2.1, @aetheria/shared-types, @aetheria/simulation-core, mathjs, main (+4 more)

### Community 35 - "Cân bằng phương trình hóa học"
Cohesion: 0.50
Nodes (4): Cân bằng phương trình hóa học, Kiến thức liên quan, Kiểm thử tính đúng đắn, Nguyên lý bảo toàn nguyên tử

### Community 36 - "MultimediaStudio.tsx"
Cohesion: 0.24
Nodes (9): ContextMediaShowcase(), DatasetDownloadCard(), KIND_LABELS, OfflineVideoCard(), parseTimestampSec(), RealVisualAssetCard(), VisualLightboxModal(), YouTubeExperimentCard() (+1 more)

### Community 37 - "next"
Cohesion: 0.10
Nodes (8): Assignment, Classroom, Poll, FAQ_ITEMS, LEARNING_CYCLE, StudentRow, FORMULA_LIBRARY, next

### Community 38 - "astronomy-engine/package.json"
Cohesion: 0.22
Nodes (10): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, @aetheria/shared-types, @aetheria/simulation-core, main, name, private (+2 more)

### Community 39 - "biology-engine/package.json"
Cohesion: 0.22
Nodes (10): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, @aetheria/shared-types, @aetheria/simulation-core, main, name, private (+2 more)

### Community 40 - "chemistry-engine/package.json"
Cohesion: 0.22
Nodes (10): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, @aetheria/shared-types, @aetheria/simulation-core, main, name, private (+2 more)

### Community 41 - "formula-engine/package.json"
Cohesion: 0.22
Nodes (10): dependencies, @aetheria/shared-types@*, mathjs@^14.2.1, @aetheria/shared-types, mathjs, main, name, private (+2 more)

### Community 42 - "physics-engine/package.json"
Cohesion: 0.22
Nodes (10): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, @aetheria/shared-types, @aetheria/simulation-core, main, name, private (+2 more)

### Community 43 - "PendulumEngine"
Cohesion: 0.31
Nodes (3): HeroPendulumLab(), PendulumSim(), PendulumEngine

### Community 45 - "layout.tsx"
Cohesion: 0.22
Nodes (5): beVietnam, ibmMono, metadata, notoSerif, patrickHand

### Community 46 - "animation-engine/package.json"
Cohesion: 0.25
Nodes (8): dependencies, @aetheria/shared-types@*, @aetheria/shared-types, main, name, private, types, version

### Community 47 - "assessment-engine/package.json"
Cohesion: 0.25
Nodes (8): dependencies, @aetheria/shared-types@*, @aetheria/shared-types, main, name, private, types, version

### Community 48 - "educational-content/package.json"
Cohesion: 0.25
Nodes (8): dependencies, @aetheria/shared-types@*, @aetheria/shared-types, main, name, private, types, version

### Community 49 - "simulation-core/package.json"
Cohesion: 0.25
Nodes (8): dependencies, @aetheria/shared-types@*, @aetheria/shared-types, main, name, private, types, version

### Community 50 - "validation/package.json"
Cohesion: 0.25
Nodes (8): dependencies, zod@^3.24.2, zod, main, name, private, types, version

### Community 51 - "eslint.config.mjs"
Cohesion: 0.25
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 52 - "chemistry-engine/src/index.ts"
Cohesion: 0.10
Nodes (25): buildShellsAndConfig(), ChemicalElement, ElementCategory, getElementByNumber(), getElementBySymbol(), MatterState, PERIODIC_ELEMENTS, RAW_ELEMENTS (+17 more)

### Community 54 - "ExperimentsPage"
Cohesion: 0.67
Nodes (3): ExperimentsPage(), load(), remove()

### Community 56 - "stem-kits.ts"
Cohesion: 0.09
Nodes (21): STANDARD_GRAVITY, BuoyancyCraneParams, BuoyancyCraneResult, ElasticRacerParams, ElasticRacerResult, LeverWorkbenchParams, LeverWorkbenchResult, OpticalInstrumentParams (+13 more)

### Community 57 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, typecheck

### Community 58 - "design-system/package.json"
Cohesion: 0.33
Nodes (5): main, name, private, types, version

### Community 59 - "shared-types/package.json"
Cohesion: 0.33
Nodes (5): main, name, private, types, version

### Community 60 - "Aetheria Academy – Học viện Khoa học Kỳ diệu"
Cohesion: 0.33
Nodes (5): Aetheria Academy – Học viện Khoa học Kỳ diệu, Chạy cục bộ, Cấu trúc Monorepo, Kiểm thử & Xác thực khoa học, Điểm nhấn cốt lõi

### Community 61 - "AGENTS.md — Aetheria Academy"
Cohesion: 0.40
Nodes (4): AGENTS.md — Aetheria Academy, Architectural Rules, Development Tooling, Project Identity

### Community 62 - "@aetheria/animation-engine@*"
Cohesion: 0.33
Nodes (4): @aetheria/animation-engine@*, @aetheria/simulation-core@*, @aetheria/animation-engine, @aetheria/simulation-core

### Community 63 - "educational-content/src/index.ts"
Cohesion: 0.09
Nodes (19): ReverseSimulationPage(), FIELD_FILTERS, KnowledgeMapPage(), SUBJECT_LIST, SUBJECT_CHOICES, ScientistDetailPage(), CORE_ACHIEVEMENTS, CORE_SCIENTISTS (+11 more)

### Community 64 - "TeacherAssignmentsPage"
Cohesion: 0.67
Nodes (3): TeacherAssignmentsPage(), load(), submit()

### Community 65 - "ui/src/index.ts"
Cohesion: 0.08
Nodes (37): ForgotPasswordPage(), GeometryPage(), LoginPage(), RegisterPage(), MOOD_STATES, PROFESSOR_CARDS, exclude, extends (+29 more)

### Community 66 - "ClassroomsPage"
Cohesion: 0.83
Nodes (4): ClassroomsPage(), joinClass(), load(), vote()

### Community 67 - "Định lý Pythagoras"
Cohesion: 0.18
Nodes (9): Các yếu tố đặc trưng ($a \ne 0$), Hàm số bậc hai $y = ax^2 + bx + c$, Kiến thức liên quan, Kiểm thử tính đúng đắn, Công thức, Kiến thức liên quan, Kiểm thử tính đúng đắn, Mô hình mô phỏng (`MAT10`) (+1 more)

### Community 68 - "Cấu tạo tế bào.md"
Cohesion: 0.40
Nodes (3): Bào quan trọng tâm, Cấu tạo Tế bào Động vật & Thực vật, Ánh xạ Chương trình Giáo dục Phổ thông 2018

### Community 69 - "Phase 22 — Nâng Cấp Máy Vẽ Đồ Thị, Bảng Tuần Hoàn 118 Nguyên Tố & Trợ Lý Lumi AI Trực Quan"
Cohesion: 0.13
Nodes (11): TutorPage(), renderTutorVisual(), 1. Sân Khấu Hiện Tượng Động Trên Tất Cả 321+ Trang Công Thức (`/formulas/[slug]`), 2. Mở Rộng 15 Trạng Thái Chibi & Sinh Lý Học Chuyển Động, Liên Kết Liên Quan, Phase 21 — Sân Khấu Hiện Tượng Công Thức, 15 Biểu Cảm Chibi & Sinh Lý Chuyển Động, 1. Máy Vẽ Đồ Thị Đa Hàm & Giải Tích (`/graphing` & `MAT09`), 2. Bảng Tuần Hoàn 118 Nguyên Tố & Xưởng Phân Tử (`/periodic-table`, `/molecules`) (+3 more)

### Community 72 - "PresentationPage"
Cohesion: 0.29
Nodes (7): PresentationPage(), createPoll(), getRelCoords(), handleDrawDown(), handleDrawMove(), load(), toggleReveal()

### Community 73 - "Hệ thống Thiết kế — Aetheria Academy"
Cohesion: 0.50
Nodes (3): Bảng màu Học viện Cổ điển, Hệ thống Thiết kế — Aetheria Academy, Phông chữ tiếng Việt

### Community 75 - "SubjectId"
Cohesion: 0.12
Nodes (19): CampusBuilding, ContextMediaShowcaseProps, StoredClassroom, StoredContentEntry, StoredExperiment, StoredNote, AchievementBadgeSpec, ChapterDefinition (+11 more)

### Community 76 - "ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ"
Cohesion: 0.50
Nodes (3): ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ, Lợi ích, Quyết định

### Community 77 - "biology-engine/src/index.ts"
Cohesion: 0.15
Nodes (10): BiologyModelSim(), 1. Chi Tiết Hóa 135 Mô Phỏng Trong `UniversalSimulationWorkspace.tsx`, 2. Chi Tiết Hóa 321+ Công Thức Trong `InteractiveFormulaPlayground.tsx`, 3. Kiểm Chứng Hình Học, Sinh Học & Thiên Văn Trong `MathBioAstroSimulations.tsx`, Phase 17 — Làm Sâu Chi Tiết Toàn Bộ Công Thức, Mô Phỏng & Khái Niệm Liên Môn, BIOLOGY_MODELS, BiologyHotspot, BiologyModelSpec (+2 more)

### Community 78 - "PeriodicTableSim"
Cohesion: 0.47
Nodes (5): PeriodicTableSim(), getCellBg(), getQuantumBlock(), renderTile(), Current Phase

### Community 80 - "auth.ts"
Cohesion: 0.36
Nodes (6): getCurrentUser(), GUEST_PROFILE, SESSION_COOKIE, verifySessionToken(), readDb(), sanitizeUser()

### Community 81 - "PhysicsSimulations.tsx"
Cohesion: 0.28
Nodes (7): ParametricPhysicsDiagram(), ParametricPhysicsSim(), SimCallbacks, FALL_OBJECTS, FallObjectKey, PLANET_GRAVITIES, evaluateParametricPhysics()

### Community 85 - "UniversalSimulationWorkspace"
Cohesion: 0.33
Nodes (3): UniversalSimulationWorkspace(), awardXp(), checkMiniQuestion()

### Community 86 - "db.ts"
Cohesion: 0.13
Nodes (12): nextConfig, AetheriaDatabase, AuditLogEntry, awardXpOnce(), createSeedDatabase(), DB_FILE, hashPassword(), StoredAssignment (+4 more)

### Community 88 - "NotebookPage"
Cohesion: 0.47
Nodes (4): NotebookPage(), createNote(), deleteNote(), load()

### Community 99 - "StemWorkshopStudio.tsx"
Cohesion: 0.13
Nodes (14): DEFAULT_FILTER_ORDER, KIT_TABS, KitId, ARCHIMEDES_FLUIDS, ARCHIMEDES_MATERIALS, ArchimedesFluidType, ArchimedesObjectMaterial, BRIDGE_MATERIALS (+6 more)

### Community 113 - "InteractiveFormulaPlayground.tsx"
Cohesion: 0.15
Nodes (19): FormulaPhenomenonStage(), getVal(), renderVisual(), FormulaPhenomenonStageProps, DEFAULT_UNIT_CONVERSIONS, displayToSI(), getUnitOptions(), InteractiveFormulaPlayground() (+11 more)

### Community 114 - "SubjectCatalogView.tsx"
Cohesion: 0.10
Nodes (10): ChapterDetailPage(), SavedExp, LessonDetailPage(), SubjectArchitecturalMotif(), SubjectCatalogView(), CHAPTERS, getChapterBySlug(), getLessonBySlug() (+2 more)

### Community 115 - "vercel.json"
Cohesion: 0.50
Nodes (3): framework, headers, $schema

### Community 117 - "Định luật II Newton.md"
Cohesion: 0.12
Nodes (12): Con lắc đơn, Công thức (góc nhỏ $\theta_0 \le 10^\circ$), Kiến thức liên quan, Kiểm thử tính đúng đắn, Phương trình phi tuyến cho góc lớn, 2. Minh Họa Cắt Lớp & Giải Thích "Tại Sao Lại Xảy Ra?", 3. Hoàn Thiện Thẩm Mỹ Cổ Điển (Academy Surface System), Phase 14 — Xưởng Thực Hành STEM & Nâng Cấp Trực Quan Sâu (+4 more)

### Community 118 - "ref_lucide_react"
Cohesion: 0.11
Nodes (16): TimeMachinePage(), FORMULA_SNIPPETS, NoteItem, SUBJECT_ACCENT, CLASSROOM_MISCONCEPTIONS, ClassroomRow, StudentTelemetryRow, TEACHING_LESSON_PACKS (+8 more)

### Community 119 - "Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)"
Cohesion: 0.18
Nodes (9): 1. Phase Status, 2. Features Implemented & Deep Upgrades Verified, 3. Scientific Validation & Exhaustive Automated Test Results, 4. Graphify & Obsidian Updates, Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy), 1. Các mô hình khoa học được nâng cấp trực quan, 2. Công cụ hỗ trợ học tập xuyên suốt, Liên kết nội bộ (+1 more)

### Community 120 - "comprehensive-science.test.ts"
Cohesion: 0.11
Nodes (8): AstronomyObservatorySim(), classifyOrbitType(), createInitialOrbit(), MoonPhaseInfo, OrbitState, PlanetData, SOLAR_SYSTEM_PLANETS, stepOrbitRK4()

### Community 121 - "evaluateEquationBalance"
Cohesion: 0.40
Nodes (5): EquationBalancerSim(), updateCoeff(), evaluateEquationBalance(), parseChemicalFormula(), expand()

### Community 122 - "ChemistrySimulations.tsx"
Cohesion: 0.09
Nodes (15): ATOM_COLORS, CATEGORY_COLORS, CustomAtom, CustomBond, MAX_VALENCE, MolecularBuilderSim(), ParametricChemistryDiagram(), ParametricChemistrySim() (+7 more)

### Community 123 - "acceptance.test.ts"
Cohesion: 0.13
Nodes (16): Geometry3DSim(), ParametricMathSim(), PythagorasSim(), QuadraticGraphSim(), SOLIDS_LIST, ThreeSolidViewport(), computeSolid3D(), math (+8 more)

### Community 124 - "physics-engine/src/parametric.ts"
Cohesion: 0.67
Nodes (3): PARAMETRIC_PHYSICS_MODELS, ParametricPhysicsSpec, SimulationParameterSpec

### Community 125 - "AdminContentPage"
Cohesion: 1.00
Nodes (3): AdminContentPage(), load(), publish()

### Community 126 - "System-Architecture.md"
Cohesion: 0.33
Nodes (3): Kiến trúc Hệ thống Aetheria Academy, Nguyên tắc thiết kế cốt lõi, Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)

### Community 127 - "react"
Cohesion: 0.14
Nodes (5): DrawStroke, PEN_COLORS, Poll, PRESENTATION_DECKS, react

### Community 128 - "Rơi tự do"
Cohesion: 0.40
Nodes (5): Công thức (quy ước chiều dương hướng xuống), Kiến thức liên quan, Kiểm thử tính đúng đắn, Mô hình mô phỏng (`PHY04`), Rơi tự do

### Community 129 - "evaluateBuoyancyCrane"
Cohesion: 0.67
Nodes (3): 1. Bổ Sung Kit 9 & Kit 10 (Nâng Tổng Số Xưởng STEM Lên 10 Bộ Kit), evaluateBuoyancyCrane(), evaluateLeverWorkbench()

### Community 130 - "Thang pH và Chất chỉ thị màu"
Cohesion: 0.50
Nodes (4): Công thức, Kiến thức liên quan, Môi trường mô phỏng (`CHE14`), Thang pH và Chất chỉ thị màu

### Community 132 - "Phase-19-Interactive-Explore-Modes-Visual-Upgrade.md"
Cohesion: 0.22
Nodes (6): 2. Dụng Cụ Thao Tác Thực Tế Trong Phòng Thí Nghiệm Hóa Ảo (`VirtualChemistryLabSim`), Phase 18 — Mở Rộng 10 Bộ Kit STEM Thực Hành & Dụng Cụ Thao Tác Hóa Học, 1. Hệ Thống Kho Tư Liệu Đa Phương Tiện Xác Thực (`packages/educational-content/src/media.ts`), 2. Giao Diện Mới & Tích Hợp Sâu Toàn Học Viện, Liên Kết Liên Quan, Phase 20 — Kho Video Thực Tế YouTube, Ảnh Khoa Học NASA/Wikimedia & Dữ Liệu Tải Về

## Knowledge Gaps
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ExploreVisualizers.tsx`, `FormulaBattlePage`, `engines.test.ts`, `simulation-core/src/index.ts`, `QuickSearchModal.tsx`, `web/package.json`, `dependencies`, `assessment-engine/src/index.ts`, `react`, `formula-engine/src/index.ts`, `shared-types/src/index.ts`, `media.ts`, `MultimediaStudio.tsx`, `next`, `educational-content/src/index.ts`, `ui/src/index.ts`, `PhysicsSimulations.tsx`, `StemWorkshopStudio.tsx`, `InteractiveFormulaPlayground.tsx`, `SubjectCatalogView.tsx`, `ref_lucide_react`, `ChemistrySimulations.tsx`, `acceptance.test.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `validation/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05870020964360587 - nodes in this community are weakly interconnected._
- **Why does `FixedTimestepRunner` connect `FixedTimestepRunner` to `NewtonThirdLawEngine`, `OhmLawEngine`, `PendulumEngine`, `simulation-core/src/index.ts`, `PhysicsSimulations.tsx`, `NewtonFirstLawEngine`, `NewtonSecondLawEngine`, `FreeFallEngine`, `shared-types/src/index.ts`, `System-Architecture.md`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `ExploreVisualizers.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13970588235294118 - nodes in this community are weakly interconnected._
- **Why does `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` connect `System-Architecture.md` to `FixedTimestepRunner`, `ExperimentRecorder`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `main.py` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.05512820512820513 - nodes in this community are weakly interconnected._
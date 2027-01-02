# Graph Report - TruongDoanTruongNhom  (2027-01-03)

## Corpus Check
- 222 files · ~228,372 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: .csv 8, (none) 4, .example 1)

## Summary
- 1546 nodes · 2900 edges · 140 communities (94 shown, 46 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8efbf9fa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- validation/src/index.ts
- ExploreVisualizers.tsx
- main.py
- scripts
- physics-engine/src/index.ts
- ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất
- comprehensive-science.test.ts
- BaseSimulationEngine
- compilerOptions
- FormulaBattlePage
- educational-content/src/index.ts
- formula-engine/src/index.ts
- curriculum-lessons.ts
- project.yml
- progress/page.tsx
- web/package.json
- comprehensive-science.test.ts
- Home.md
- dependencies
- simulation-core/src/index.ts
- assessment-engine/src/index.ts
- SettingsPage
- ui/package.json
- formula-to-world/page.tsx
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
- Bảng tuần hoàn nguyên tố.md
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
- ui/src/index.ts
- TeacherAssignmentsPage
- ui/src/index.ts
- ClassroomsPage
- Định lý Pythagoras
- Cấu tạo tế bào.md
- Phase-19-Interactive-Explore-Modes-Visual-Upgrade.md
- ExperimentRecorder
- OhmLawEngine
- PresentationPage
- Hệ thống Thiết kế — Aetheria Academy
- .recordPoint
- SubjectId
- ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ
- Geometry3DSim
- PeriodicTableSim
- formula-engine/src/catalog.ts
- PhysicsSimulations.tsx
- @aetheria/formula-engine@*
- @aetheria/validation@*
- @aetheria/shared-types@*
- UniversalSimulationWorkspace
- db.ts
- lucide-react@^0.487.0
- NotebookPage
- ProjectileMotionEngine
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
- LessonDetailPage
- vercel.json
- FormulaPhenomenonStage
- Định luật II Newton.md
- ref_lucide_react
- Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)
- comprehensive-science.test.ts
- evaluateEquationBalance
- ChemistrySimulations.tsx
- acceptance.test.ts
- physics-engine/src/parametric.ts
- AdminContentPage
- Aetheria Academy – Kho Tri Thức Obsidian
- presentation/page.tsx
- Phase 16 — Trung Tâm Giảng Dạy Tương Tác & Trình Chiếu Lớp Học
- evaluateBuoyancyCrane
- TutorPage
- ExamPrepStudio
- Phase 20 — Kho Video Thực Tế YouTube, Ảnh Khoa Học NASA/Wikimedia & Dữ Liệu Tải Về
- @aetheria/chemistry-engine@*
- OnboardingPage
- @aetheria/design-system@*
- @aetheria/physics-engine@*
- @aetheria/ui@*
- katex@^0.16.21
- mathjs@^14.2.1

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
- `Quyết định` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/19-Architecture-Decisions/ADR-001-Monorepo-And-Simulation-Core.md → packages/simulation-core/src/index.ts
- `2. Giao Diện Mới & Tích Hợp Sâu Toàn Học Viện` --references--> `ContextMediaShowcase()`  [INFERRED]
  docs/Aetheria-Vault/18-Development-Logs/Phase-20-Multimedia-Observatory-And-Datasets.md → apps/web/src/components/media/MultimediaStudio.tsx
- `3. Kiểm Chứng Hình Học, Sinh Học & Thiên Văn Trong `MathBioAstroSimulations.tsx`` --references--> `BiologyModelSim()`  [INFERRED]
  docs/Aetheria-Vault/18-Development-Logs/Phase-17-Deep-Educational-Breakdowns.md → apps/web/src/components/simulations/MathBioAstroSimulations.tsx
- `3. Kiểm Chứng Hình Học, Sinh Học & Thiên Văn Trong `MathBioAstroSimulations.tsx`` --references--> `AstronomyObservatorySim()`  [INFERRED]
  docs/Aetheria-Vault/18-Development-Logs/Phase-17-Deep-Educational-Breakdowns.md → apps/web/src/components/simulations/MathBioAstroSimulations.tsx
- `Current Phase` --references--> `InteractiveFormulaPlayground()`  [INFERRED]
  .serena/memories/current_phase.md → apps/web/src/components/InteractiveFormulaPlayground.tsx

## Import Cycles
- 2-file cycle: `packages/physics-engine/src/index.ts -> packages/physics-engine/src/stem-kits.ts -> packages/physics-engine/src/index.ts`

## Communities (140 total, 46 thin omitted)

### Community 0 - "validation/src/index.ts"
Cohesion: 0.07
Nodes (11): TutorContext, assignmentCreateSchema, classroomCreateSchema, contentAdminSchema, experimentSaveSchema, forgotPasswordSchema, loginSchema, noteCreateSchema (+3 more)

### Community 1 - "ExploreVisualizers.tsx"
Cohesion: 0.14
Nodes (13): CASE_KATEX, EraInstrumentSvg(), HistoricalInstrumentStage(), HistoricalInstrumentStageProps, REVERSE_KATEX, ReverseTargetGauge(), ReverseTargetGaugeProps, ScienceDetectiveChamberProps (+5 more)

### Community 2 - "main.py"
Cohesion: 0.11
Nodes (19): api_free_fall(), api_newton2(), api_pendulum(), api_projectile(), api_quadratic(), FreeFallRequest, health(), Newton2Request (+11 more)

### Community 3 - "scripts"
Cohesion: 0.06
Nodes (31): nextConfig, description, devDependencies, @playwright/test@^1.52.0, @types/node@^22.14.0, typescript@^5.8.2, vitest@^3.1.1, engines (+23 more)

### Community 4 - "physics-engine/src/index.ts"
Cohesion: 0.08
Nodes (23): CartKinematics, FallBodyState, FreeFallParameters, FreeFallResults, FreeFallState, Newton1Parameters, Newton1Results, Newton1State (+15 more)

### Community 5 - "ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất"
Cohesion: 0.50
Nodes (4): ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất, Bối cảnh, Hệ quả, Quyết định

### Community 6 - "comprehensive-science.test.ts"
Cohesion: 0.13
Nodes (23): AstronomyObservatorySim(), BiologyModelSim(), PythagorasSim(), SOLIDS_LIST, generateLumiReply(), classifyOrbitType(), computeMoonPhase(), createInitialOrbit() (+15 more)

### Community 8 - "compilerOptions"
Cohesion: 0.07
Nodes (30): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+22 more)

### Community 9 - "FormulaBattlePage"
Cohesion: 0.33
Nodes (4): buildArcPoints(), calcMaxHeight(), FormulaBattlePage(), pointAtFraction()

### Community 10 - "educational-content/src/index.ts"
Cohesion: 0.09
Nodes (21): AchievementsPage(), ChapterDetailPage(), StudentDashboardPage(), KnowledgeMapPage(), SUBJECT_LIST, ACADEMY_LEVELS, AchievementBadgeSpec, ACHIEVEMENTS (+13 more)

### Community 11 - "formula-engine/src/index.ts"
Cohesion: 0.18
Nodes (10): FormulasPage(), FormulaPhenomenonStageProps, FORMULA_LIBRARY, FormulaEvaluationResult, FormulaToWorldMatch, math, searchFormulas(), WORLD_PATTERNS (+2 more)

### Community 12 - "curriculum-lessons.ts"
Cohesion: 0.29
Nodes (7): clampGrade(), CURRICULUM_EXTRA_LESSONS, SEEDS, SUBJECT_GUIDE, SUBJECT_QUIZ, TRACKS, LessonDefinition

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "progress/page.tsx"
Cohesion: 0.09
Nodes (15): AcademyMapPage(), BuildingMiniIcon(), BUILDINGS, SUBJECT_META, AppShell(), EXPLORE_LINKS, PRIMARY_NAV, QuickSearchModal() (+7 more)

### Community 15 - "web/package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.24.0, eslint-config-next@^15.2.4, tailwindcss@^4.1.3, @tailwindcss/postcss@^4.1.3, @types/katex@^0.16.7, @types/node@^22.14.0, @types/react@^19.0.12 (+16 more)

### Community 16 - "comprehensive-science.test.ts"
Cohesion: 0.17
Nodes (11): StemWorkshopStudio(), 1. Xưởng Thực Hành STEM Chế Tạo & Kiểm Thử (`/explore/stem-workshop`), 1. Bổ sung 4 Bộ Kit STEM Mới (Tổng cộng 8 Bộ Kit trong `/explore/stem-workshop`), evaluateElasticRacer(), evaluateOpticalInstrument(), evaluateSmartGreenhouse(), evaluateSolarWindTurbine(), evaluateStemBridge() (+3 more)

### Community 17 - "Home.md"
Cohesion: 0.08
Nodes (14): Kiến trúc Hệ thống Aetheria Academy, Nguyên tắc thiết kế cốt lõi, 8 Nhóm bảng dữ liệu, Lược đồ Cơ sở dữ liệu PostgreSQL & RLS, Giao diện API & Next.js Route Handlers, Hệ thống Hoạt ảnh Nhân vật (15 Trạng thái), Hệ thống Nhân vật Học viện Aetheria, Trò chơi hóa & Phòng học Cá nhân (+6 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @aetheria/assessment-engine@*, @aetheria/astronomy-engine@*, @aetheria/biology-engine@*, @aetheria/educational-content@*, @aetheria/mathematics-engine@*, clsx@^2.1.1, next@^15.2.4 (+14 more)

### Community 19 - "simulation-core/src/index.ts"
Cohesion: 0.12
Nodes (15): SimulationDetailPage(), ASTRONOMY_CATALOG, ASTRONOMY_SPECS, BIOLOGY_CATALOG, BIOLOGY_SPECS, CHEMISTRY_CATALOG, EXTRA_CHEMISTRY_SPECS, EXTRA_MATH_SPECS (+7 more)

### Community 20 - "assessment-engine/src/index.ts"
Cohesion: 0.10
Nodes (21): POST(), DIFF_LABELS, PracticePage(), checkOne(), DIFF_LABELS, QuizDetailPage(), ASSIGNMENT_PRESETS, ExamTrack (+13 more)

### Community 22 - "SettingsPage"
Cohesion: 1.00
Nodes (3): SettingsPage(), applyPrefsToDocument(), save()

### Community 23 - "ui/package.json"
Cohesion: 0.13
Nodes (20): dependencies, @aetheria/animation-engine@*, @aetheria/design-system@*, @aetheria/shared-types@*, clsx@^2.1.1, katex@^0.16.21, lucide-react@^0.487.0, tailwind-merge@^3.2.0 (+12 more)

### Community 24 - "formula-to-world/page.tsx"
Cohesion: 0.27
Nodes (6): ARCHETYPE_HINTS, FormulaToWorldPage(), SAMPLE_FORMULAS, FormulaDetailPage(), getFormulaBySlug(), parseFormulaToWorld()

### Community 25 - "Định luật I Newton – Quán tính"
Cohesion: 0.22
Nodes (7): Công thức, Kiến thức liên quan, Mô hình mô phỏng, Mục tiêu học tập, Định luật I Newton – Quán tính, 2. Hoàn thiện Giải thích Cắt Lớp trên Vật lý, Hóa học & Dashboard, Phase 15 — Nâng cấp Toàn diện 8 Bộ Kit Thực Hành STEM & Cắt Lớp Trực Quan

### Community 26 - "shared-types/src/index.ts"
Cohesion: 0.09
Nodes (16): ProfilePage(), PROMPTS_BY_SUBJECT, MOOD_STATES, PROFESSOR_CARDS, STUDY_ROOM_ITEMS, ConceptNode, ContentStatus, DifficultyLevel (+8 more)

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

### Community 32 - "NewtonThirdLawEngine"
Cohesion: 0.20
Nodes (3): Newton3Sim(), NewtonThirdLawEngine, ValidationResult

### Community 33 - "Bảng theo dõi 72 bước — Aetheria Academy"
Cohesion: 0.15
Nodes (12): Bảng theo dõi 72 bước — Aetheria Academy (72/72 Đã hoàn thành & Kiểm chứng), Phase 01 — Project Foundation & Knowledge Management, Phase 02 — Design System & Art Direction, Phase 03 — Database & Authentication, Phase 04 — Educational Content Management, Phase 06 — Physics Laboratory, Phase 07 — Chemistry Laboratory, Phase 08 — Mathematics, Biology & Astronomy (+4 more)

### Community 34 - "mathematics-engine/package.json"
Cohesion: 0.19
Nodes (12): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, mathjs@^14.2.1, @aetheria/shared-types, @aetheria/simulation-core, mathjs, main (+4 more)

### Community 35 - "Bảng tuần hoàn nguyên tố.md"
Cohesion: 0.18
Nodes (9): Bảng tuần hoàn 118 nguyên tố hóa học, Cân bằng phương trình hóa học, Kiến thức liên quan, Kiểm thử tính đúng đắn, Nguyên lý bảo toàn nguyên tử, Công thức, Kiến thức liên quan, Môi trường mô phỏng (`CHE14`) (+1 more)

### Community 36 - "MultimediaStudio.tsx"
Cohesion: 0.22
Nodes (10): ContextMediaShowcase(), ContextMediaShowcaseProps, DatasetDownloadCard(), KIND_LABELS, OfflineVideoCard(), parseTimestampSec(), RealVisualAssetCard(), VisualLightboxModal() (+2 more)

### Community 37 - "next"
Cohesion: 0.11
Nodes (10): Assignment, Classroom, Poll, SUBJECT_CHOICES, FAQ_ITEMS, LEARNING_CYCLE, SubjectArchitecturalMotif(), SubjectCatalogView() (+2 more)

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
Cohesion: 0.17
Nodes (5): HeroPendulumLab(), PendulumSim(), Phase 05 — Universal Simulation & Formula Engine, PendulumEngine, FixedTimestepRunner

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
Cohesion: 0.11
Nodes (24): buildShellsAndConfig(), ChemicalElement, ElementCategory, getElementByNumber(), getElementBySymbol(), MatterState, PERIODIC_ELEMENTS, RAW_ELEMENTS (+16 more)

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

### Community 63 - "ui/src/index.ts"
Cohesion: 0.09
Nodes (11): SavedExp, BATTLE_ROUNDS, BattleRound, ReverseSimulationPage(), ScientistDetailPage(), StudentRow, getScientistBySlug(), REVERSE_SIMULATION_MISSIONS (+3 more)

### Community 64 - "TeacherAssignmentsPage"
Cohesion: 0.67
Nodes (3): TeacherAssignmentsPage(), load(), submit()

### Community 65 - "ui/src/index.ts"
Cohesion: 0.07
Nodes (34): AdminSimulationsPage(), ForgotPasswordPage(), GeometryPage(), LoginPage(), RegisterPage(), ACADEMY_CHARACTERS, AcademyCharacterProfile, ALL_CHARACTER_STATES (+26 more)

### Community 66 - "ClassroomsPage"
Cohesion: 0.83
Nodes (4): ClassroomsPage(), joinClass(), load(), vote()

### Community 67 - "Định lý Pythagoras"
Cohesion: 0.18
Nodes (9): Các yếu tố đặc trưng ($a \ne 0$), Hàm số bậc hai $y = ax^2 + bx + c$, Kiến thức liên quan, Kiểm thử tính đúng đắn, Công thức, Kiến thức liên quan, Kiểm thử tính đúng đắn, Mô hình mô phỏng (`MAT10`) (+1 more)

### Community 68 - "Cấu tạo tế bào.md"
Cohesion: 0.40
Nodes (3): Bào quan trọng tâm, Cấu tạo Tế bào Động vật & Thực vật, Ánh xạ Chương trình Giáo dục Phổ thông 2018

### Community 69 - "Phase-19-Interactive-Explore-Modes-Visual-Upgrade.md"
Cohesion: 0.20
Nodes (6): 2. Dụng Cụ Thao Tác Thực Tế Trong Phòng Thí Nghiệm Hóa Ảo (`VirtualChemistryLabSim`), Phase 18 — Mở Rộng 10 Bộ Kit STEM Thực Hành & Dụng Cụ Thao Tác Hóa Học, 1. Sân Khấu Hiện Tượng Động Trên Tất Cả 321+ Trang Công Thức (`/formulas/[slug]`), 2. Mở Rộng 15 Trạng Thái Chibi & Sinh Lý Học Chuyển Động, Liên Kết Liên Quan, Phase 21 — Sân Khấu Hiện Tượng Công Thức, 15 Biểu Cảm Chibi & Sinh Lý Chuyển Động

### Community 70 - "ExperimentRecorder"
Cohesion: 0.32
Nodes (3): Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`), ExperimentSnapshot, ExperimentRecorder

### Community 72 - "PresentationPage"
Cohesion: 0.29
Nodes (7): PresentationPage(), createPoll(), getRelCoords(), handleDrawDown(), handleDrawMove(), load(), toggleReveal()

### Community 73 - "Hệ thống Thiết kế — Aetheria Academy"
Cohesion: 0.50
Nodes (3): Bảng màu Học viện Cổ điển, Hệ thống Thiết kế — Aetheria Academy, Phông chữ tiếng Việt

### Community 75 - "SubjectId"
Cohesion: 0.36
Nodes (9): CampusBuilding, StoredClassroom, StoredContentEntry, CurriculumSeed, ChapterDefinition, RealYouTubeVideo, CompactFormulaSpec, GradeLevel (+1 more)

### Community 76 - "ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ"
Cohesion: 0.50
Nodes (3): ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ, Lợi ích, Quyết định

### Community 77 - "Geometry3DSim"
Cohesion: 0.22
Nodes (7): Geometry3DSim(), ThreeSolidViewport(), 1. Chi Tiết Hóa 135 Mô Phỏng Trong `UniversalSimulationWorkspace.tsx`, 2. Chi Tiết Hóa 321+ Công Thức Trong `InteractiveFormulaPlayground.tsx`, 3. Kiểm Chứng Hình Học, Sinh Học & Thiên Văn Trong `MathBioAstroSimulations.tsx`, Phase 17 — Làm Sâu Chi Tiết Toàn Bộ Công Thức, Mô Phỏng & Khái Niệm Liên Môn, computeSolid3D()

### Community 78 - "PeriodicTableSim"
Cohesion: 0.83
Nodes (4): PeriodicTableSim(), getCellBg(), getQuantumBlock(), renderTile()

### Community 80 - "formula-engine/src/catalog.ts"
Cohesion: 0.25
Nodes (6): CORE_FORMULAS, EXTENDED_BASE, EXTRA_TOPIC_SERIES, generatedApplied, hydratedBase, SPECIALIZED_TEMPLATES

### Community 81 - "PhysicsSimulations.tsx"
Cohesion: 0.15
Nodes (9): Newton1Sim(), ParametricPhysicsDiagram(), ParametricPhysicsSim(), SimCallbacks, FALL_OBJECTS, FallObjectKey, NewtonFirstLawEngine, PLANET_GRAVITIES (+1 more)

### Community 85 - "UniversalSimulationWorkspace"
Cohesion: 0.33
Nodes (3): UniversalSimulationWorkspace(), awardXp(), checkMiniQuestion()

### Community 86 - "db.ts"
Cohesion: 0.11
Nodes (19): getCurrentUser(), GUEST_PROFILE, SESSION_COOKIE, verifySessionToken(), AetheriaDatabase, AuditLogEntry, awardXpOnce(), createSeedDatabase() (+11 more)

### Community 88 - "NotebookPage"
Cohesion: 0.47
Nodes (4): NotebookPage(), createNote(), deleteNote(), load()

### Community 99 - "StemWorkshopStudio.tsx"
Cohesion: 0.13
Nodes (14): DEFAULT_FILTER_ORDER, KIT_TABS, KitId, ARCHIMEDES_FLUIDS, ARCHIMEDES_MATERIALS, ArchimedesFluidType, ArchimedesObjectMaterial, BRIDGE_MATERIALS (+6 more)

### Community 113 - "InteractiveFormulaPlayground.tsx"
Cohesion: 0.22
Nodes (13): DEFAULT_UNIT_CONVERSIONS, displayToSI(), getUnitOptions(), InteractiveFormulaPlayground(), generatePractice(), handleSaveExperiment(), handleShareConfig(), notify() (+5 more)

### Community 115 - "vercel.json"
Cohesion: 0.50
Nodes (3): framework, headers, $schema

### Community 116 - "FormulaPhenomenonStage"
Cohesion: 0.50
Nodes (4): FormulaPhenomenonStage(), getVal(), renderVisual(), Current Phase

### Community 117 - "Định luật II Newton.md"
Cohesion: 0.12
Nodes (13): Con lắc đơn, Công thức (góc nhỏ $\theta_0 \le 10^\circ$), Kiến thức liên quan, Kiểm thử tính đúng đắn, Phương trình phi tuyến cho góc lớn, Công thức (quy ước chiều dương hướng xuống), Kiến thức liên quan, Kiểm thử tính đúng đắn (+5 more)

### Community 118 - "ref_lucide_react"
Cohesion: 0.10
Nodes (17): TimeMachinePage(), FIELD_FILTERS, FORMULA_SNIPPETS, NoteItem, SUBJECT_ACCENT, CLASSROOM_MISCONCEPTIONS, ClassroomRow, StudentTelemetryRow (+9 more)

### Community 119 - "Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)"
Cohesion: 0.18
Nodes (9): 1. Phase Status, 2. Features Implemented & Deep Upgrades Verified, 3. Scientific Validation & Exhaustive Automated Test Results, 4. Graphify & Obsidian Updates, Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy), 1. Các mô hình khoa học được nâng cấp trực quan, 2. Công cụ hỗ trợ học tập xuyên suốt, Liên kết nội bộ (+1 more)

### Community 121 - "evaluateEquationBalance"
Cohesion: 0.20
Nodes (7): EquationBalancerSim(), updateCoeff(), MolecularBuilderSim(), calculateMolarMass(), evaluateEquationBalance(), parseChemicalFormula(), expand()

### Community 122 - "ChemistrySimulations.tsx"
Cohesion: 0.10
Nodes (18): ATOM_COLORS, CATEGORY_COLORS, CustomAtom, CustomBond, MAX_VALENCE, ParametricChemistryDiagram(), ParametricChemistrySim(), PeriodicMode (+10 more)

### Community 123 - "acceptance.test.ts"
Cohesion: 0.12
Nodes (14): ParametricMathSim(), QuadraticGraphSim(), exclude, extends, include, math, numericalDerivative(), PythagorasResult (+6 more)

### Community 124 - "physics-engine/src/parametric.ts"
Cohesion: 0.67
Nodes (3): PARAMETRIC_PHYSICS_MODELS, ParametricPhysicsSpec, SimulationParameterSpec

### Community 125 - "AdminContentPage"
Cohesion: 1.00
Nodes (3): AdminContentPage(), load(), publish()

### Community 126 - "Aetheria Academy – Kho Tri Thức Obsidian"
Cohesion: 0.67
Nodes (3): Aetheria Academy – Kho Tri Thức Obsidian, Biểu đồ liên kết khái niệm cốt lõi, Bản đồ thư mục

### Community 127 - "presentation/page.tsx"
Cohesion: 0.22
Nodes (4): DrawStroke, PEN_COLORS, Poll, PRESENTATION_DECKS

### Community 128 - "Phase 16 — Trung Tâm Giảng Dạy Tương Tác & Trình Chiếu Lớp Học"
Cohesion: 0.40
Nodes (4): 1. Smartboard Presentation Studio (`/presentation`), 2. Bộ Công Cụ Giáo Viên (`/teacher`, `/teacher/assignments`, `/teacher/students`), 3. Chế Độ Sư Phạm & Phiếu Thực Hành Trong Bài Học (`/lessons/[slug]` & `/classrooms`), Phase 16 — Trung Tâm Giảng Dạy Tương Tác & Trình Chiếu Lớp Học

### Community 129 - "evaluateBuoyancyCrane"
Cohesion: 0.67
Nodes (3): 1. Bổ Sung Kit 9 & Kit 10 (Nâng Tổng Số Xưởng STEM Lên 10 Bộ Kit), evaluateBuoyancyCrane(), evaluateLeverWorkbench()

### Community 132 - "Phase 20 — Kho Video Thực Tế YouTube, Ảnh Khoa Học NASA/Wikimedia & Dữ Liệu Tải Về"
Cohesion: 0.50
Nodes (4): 1. Hệ Thống Kho Tư Liệu Đa Phương Tiện Xác Thực (`packages/educational-content/src/media.ts`), 2. Giao Diện Mới & Tích Hợp Sâu Toàn Học Viện, Liên Kết Liên Quan, Phase 20 — Kho Video Thực Tế YouTube, Ảnh Khoa Học NASA/Wikimedia & Dữ Liệu Tải Về

## Knowledge Gaps
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ui/src/index.ts` to `ExploreVisualizers.tsx`, `comprehensive-science.test.ts`, `educational-content/src/index.ts`, `formula-engine/src/index.ts`, `progress/page.tsx`, `web/package.json`, `dependencies`, `simulation-core/src/index.ts`, `assessment-engine/src/index.ts`, `react`, `formula-to-world/page.tsx`, `shared-types/src/index.ts`, `media.ts`, `MultimediaStudio.tsx`, `next`, `ui/src/index.ts`, `PhysicsSimulations.tsx`, `StemWorkshopStudio.tsx`, `InteractiveFormulaPlayground.tsx`, `ref_lucide_react`, `ChemistrySimulations.tsx`, `presentation/page.tsx`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `validation/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06956521739130435 - nodes in this community are weakly interconnected._
- **Why does `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` connect `ExperimentRecorder` to `Home.md`, `PendulumEngine`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `ExploreVisualizers.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13970588235294118 - nodes in this community are weakly interconnected._
- **Why does `FixedTimestepRunner` connect `PendulumEngine` to `NewtonThirdLawEngine`, `ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất`, `ExperimentRecorder`, `OhmLawEngine`, `progress/page.tsx`, `PhysicsSimulations.tsx`, `NewtonSecondLawEngine`, `FreeFallEngine`, `ProjectileMotionEngine`, `ui/src/index.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `main.py` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.05512820512820513 - nodes in this community are weakly interconnected._
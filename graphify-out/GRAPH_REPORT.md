# Graph Report - TruongDoanTruongNhom  (2026-12-30)

## Corpus Check
- 188 files · ~136,898 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 4, .example 1)

## Summary
- 1308 nodes · 2449 edges · 120 communities (74 shown, 46 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7c088c26`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- validation/src/index.ts
- ChemistrySimulations.tsx
- main.py
- scripts
- physics-engine/src/index.ts
- UniversalSimulationWorkspace.tsx
- acceptance.test.ts
- BaseSimulationEngine
- compilerOptions
- notebook/page.tsx
- educational-content/src/index.ts
- ValidationResult
- db.ts
- project.yml
- ui/src/index.ts
- web/package.json
- lessons/[slug]/page.tsx
- Home.md
- dependencies
- simulation-core/src/index.ts
- AcademyCard
- react
- design-system/src/index.ts
- ui/package.json
- SubjectId
- progress/page.tsx
- assessment-engine/src/index.ts
- next
- Định luật II Newton
- paths
- steps
- simulation-core/src/index.ts
- lessons/[slug]/page.tsx
- Bảng theo dõi 72 bước — Aetheria Academy
- mathematics-engine/package.json
- acceptance.test.ts
- Bảng tuần hoàn nguyên tố.md
- astronomy-engine/package.json
- biology-engine/package.json
- chemistry-engine/package.json
- formula-engine/package.json
- physics-engine/package.json
- ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất
- SimulationEngine
- layout.tsx
- animation-engine/package.json
- assessment-engine/package.json
- educational-content/package.json
- simulation-core/package.json
- validation/package.json
- eslint.config.mjs
- elements.ts
- NewtonSecondLawEngine
- acceptance.test.ts
- FreeFallEngine
- OhmLawEngine
- scripts
- design-system/package.json
- shared-types/package.json
- Aetheria Academy – Học viện Khoa học Kỳ diệu
- AGENTS.md — Aetheria Academy
- simulation-core/src/index.ts
- AppShell.tsx
- Con lắc đơn
- classrooms/page.tsx
- Định luật I Newton – Quán tính
- Định lý Pythagoras
- Cấu tạo tế bào.md
- @aetheria/animation-engine@*
- @aetheria/design-system@*
- @aetheria/mathematics-engine@*
- PresentationPage
- Hệ thống Thiết kế — Aetheria Academy
- ProjectileMotionEngine
- Character-Animation-System.md
- ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ
- Database-Schema.md
- .recordPoint
- react-dom@^19.0.0
- @aetheria/educational-content@*
- @aetheria/formula-engine@*
- simulations/[slug]/page.tsx
- @aetheria/shared-types@*
- @aetheria/ui@*
- katex@^0.16.21
- lucide-react@^0.487.0
- evaluateEquationBalance
- tailwind-merge@^3.2.0
- three@^0.175.0
- zustand@^5.0.3
- postcss.config.mjs
- animation_system.md
- architecture.md
- authentication.md
- chemistry_engine.md
- coding_conventions.md
- current_phase.md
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
- AcademyButton
- InteractiveFormulaPlayground.tsx
- mathematics-engine/src/index.ts
- vercel.json
- NewtonThirdLawEngine
- Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)
- PendulumEngine
- UniversalSimulationWorkspace.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 64 edges
2. `AcademyButton()` - 58 edges
3. `AcademyCard()` - 58 edges
4. `next` - 56 edges
5. `BaseSimulationEngine` - 28 edges
6. `SubjectId` - 28 edges
7. `ParchmentPanel()` - 24 edges
8. `GradeLevel` - 23 edges
9. `CharacterDialogue()` - 19 edges
10. `Định luật II Newton` - 18 edges

## Surprising Connections (you probably didn't know these)
- `Quyết định` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/19-Architecture-Decisions/ADR-001-Monorepo-And-Simulation-Core.md → packages/simulation-core/src/index.ts
- `Phase 05 — Universal Simulation & Formula Engine` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/00-Project/72-Step-Checklist.md → packages/simulation-core/src/index.ts
- `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/09-Simulation-Engine/Universal-Simulation-Architecture.md → packages/simulation-core/src/index.ts
- `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` --references--> `ExperimentRecorder`  [INFERRED]
  docs/Aetheria-Vault/09-Simulation-Engine/Universal-Simulation-Architecture.md → packages/simulation-core/src/index.ts
- `CampusBuilding` --references--> `SubjectId`  [EXTRACTED]
  apps/web/src/app/academy/page.tsx → packages/shared-types/src/index.ts

## Import Cycles
- None detected.

## Communities (120 total, 46 thin omitted)

### Community 0 - "validation/src/index.ts"
Cohesion: 0.07
Nodes (11): TutorContext, assignmentCreateSchema, classroomCreateSchema, contentAdminSchema, experimentSaveSchema, forgotPasswordSchema, loginSchema, noteCreateSchema (+3 more)

### Community 1 - "ChemistrySimulations.tsx"
Cohesion: 0.11
Nodes (14): ATOM_COLORS, CATEGORY_COLORS, CustomAtom, CustomBond, MAX_VALENCE, PeriodicMode, VirtualChemistryLabSim(), APPROVED_LAB_SCENARIOS (+6 more)

### Community 2 - "main.py"
Cohesion: 0.11
Nodes (19): api_free_fall(), api_newton2(), api_pendulum(), api_projectile(), api_quadratic(), FreeFallRequest, health(), Newton2Request (+11 more)

### Community 3 - "scripts"
Cohesion: 0.06
Nodes (32): nextConfig, description, devDependencies, @playwright/test@^1.52.0, @types/node@^22.14.0, typescript@^5.8.2, vitest@^3.1.1, engines (+24 more)

### Community 4 - "physics-engine/src/index.ts"
Cohesion: 0.08
Nodes (26): CartKinematics, FallBodyState, FreeFallParameters, FreeFallResults, FreeFallState, Newton1Parameters, Newton1Results, Newton1State (+18 more)

### Community 5 - "UniversalSimulationWorkspace.tsx"
Cohesion: 0.14
Nodes (9): Newton1Sim(), Newton2Sim(), ParametricPhysicsDiagram(), ParametricPhysicsSim(), Phase 05 — Universal Simulation & Formula Engine, FALL_OBJECTS, FallObjectKey, PLANET_GRAVITIES (+1 more)

### Community 6 - "acceptance.test.ts"
Cohesion: 0.12
Nodes (21): AstronomyObservatorySim(), BiologyModelSim(), Geometry3DSim(), SOLIDS_LIST, ThreeSolidViewport(), SimCallbacks, classifyOrbitType(), computeMoonPhase() (+13 more)

### Community 8 - "compilerOptions"
Cohesion: 0.07
Nodes (30): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+22 more)

### Community 9 - "notebook/page.tsx"
Cohesion: 0.38
Nodes (5): NotebookPage(), createNote(), deleteNote(), load(), NoteItem

### Community 10 - "educational-content/src/index.ts"
Cohesion: 0.09
Nodes (20): AchievementsPage(), StudentDashboardPage(), ProfilePage(), ACADEMY_LEVELS, ACHIEVEMENTS, CHAPTERS, computeLevelFromXp(), CORE_ACHIEVEMENTS (+12 more)

### Community 12 - "db.ts"
Cohesion: 0.11
Nodes (19): getCurrentUser(), GUEST_PROFILE, SESSION_COOKIE, verifySessionToken(), AetheriaDatabase, AuditLogEntry, awardXpOnce(), createSeedDatabase() (+11 more)

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "ui/src/index.ts"
Cohesion: 0.15
Nodes (18): Poll, ACADEMY_CHARACTERS, AcademyCharacterProfile, ALL_CHARACTER_STATES, CHARACTER_STATE_SPECS, CharacterMotionSpec, CharacterAnimationState, CharacterId (+10 more)

### Community 15 - "web/package.json"
Cohesion: 0.12
Nodes (22): devDependencies, eslint@^9.24.0, eslint-config-next@^15.2.4, tailwindcss@^4.1.3, @tailwindcss/postcss@^4.1.3, @types/katex@^0.16.7, @types/react@^19.0.12, @types/react-dom@^19.0.4 (+14 more)

### Community 16 - "lessons/[slug]/page.tsx"
Cohesion: 0.12
Nodes (7): ARCHETYPE_HINTS, FormulaToWorldPage(), SAMPLE_FORMULAS, LessonDetailPage(), getLessonBySlug(), getFormulaBySlug(), parseFormulaToWorld()

### Community 17 - "Home.md"
Cohesion: 0.08
Nodes (14): Kiến trúc Hệ thống Aetheria Academy, Nguyên tắc thiết kế cốt lõi, Giao diện API & Next.js Route Handlers, Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`), Trò chơi hóa & Phòng học Cá nhân, Kiến trúc Trợ lý Học tập Lumi AI, Chiến lược Kiểm thử & Xác thực Khoa học, Triển khai, CI/CD, Sao lưu & Khôi phục (+6 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @aetheria/assessment-engine@*, @aetheria/astronomy-engine@*, @aetheria/biology-engine@*, @aetheria/chemistry-engine@*, @aetheria/physics-engine@*, @aetheria/validation@*, clsx@^2.1.1 (+14 more)

### Community 19 - "simulation-core/src/index.ts"
Cohesion: 0.17
Nodes (11): SimulationCatalogEntry, ASTRONOMY_CATALOG, ASTRONOMY_SPECS, BIOLOGY_CATALOG, BIOLOGY_SPECS, CHEMISTRY_CATALOG, EXTRA_CHEMISTRY_SPECS, EXTRA_MATH_SPECS (+3 more)

### Community 20 - "AcademyCard"
Cohesion: 0.13
Nodes (16): ForgotPasswordPage(), FormulaDetailPage(), HistoryPage(), DIFF_LABELS, QuizDetailPage(), ScientistDetailPage(), TeacherAssignmentsPage(), load() (+8 more)

### Community 21 - "react"
Cohesion: 0.17
Nodes (10): ScienceDetectivePage(), GeometryPage(), GraphingPage(), MoleculesPage(), OnboardingPage(), SUBJECT_CHOICES, PeriodicTablePage(), GRADE_LEVELS (+2 more)

### Community 22 - "design-system/src/index.ts"
Cohesion: 0.20
Nodes (9): TimeMachinePage(), KnowledgeMapPage(), AETHERIA_COLORS, AETHERIA_RADII, AETHERIA_SHADOWS, AETHERIA_TYPOGRAPHY, SUBJECT_THEMES, TIME_MACHINE_ERAS (+1 more)

### Community 23 - "ui/package.json"
Cohesion: 0.13
Nodes (20): dependencies, @aetheria/animation-engine@*, @aetheria/design-system@*, @aetheria/shared-types@*, clsx@^2.1.1, katex@^0.16.21, lucide-react@^0.487.0, tailwind-merge@^3.2.0 (+12 more)

### Community 24 - "SubjectId"
Cohesion: 0.10
Nodes (23): StoredClassroom, StoredContentEntry, SubjectTheme, clampGrade(), CURRICULUM_EXTRA_LESSONS, CurriculumSeed, SEEDS, SUBJECT_GUIDE (+15 more)

### Community 25 - "progress/page.tsx"
Cohesion: 0.14
Nodes (9): AcademyMapPage(), BuildingMiniIcon(), BUILDINGS, CampusBuilding, buildArcPoints(), FormulaBattlePage(), SUBJECT_META, UserProfile (+1 more)

### Community 26 - "assessment-engine/src/index.ts"
Cohesion: 0.12
Nodes (19): POST(), DIFF_LABELS, PracticePage(), checkOne(), getQuizById(), GradedQuestionResult, gradeQuestion(), gradeQuiz() (+11 more)

### Community 27 - "next"
Cohesion: 0.20
Nodes (14): AdminPage(), GET(), FormulasPage(), FAQ_ITEMS, LandingPage(), LEARNING_CYCLE, SubjectsPage(), FORMULA_LIBRARY (+6 more)

### Community 28 - "Định luật II Newton"
Cohesion: 0.11
Nodes (18): Biến đầu ra, Biến đầu vào, Bài tập vận dụng, Câu hỏi dự đoán, Công thức, Giải thích lý thuyết, Hoạt ảnh, Kiến thức liên quan (+10 more)

### Community 29 - "paths"
Cohesion: 0.12
Nodes (17): compilerOptions, paths, plugins, @aetheria/animation-engine, @aetheria/assessment-engine, @aetheria/astronomy-engine, @aetheria/biology-engine, @aetheria/chemistry-engine (+9 more)

### Community 30 - "steps"
Cohesion: 0.12
Nodes (16): jobs, verify, name, on, pull_request, push, branches, branches (+8 more)

### Community 31 - "simulation-core/src/index.ts"
Cohesion: 0.33
Nodes (7): ChapterDetailPage(), LaboratoryPage(), SubjectCatalogView(), getChapterBySlug(), getSimulationsBySubject(), LessonCard(), SimulationCard()

### Community 32 - "lessons/[slug]/page.tsx"
Cohesion: 0.36
Nodes (6): AdminContentPage(), load(), publish(), AdminSimulationsPage(), ContentStatus, StatusBadge()

### Community 33 - "Bảng theo dõi 72 bước — Aetheria Academy"
Cohesion: 0.15
Nodes (12): Bảng theo dõi 72 bước — Aetheria Academy (72/72 Đã hoàn thành & Kiểm chứng), Phase 01 — Project Foundation & Knowledge Management, Phase 02 — Design System & Art Direction, Phase 03 — Database & Authentication, Phase 04 — Educational Content Management, Phase 06 — Physics Laboratory, Phase 07 — Chemistry Laboratory, Phase 08 — Mathematics, Biology & Astronomy (+4 more)

### Community 34 - "mathematics-engine/package.json"
Cohesion: 0.19
Nodes (12): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, mathjs@^14.2.1, @aetheria/shared-types, @aetheria/simulation-core, mathjs, main (+4 more)

### Community 35 - "acceptance.test.ts"
Cohesion: 0.31
Nodes (8): PhScaleSim(), handlePhChange(), PythagorasSim(), generateLumiReply(), calculateMolarMass(), evaluatePhState(), analyzeQuadratic(), computePythagoras()

### Community 36 - "Bảng tuần hoàn nguyên tố.md"
Cohesion: 0.18
Nodes (9): Bảng tuần hoàn 118 nguyên tố hóa học, Cân bằng phương trình hóa học, Kiến thức liên quan, Kiểm thử tính đúng đắn, Nguyên lý bảo toàn nguyên tử, Công thức, Kiến thức liên quan, Môi trường mô phỏng (`CHE14`) (+1 more)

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

### Community 43 - "ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất"
Cohesion: 0.50
Nodes (4): ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất, Bối cảnh, Hệ quả, Quyết định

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

### Community 52 - "elements.ts"
Cohesion: 0.11
Nodes (21): exclude, extends, include, buildShellsAndConfig(), ChemicalElement, ElementCategory, getElementByNumber(), getElementBySymbol() (+13 more)

### Community 54 - "acceptance.test.ts"
Cohesion: 0.22
Nodes (8): CHEMICAL_EQUATIONS, ELEMENT_BY_PROTON, evaluateParametricChemistry(), PARAMETRIC_CHEMISTRY_MODELS, ParametricChemistrySpec, Solid3DType, ParametricPhysicsSpec, SimulationParameterSpec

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

### Community 63 - "AppShell.tsx"
Cohesion: 0.40
Nodes (3): AppShell(), EXPLORE_LINKS, PRIMARY_NAV

### Community 64 - "Con lắc đơn"
Cohesion: 0.17
Nodes (10): Con lắc đơn, Công thức (góc nhỏ $\theta_0 \le 10^\circ$), Kiến thức liên quan, Kiểm thử tính đúng đắn, Phương trình phi tuyến cho góc lớn, Công thức (quy ước chiều dương hướng xuống), Kiến thức liên quan, Kiểm thử tính đúng đắn (+2 more)

### Community 65 - "classrooms/page.tsx"
Cohesion: 0.32
Nodes (7): Assignment, Classroom, ClassroomsPage(), joinClass(), load(), vote(), Poll

### Community 66 - "Định luật I Newton – Quán tính"
Cohesion: 0.33
Nodes (5): Công thức, Kiến thức liên quan, Mô hình mô phỏng, Mục tiêu học tập, Định luật I Newton – Quán tính

### Community 67 - "Định lý Pythagoras"
Cohesion: 0.18
Nodes (9): Các yếu tố đặc trưng ($a \ne 0$), Hàm số bậc hai $y = ax^2 + bx + c$, Kiến thức liên quan, Kiểm thử tính đúng đắn, Công thức, Kiến thức liên quan, Kiểm thử tính đúng đắn, Mô hình mô phỏng (`MAT10`) (+1 more)

### Community 68 - "Cấu tạo tế bào.md"
Cohesion: 0.40
Nodes (3): Bào quan trọng tâm, Cấu tạo Tế bào Động vật & Thực vật, Ánh xạ Chương trình Giáo dục Phổ thông 2018

### Community 69 - "@aetheria/animation-engine@*"
Cohesion: 0.33
Nodes (4): @aetheria/animation-engine@*, @aetheria/simulation-core@*, @aetheria/animation-engine, @aetheria/simulation-core

### Community 72 - "PresentationPage"
Cohesion: 0.83
Nodes (4): PresentationPage(), createPoll(), load(), toggleReveal()

### Community 73 - "Hệ thống Thiết kế — Aetheria Academy"
Cohesion: 0.50
Nodes (3): Bảng màu Học viện Cổ điển, Hệ thống Thiết kế — Aetheria Academy, Phông chữ tiếng Việt

### Community 76 - "ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ"
Cohesion: 0.50
Nodes (3): ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ, Lợi ích, Quyết định

### Community 83 - "simulations/[slug]/page.tsx"
Cohesion: 0.50
Nodes (3): SimulationDetailPage(), getSimulationBySlug(), SIMULATION_CATALOG

### Community 88 - "evaluateEquationBalance"
Cohesion: 0.40
Nodes (5): EquationBalancerSim(), updateCoeff(), evaluateEquationBalance(), parseChemicalFormula(), expand()

### Community 112 - "AcademyButton"
Cohesion: 0.11
Nodes (15): ExperimentsPage(), load(), remove(), SavedExp, ReverseSimulationPage(), LoginPage(), RegisterPage(), SettingsPage() (+7 more)

### Community 113 - "InteractiveFormulaPlayground.tsx"
Cohesion: 0.12
Nodes (24): DEFAULT_UNIT_CONVERSIONS, displayToSI(), getUnitOptions(), InteractiveFormulaPlayground(), generatePractice(), handleSaveExperiment(), handleShareConfig(), notify() (+16 more)

### Community 114 - "mathematics-engine/src/index.ts"
Cohesion: 0.20
Nodes (10): ParametricMathSim(), QuadraticGraphSim(), math, numericalDerivative(), PythagorasResult, QuadraticAnalysis, riemannIntegral(), safeEvaluateExpression() (+2 more)

### Community 115 - "vercel.json"
Cohesion: 0.50
Nodes (3): framework, headers, $schema

### Community 119 - "Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)"
Cohesion: 0.33
Nodes (5): 1. Phase Status, 2. Features Implemented & Deep Upgrades Verified, 3. Scientific Validation & Exhaustive Automated Test Results, 4. Graphify & Obsidian Updates, Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)

### Community 120 - "PendulumEngine"
Cohesion: 0.23
Nodes (5): HeroPendulumLab(), PendulumSim(), computePendulumExactPeriod(), computePendulumSmallAnglePeriod(), PendulumEngine

### Community 122 - "UniversalSimulationWorkspace.tsx"
Cohesion: 0.13
Nodes (9): MolecularBuilderSim(), ParametricChemistrySim(), PeriodicTableSim(), getCellBg(), renderTile(), LEARNING_MODES, UniversalSimulationWorkspace(), LearningMode (+1 more)

## Knowledge Gaps
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` connect `Home.md` to `UniversalSimulationWorkspace.tsx`, `simulation-core/src/index.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `validation/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06956521739130435 - nodes in this community are weakly interconnected._
- **Why does `FixedTimestepRunner` connect `UniversalSimulationWorkspace.tsx` to `ProjectileMotionEngine`, `ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất`, `lessons/[slug]/page.tsx`, `Home.md`, `NewtonThirdLawEngine`, `FreeFallEngine`, `OhmLawEngine`, `PendulumEngine`, `simulation-core/src/index.ts`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `ChemistrySimulations.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ChemistrySimulations.tsx`, `UniversalSimulationWorkspace.tsx`, `acceptance.test.ts`, `notebook/page.tsx`, `educational-content/src/index.ts`, `ui/src/index.ts`, `web/package.json`, `lessons/[slug]/page.tsx`, `dependencies`, `AcademyCard`, `design-system/src/index.ts`, `progress/page.tsx`, `assessment-engine/src/index.ts`, `next`, `simulation-core/src/index.ts`, `lessons/[slug]/page.tsx`, `ref_components_subjectcatalogview`, `AppShell.tsx`, `classrooms/page.tsx`, `simulations/[slug]/page.tsx`, `AcademyButton`, `InteractiveFormulaPlayground.tsx`, `UniversalSimulationWorkspace.tsx`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `main.py` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.05832147937411095 - nodes in this community are weakly interconnected._
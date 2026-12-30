# Graph Report - TruongDoanTruongNhom  (2026-12-30)

## Corpus Check
- 187 files · ~134,960 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .example 1, .tsbuildinfo 1)

## Summary
- 1297 nodes · 2451 edges · 119 communities (76 shown, 43 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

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
- ref_lucide_react
- educational-content/src/index.ts
- ValidationResult
- db.ts
- project.yml
- ui/src/index.ts
- web/package.json
- formula-engine/src/index.ts
- Home.md
- dependencies
- simulation-core/src/index.ts
- ParchmentPanel
- react
- shared-types/src/index.ts
- ui/package.json
- SubjectId
- profile/page.tsx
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
- System-Architecture.md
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
- animation-engine/src/index.ts
- FreeFallEngine
- OhmLawEngine
- scripts
- design-system/package.json
- shared-types/package.json
- Aetheria Academy – Học viện Khoa học Kỳ diệu
- AGENTS.md — Aetheria Academy
- formula-battle/page.tsx
- AppShell.tsx
- Con lắc đơn
- Rơi tự do
- Định luật I Newton – Quán tính
- Định lý Pythagoras
- Cấu tạo tế bào.md
- @aetheria/animation-engine@*
- @aetheria/design-system@*
- @aetheria/mathematics-engine@*
- PresentationPage
- Hệ thống Thiết kế — Aetheria Academy
- Hàm số bậc hai $y = ax^2 + bx + c$
- Character-Animation-System.md
- ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ
- Database-Schema.md
- Aetheria Academy – Kho Tri Thức Obsidian
- react-dom@^19.0.0
- @aetheria/educational-content@*
- @aetheria/formula-engine@*
- curriculum-lessons.ts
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
- NewtonThirdLawEngine
- Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)
- PendulumEngine
- UniversalSimulationWorkspace.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 64 edges
2. `AcademyButton()` - 62 edges
3. `AcademyCard()` - 62 edges
4. `next` - 56 edges
5. `BaseSimulationEngine` - 28 edges
6. `SubjectId` - 26 edges
7. `ParchmentPanel()` - 26 edges
8. `GradeLevel` - 23 edges
9. `CharacterDialogue()` - 21 edges
10. `CharacterAvatar()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `Quyết định` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/19-Architecture-Decisions/ADR-001-Monorepo-And-Simulation-Core.md → packages/simulation-core/src/index.ts
- `Phase 05 — Universal Simulation & Formula Engine` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/00-Project/72-Step-Checklist.md → packages/simulation-core/src/index.ts
- `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/09-Simulation-Engine/Universal-Simulation-Architecture.md → packages/simulation-core/src/index.ts
- `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` --references--> `ExperimentRecorder`  [INFERRED]
  docs/Aetheria-Vault/09-Simulation-Engine/Universal-Simulation-Architecture.md → packages/simulation-core/src/index.ts
- `StoredUser` --inherits--> `UserProfile`  [EXTRACTED]
  apps/web/src/lib/db.ts → packages/shared-types/src/index.ts

## Import Cycles
- None detected.

## Communities (119 total, 43 thin omitted)

### Community 0 - "validation/src/index.ts"
Cohesion: 0.09
Nodes (9): assignmentCreateSchema, classroomCreateSchema, contentAdminSchema, experimentSaveSchema, forgotPasswordSchema, loginSchema, noteCreateSchema, onboardingSchema (+1 more)

### Community 1 - "ChemistrySimulations.tsx"
Cohesion: 0.10
Nodes (26): ATOM_COLORS, CATEGORY_COLORS, CustomAtom, CustomBond, MAX_VALENCE, ParametricChemistrySim(), PeriodicMode, VirtualChemistryLabSim() (+18 more)

### Community 2 - "main.py"
Cohesion: 0.11
Nodes (19): api_free_fall(), api_newton2(), api_pendulum(), api_projectile(), api_quadratic(), FreeFallRequest, health(), Newton2Request (+11 more)

### Community 3 - "scripts"
Cohesion: 0.06
Nodes (32): nextConfig, description, devDependencies, @playwright/test@^1.52.0, @types/node@^22.14.0, typescript@^5.8.2, vitest@^3.1.1, engines (+24 more)

### Community 4 - "physics-engine/src/index.ts"
Cohesion: 0.08
Nodes (28): CartKinematics, FallBodyState, FreeFallParameters, FreeFallResults, FreeFallState, Newton1Parameters, Newton1Results, Newton1State (+20 more)

### Community 5 - "UniversalSimulationWorkspace.tsx"
Cohesion: 0.11
Nodes (12): Newton1Sim(), Newton2Sim(), ParametricPhysicsDiagram(), ParametricPhysicsSim(), PendulumSim(), ProjectileSim(), SimCallbacks, Phase 05 — Universal Simulation & Formula Engine (+4 more)

### Community 6 - "acceptance.test.ts"
Cohesion: 0.12
Nodes (16): AstronomyObservatorySim(), exclude, extends, include, classifyOrbitType(), computeMoonPhase(), createInitialOrbit(), MoonPhaseInfo (+8 more)

### Community 7 - "BaseSimulationEngine"
Cohesion: 0.11
Nodes (4): ExperimentData, ExperimentSnapshot, BaseSimulationEngine, ExperimentRecorder

### Community 8 - "compilerOptions"
Cohesion: 0.07
Nodes (30): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+22 more)

### Community 9 - "ref_lucide_react"
Cohesion: 0.12
Nodes (14): ReverseSimulationPage(), NotebookPage(), createNote(), deleteNote(), load(), NoteItem, Poll, DIFF_LABELS (+6 more)

### Community 10 - "educational-content/src/index.ts"
Cohesion: 0.11
Nodes (17): AchievementsPage(), ACADEMY_LEVELS, ACHIEVEMENTS, CHAPTERS, CORE_ACHIEVEMENTS, CORE_SCIENTISTS, DAILY_DISCOVERY_QUESTIONS, EDUCATIONAL_CONCEPT_GRAPH (+9 more)

### Community 11 - "ValidationResult"
Cohesion: 0.12
Nodes (3): NewtonFirstLawEngine, ProjectileMotionEngine, ValidationResult

### Community 12 - "db.ts"
Cohesion: 0.11
Nodes (18): getCurrentUser(), GUEST_PROFILE, SESSION_COOKIE, verifySessionToken(), AetheriaDatabase, AuditLogEntry, awardXpOnce(), createSeedDatabase() (+10 more)

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "ui/src/index.ts"
Cohesion: 0.25
Nodes (10): ACADEMY_CHARACTERS, CharacterAnimationState, CharacterAvatarProps, AcademyButtonProps, AchievementBadge(), ExperimentToolbar(), ProgressRing(), ScientificInput() (+2 more)

### Community 15 - "web/package.json"
Cohesion: 0.12
Nodes (22): devDependencies, eslint@^9.24.0, eslint-config-next@^15.2.4, tailwindcss@^4.1.3, @tailwindcss/postcss@^4.1.3, @types/katex@^0.16.7, @types/react@^19.0.12, @types/react-dom@^19.0.4 (+14 more)

### Community 16 - "formula-engine/src/index.ts"
Cohesion: 0.27
Nodes (6): ARCHETYPE_HINTS, FormulaToWorldPage(), SAMPLE_FORMULAS, getFormulaBySlug(), parseFormulaToWorld(), recharts

### Community 17 - "Home.md"
Cohesion: 0.11
Nodes (8): Giao diện API & Next.js Route Handlers, Trò chơi hóa & Phòng học Cá nhân, Kiến trúc Trợ lý Học tập Lumi AI, Chiến lược Kiểm thử & Xác thực Khoa học, Triển khai, CI/CD, Sao lưu & Khôi phục, Chu trình Sư phạm 7 Bước, Nhật ký Phát triển — Phase 01: Foundation & Knowledge Management, Danh mục Tài nguyên Đồ họa Gốc

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @aetheria/assessment-engine@*, @aetheria/astronomy-engine@*, @aetheria/biology-engine@*, @aetheria/chemistry-engine@*, @aetheria/physics-engine@*, @aetheria/validation@*, clsx@^2.1.1 (+14 more)

### Community 19 - "simulation-core/src/index.ts"
Cohesion: 0.17
Nodes (11): SimulationCatalogEntry, ASTRONOMY_CATALOG, ASTRONOMY_SPECS, BIOLOGY_CATALOG, BIOLOGY_SPECS, CHEMISTRY_CATALOG, EXTRA_CHEMISTRY_SPECS, EXTRA_MATH_SPECS (+3 more)

### Community 20 - "ParchmentPanel"
Cohesion: 0.14
Nodes (15): Assignment, Classroom, ClassroomsPage(), joinClass(), load(), vote(), Poll, FormulaDetailPage() (+7 more)

### Community 21 - "react"
Cohesion: 0.15
Nodes (11): GeometryPage(), GraphingPage(), MoleculesPage(), OnboardingPage(), SUBJECT_CHOICES, PeriodicTablePage(), ScientistDetailPage(), getScientistBySlug() (+3 more)

### Community 22 - "shared-types/src/index.ts"
Cohesion: 0.10
Nodes (16): AETHERIA_COLORS, AETHERIA_RADII, AETHERIA_SHADOWS, AETHERIA_TYPOGRAPHY, SubjectTheme, TimeMachineEraTheme, DifficultyLevel, FormulaRearrangement (+8 more)

### Community 23 - "ui/package.json"
Cohesion: 0.13
Nodes (20): dependencies, @aetheria/animation-engine@*, @aetheria/design-system@*, @aetheria/shared-types@*, clsx@^2.1.1, katex@^0.16.21, lucide-react@^0.487.0, tailwind-merge@^3.2.0 (+12 more)

### Community 24 - "SubjectId"
Cohesion: 0.12
Nodes (16): StoredClassroom, StoredContentEntry, StoredExperiment, StoredNote, AchievementBadgeSpec, ChapterDefinition, GradeCurriculumSummary, CompactFormulaSpec (+8 more)

### Community 25 - "profile/page.tsx"
Cohesion: 0.17
Nodes (6): StudentDashboardPage(), ProfilePage(), SUBJECT_META, computeLevelFromXp(), WHAT_IF_SCENARIOS, UserProfile

### Community 26 - "assessment-engine/src/index.ts"
Cohesion: 0.14
Nodes (16): POST(), DIFF_LABELS, PracticePage(), checkOne(), getQuizById(), GradedQuestionResult, gradeQuestion(), gradeQuiz() (+8 more)

### Community 27 - "next"
Cohesion: 0.18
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
Cohesion: 0.19
Nodes (10): ChapterDetailPage(), LaboratoryPage(), SimulationDetailPage(), SubjectCatalogView(), getChapterBySlug(), getSimulationBySlug(), getSimulationsBySubject(), SIMULATION_CATALOG (+2 more)

### Community 32 - "lessons/[slug]/page.tsx"
Cohesion: 0.23
Nodes (9): AdminContentPage(), load(), publish(), AdminSimulationsPage(), LessonDetailPage(), getLessonBySlug(), ContentStatus, BookNavigation() (+1 more)

### Community 33 - "Bảng theo dõi 72 bước — Aetheria Academy"
Cohesion: 0.15
Nodes (12): Bảng theo dõi 72 bước — Aetheria Academy (72/72 Đã hoàn thành & Kiểm chứng), Phase 01 — Project Foundation & Knowledge Management, Phase 02 — Design System & Art Direction, Phase 03 — Database & Authentication, Phase 04 — Educational Content Management, Phase 06 — Physics Laboratory, Phase 07 — Chemistry Laboratory, Phase 08 — Mathematics, Biology & Astronomy (+4 more)

### Community 34 - "mathematics-engine/package.json"
Cohesion: 0.19
Nodes (12): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, mathjs@^14.2.1, @aetheria/shared-types, @aetheria/simulation-core, mathjs, main (+4 more)

### Community 35 - "acceptance.test.ts"
Cohesion: 0.31
Nodes (9): PhScaleSim(), handlePhChange(), generateLumiReply(), calculateMolarMass(), evaluatePhState(), analyzeQuadratic(), computePythagoras(), computePendulumExactPeriod() (+1 more)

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

### Community 43 - "System-Architecture.md"
Cohesion: 0.20
Nodes (7): Kiến trúc Hệ thống Aetheria Academy, Nguyên tắc thiết kế cốt lõi, Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`), ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất, Bối cảnh, Hệ quả, Quyết định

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
Cohesion: 0.18
Nodes (12): buildShellsAndConfig(), ChemicalElement, ElementCategory, getElementByNumber(), getElementBySymbol(), MatterState, PERIODIC_ELEMENTS, RAW_ELEMENTS (+4 more)

### Community 54 - "animation-engine/src/index.ts"
Cohesion: 0.33
Nodes (5): AcademyCharacterProfile, ALL_CHARACTER_STATES, CHARACTER_STATE_SPECS, CharacterMotionSpec, CharacterId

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
Cohesion: 0.40
Nodes (5): Con lắc đơn, Công thức (góc nhỏ $\theta_0 \le 10^\circ$), Kiến thức liên quan, Kiểm thử tính đúng đắn, Phương trình phi tuyến cho góc lớn

### Community 65 - "Rơi tự do"
Cohesion: 0.40
Nodes (5): Công thức (quy ước chiều dương hướng xuống), Kiến thức liên quan, Kiểm thử tính đúng đắn, Mô hình mô phỏng (`PHY04`), Rơi tự do

### Community 66 - "Định luật I Newton – Quán tính"
Cohesion: 0.40
Nodes (5): Công thức, Kiến thức liên quan, Mô hình mô phỏng, Mục tiêu học tập, Định luật I Newton – Quán tính

### Community 67 - "Định lý Pythagoras"
Cohesion: 0.40
Nodes (5): Công thức, Kiến thức liên quan, Kiểm thử tính đúng đắn, Mô hình mô phỏng (`MAT10`), Định lý Pythagoras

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

### Community 74 - "Hàm số bậc hai $y = ax^2 + bx + c$"
Cohesion: 0.50
Nodes (4): Các yếu tố đặc trưng ($a \ne 0$), Hàm số bậc hai $y = ax^2 + bx + c$, Kiến thức liên quan, Kiểm thử tính đúng đắn

### Community 76 - "ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ"
Cohesion: 0.50
Nodes (3): ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ, Lợi ích, Quyết định

### Community 78 - "Aetheria Academy – Kho Tri Thức Obsidian"
Cohesion: 0.67
Nodes (3): Aetheria Academy – Kho Tri Thức Obsidian, Biểu đồ liên kết khái niệm cốt lõi, Bản đồ thư mục

### Community 83 - "curriculum-lessons.ts"
Cohesion: 0.25
Nodes (8): clampGrade(), CURRICULUM_EXTRA_LESSONS, CurriculumSeed, SEEDS, SUBJECT_GUIDE, SUBJECT_QUIZ, TRACKS, LessonDefinition

### Community 88 - "evaluateEquationBalance"
Cohesion: 0.40
Nodes (5): EquationBalancerSim(), updateCoeff(), evaluateEquationBalance(), parseChemicalFormula(), expand()

### Community 112 - "AcademyButton"
Cohesion: 0.11
Nodes (22): AcademyMapPage(), BUILDINGS, ExperimentsPage(), load(), remove(), SavedExp, ScienceDetectivePage(), TimeMachinePage() (+14 more)

### Community 113 - "InteractiveFormulaPlayground.tsx"
Cohesion: 0.16
Nodes (18): DEFAULT_UNIT_CONVERSIONS, displayToSI(), getUnitOptions(), InteractiveFormulaPlayground(), generatePractice(), handleSaveExperiment(), handleShareConfig(), notify() (+10 more)

### Community 114 - "mathematics-engine/src/index.ts"
Cohesion: 0.14
Nodes (18): BiologyModelSim(), Geometry3DSim(), ParametricMathSim(), QuadraticGraphSim(), SOLIDS_LIST, ThreeSolidViewport(), computeMendelianPunnett(), getBiologyModel() (+10 more)

### Community 119 - "Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)"
Cohesion: 0.33
Nodes (5): 1. Phase Status, 2. Features Implemented & Deep Upgrades Verified, 3. Scientific Validation & Exhaustive Automated Test Results, 4. Graphify & Obsidian Updates, Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)

### Community 122 - "UniversalSimulationWorkspace.tsx"
Cohesion: 0.11
Nodes (9): MolecularBuilderSim(), PeriodicTableSim(), getCellBg(), renderTile(), PythagorasSim(), LEARNING_MODES, UniversalSimulationWorkspace(), LearningMode (+1 more)

## Knowledge Gaps
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` connect `System-Architecture.md` to `UniversalSimulationWorkspace.tsx`, `BaseSimulationEngine`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `validation/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08677098150782361 - nodes in this community are weakly interconnected._
- **Why does `FixedTimestepRunner` connect `UniversalSimulationWorkspace.tsx` to `ref_lucide_react`, `System-Architecture.md`, `NewtonThirdLawEngine`, `FreeFallEngine`, `OhmLawEngine`, `simulation-core/src/index.ts`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `ChemistrySimulations.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09885057471264368 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ChemistrySimulations.tsx`, `UniversalSimulationWorkspace.tsx`, `ref_lucide_react`, `educational-content/src/index.ts`, `ui/src/index.ts`, `web/package.json`, `formula-engine/src/index.ts`, `dependencies`, `ParchmentPanel`, `profile/page.tsx`, `assessment-engine/src/index.ts`, `next`, `simulation-core/src/index.ts`, `lessons/[slug]/page.tsx`, `ref_components_subjectcatalogview`, `formula-battle/page.tsx`, `AppShell.tsx`, `AcademyButton`, `InteractiveFormulaPlayground.tsx`, `mathematics-engine/src/index.ts`, `UniversalSimulationWorkspace.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `main.py` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.05832147937411095 - nodes in this community are weakly interconnected._
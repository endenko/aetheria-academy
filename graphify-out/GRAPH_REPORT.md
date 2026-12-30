# Graph Report - TruongDoanTruongNhom  (2026-12-30)

## Corpus Check
- 188 files · ~147,714 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 4, .example 1)

## Summary
- 1320 nodes · 2458 edges · 129 communities (84 shown, 45 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a7a33c25`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- validation/src/index.ts
- shared-types/src/index.ts
- main.py
- scripts
- physics-engine/src/index.ts
- FixedTimestepRunner
- MathBioAstroSimulations.tsx
- BaseSimulationEngine
- compilerOptions
- notebook/page.tsx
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
- design-system/src/index.ts
- ui/package.json
- SubjectId
- ref_lucide_react
- assessment-engine/src/index.ts
- next
- Định luật II Newton
- paths
- steps
- SubjectCatalogView.tsx
- UniversalSimulationWorkspace.tsx
- Bảng theo dõi 72 bước — Aetheria Academy
- mathematics-engine/package.json
- tsconfig.json
- Cân bằng phương trình hóa học
- ref_components_subjectcatalogview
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
- chemistry-engine/src/index.ts
- NewtonSecondLawEngine
- ExperimentsPage
- FreeFallEngine
- OhmLawEngine
- scripts
- design-system/package.json
- shared-types/package.json
- Aetheria Academy – Học viện Khoa học Kỳ diệu
- AGENTS.md — Aetheria Academy
- simulation-core/src/index.ts
- lessons/[slug]/page.tsx
- Con lắc đơn
- classrooms/page.tsx
- Định luật I Newton – Quán tính
- Định lý Pythagoras
- Cấu tạo tế bào.md
- @aetheria/animation-engine@*
- Thang pH và Chất chỉ thị màu
- @aetheria/mathematics-engine@*
- PresentationPage
- Hệ thống Thiết kế — Aetheria Academy
- ProjectileMotionEngine
- Character-Animation-System.md
- ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ
- Database-Schema.md
- Aetheria Academy – Kho Tri Thức Obsidian
- react-dom@^19.0.0
- @aetheria/simulation-core@*
- @aetheria/formula-engine@*
- @aetheria/validation@*
- @aetheria/shared-types@*
- clsx@^2.1.1
- recharts
- lucide-react@^0.487.0
- engines.test.ts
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
- AcademyCard
- InteractiveFormulaPlayground.tsx
- packages_ui_src_index_academybutton
- vercel.json
- animation-engine/src/index.ts
- simulation-core/src/index.ts
- NewtonThirdLawEngine
- Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)
- acceptance.test.ts
- PhysicsSimulations.tsx
- ChemistrySimulations.tsx
- mathematics-engine/src/index.ts
- academy/page.tsx
- EquationBalancerSim
- .recordPoint
- SettingsPage
- TeacherAssignmentsPage

## God Nodes (most connected - your core abstractions)
1. `react` - 64 edges
2. `next` - 57 edges
3. `AcademyCard()` - 46 edges
4. `AcademyButton()` - 45 edges
5. `BaseSimulationEngine` - 28 edges
6. `SubjectId` - 28 edges
7. `GradeLevel` - 23 edges
8. `CharacterDialogue()` - 19 edges
9. `ParchmentPanel()` - 18 edges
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

## Communities (129 total, 45 thin omitted)

### Community 0 - "validation/src/index.ts"
Cohesion: 0.08
Nodes (11): TutorContext, assignmentCreateSchema, classroomCreateSchema, contentAdminSchema, experimentSaveSchema, forgotPasswordSchema, loginSchema, noteCreateSchema (+3 more)

### Community 1 - "shared-types/src/index.ts"
Cohesion: 0.15
Nodes (10): QUICK_PROMPTS, TutorPage(), ConceptNode, DifficultyLevel, LearningMode, LessonSection, QuestionType, TutorMessage (+2 more)

### Community 2 - "main.py"
Cohesion: 0.11
Nodes (19): api_free_fall(), api_newton2(), api_pendulum(), api_projectile(), api_quadratic(), FreeFallRequest, health(), Newton2Request (+11 more)

### Community 3 - "scripts"
Cohesion: 0.06
Nodes (31): nextConfig, description, devDependencies, @playwright/test@^1.52.0, @types/node@^22.14.0, typescript@^5.8.2, vitest@^3.1.1, engines (+23 more)

### Community 4 - "physics-engine/src/index.ts"
Cohesion: 0.08
Nodes (26): CartKinematics, FallBodyState, FreeFallParameters, FreeFallResults, FreeFallState, Newton1Parameters, Newton1Results, Newton1State (+18 more)

### Community 5 - "FixedTimestepRunner"
Cohesion: 0.19
Nodes (5): HeroPendulumLab(), PendulumSim(), Phase 05 — Universal Simulation & Formula Engine, PendulumEngine, FixedTimestepRunner

### Community 6 - "MathBioAstroSimulations.tsx"
Cohesion: 0.16
Nodes (15): AstronomyObservatorySim(), BiologyModelSim(), Geometry3DSim(), SOLIDS_LIST, ThreeSolidViewport(), classifyOrbitType(), computeMoonPhase(), createInitialOrbit() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.07
Nodes (30): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+22 more)

### Community 9 - "notebook/page.tsx"
Cohesion: 0.38
Nodes (5): NotebookPage(), createNote(), deleteNote(), load(), NoteItem

### Community 10 - "educational-content/src/index.ts"
Cohesion: 0.14
Nodes (13): StudentDashboardPage(), ProfilePage(), computeLevelFromXp(), CORE_ACHIEVEMENTS, CORE_SCIENTISTS, DAILY_DISCOVERY_QUESTIONS, EXTRA_BADGE_TOPICS, EXTRA_SCIENTISTS (+5 more)

### Community 11 - "ValidationResult"
Cohesion: 0.18
Nodes (3): Newton1Sim(), NewtonFirstLawEngine, ValidationResult

### Community 12 - "db.ts"
Cohesion: 0.12
Nodes (18): getCurrentUser(), GUEST_PROFILE, SESSION_COOKIE, verifySessionToken(), AetheriaDatabase, AuditLogEntry, awardXpOnce(), createSeedDatabase() (+10 more)

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "ui/src/index.ts"
Cohesion: 0.17
Nodes (18): AchievementsPage(), LibraryPage(), ACADEMY_CHARACTERS, CharacterAnimationState, CharacterAvatarProps, AcademyButtonProps, AchievementBadge(), BookNavigation() (+10 more)

### Community 15 - "web/package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.24.0, eslint-config-next@^15.2.4, tailwindcss@^4.1.3, @tailwindcss/postcss@^4.1.3, @types/katex@^0.16.7, @types/node@^22.14.0, @types/react@^19.0.12 (+16 more)

### Community 16 - "formula-engine/src/index.ts"
Cohesion: 0.12
Nodes (12): FormulasPage(), FAQ_ITEMS, LEARNING_CYCLE, GRADE_LEVELS, FORMULA_LIBRARY, FormulaEvaluationResult, FormulaToWorldMatch, math (+4 more)

### Community 17 - "Home.md"
Cohesion: 0.11
Nodes (9): Giao diện API & Next.js Route Handlers, Bảng tuần hoàn 118 nguyên tố hóa học, Trò chơi hóa & Phòng học Cá nhân, Kiến trúc Trợ lý Học tập Lumi AI, Chiến lược Kiểm thử & Xác thực Khoa học, Triển khai, CI/CD, Sao lưu & Khôi phục, Chu trình Sư phạm 7 Bước, Nhật ký Phát triển — Phase 01: Foundation & Knowledge Management (+1 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aetheria/assessment-engine@*, @aetheria/astronomy-engine@*, @aetheria/biology-engine@*, @aetheria/chemistry-engine@*, @aetheria/educational-content@*, @aetheria/physics-engine@*, @aetheria/ui@* (+15 more)

### Community 19 - "simulation-core/src/index.ts"
Cohesion: 0.18
Nodes (10): ASTRONOMY_CATALOG, ASTRONOMY_SPECS, BIOLOGY_CATALOG, BIOLOGY_SPECS, CHEMISTRY_CATALOG, EXTRA_CHEMISTRY_SPECS, EXTRA_MATH_SPECS, EXTRA_PHYSICS_SPECS (+2 more)

### Community 20 - "ParchmentPanel"
Cohesion: 0.20
Nodes (10): AdminContentPage(), load(), publish(), WhatIfPage(), HistoryPage(), ScientistDetailPage(), getScientistBySlug(), SCIENTISTS (+2 more)

### Community 21 - "react"
Cohesion: 0.15
Nodes (9): GeometryPage(), GraphingPage(), MoleculesPage(), OnboardingPage(), SUBJECT_CHOICES, PeriodicTablePage(), Poll, PRESENTATION_DECKS (+1 more)

### Community 22 - "design-system/src/index.ts"
Cohesion: 0.18
Nodes (10): TimeMachinePage(), KnowledgeMapPage(), AETHERIA_COLORS, AETHERIA_RADII, AETHERIA_SHADOWS, AETHERIA_TYPOGRAPHY, SUBJECT_THEMES, SubjectTheme (+2 more)

### Community 23 - "ui/package.json"
Cohesion: 0.13
Nodes (20): dependencies, @aetheria/animation-engine@*, @aetheria/design-system@*, @aetheria/shared-types@*, clsx@^2.1.1, katex@^0.16.21, lucide-react@^0.487.0, tailwind-merge@^3.2.0 (+12 more)

### Community 24 - "SubjectId"
Cohesion: 0.12
Nodes (17): StoredClassroom, StoredContentEntry, StoredExperiment, StoredNote, CurriculumSeed, AchievementBadgeSpec, ChapterDefinition, GradeCurriculumSummary (+9 more)

### Community 25 - "ref_lucide_react"
Cohesion: 0.17
Nodes (6): SavedExp, buildArcPoints(), FormulaBattlePage(), AppShell(), EXPLORE_LINKS, PRIMARY_NAV

### Community 26 - "assessment-engine/src/index.ts"
Cohesion: 0.21
Nodes (10): POST(), DIFF_LABELS, QuizDetailPage(), getQuizById(), GradedQuestionResult, gradeQuiz(), MISCONCEPTION_EXPLANATIONS, QuizGradeReport (+2 more)

### Community 27 - "next"
Cohesion: 0.36
Nodes (4): AdminSimulationsPage(), LaboratoryPage(), getCatalogStats(), next

### Community 28 - "Định luật II Newton"
Cohesion: 0.11
Nodes (18): Biến đầu ra, Biến đầu vào, Bài tập vận dụng, Câu hỏi dự đoán, Công thức, Giải thích lý thuyết, Hoạt ảnh, Kiến thức liên quan (+10 more)

### Community 29 - "paths"
Cohesion: 0.12
Nodes (17): compilerOptions, paths, plugins, @aetheria/animation-engine, @aetheria/assessment-engine, @aetheria/astronomy-engine, @aetheria/biology-engine, @aetheria/chemistry-engine (+9 more)

### Community 30 - "steps"
Cohesion: 0.12
Nodes (16): jobs, verify, name, on, pull_request, push, branches, branches (+8 more)

### Community 31 - "SubjectCatalogView.tsx"
Cohesion: 0.24
Nodes (3): ChapterDetailPage(), CHAPTERS, getChapterBySlug()

### Community 32 - "UniversalSimulationWorkspace.tsx"
Cohesion: 0.14
Nodes (8): PeriodicTableSim(), getCellBg(), renderTile(), ParametricMathSim(), PythagorasSim(), QuadraticGraphSim(), LEARNING_MODES, UniversalSimulationWorkspace()

### Community 33 - "Bảng theo dõi 72 bước — Aetheria Academy"
Cohesion: 0.15
Nodes (12): Bảng theo dõi 72 bước — Aetheria Academy (72/72 Đã hoàn thành & Kiểm chứng), Phase 01 — Project Foundation & Knowledge Management, Phase 02 — Design System & Art Direction, Phase 03 — Database & Authentication, Phase 04 — Educational Content Management, Phase 06 — Physics Laboratory, Phase 07 — Chemistry Laboratory, Phase 08 — Mathematics, Biology & Astronomy (+4 more)

### Community 34 - "mathematics-engine/package.json"
Cohesion: 0.19
Nodes (12): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, mathjs@^14.2.1, @aetheria/shared-types, @aetheria/simulation-core, mathjs, main (+4 more)

### Community 35 - "tsconfig.json"
Cohesion: 0.22
Nodes (7): exclude, extends, include, BIOLOGY_MODELS, BiologyHotspot, BiologyModelSpec, PunnettResult

### Community 36 - "Cân bằng phương trình hóa học"
Cohesion: 0.50
Nodes (4): Cân bằng phương trình hóa học, Kiến thức liên quan, Kiểm thử tính đúng đắn, Nguyên lý bảo toàn nguyên tử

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

### Community 52 - "chemistry-engine/src/index.ts"
Cohesion: 0.10
Nodes (25): buildShellsAndConfig(), ChemicalElement, ElementCategory, getElementByNumber(), getElementBySymbol(), MatterState, PERIODIC_ELEMENTS, RAW_ELEMENTS (+17 more)

### Community 54 - "ExperimentsPage"
Cohesion: 0.67
Nodes (3): ExperimentsPage(), load(), remove()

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

### Community 63 - "lessons/[slug]/page.tsx"
Cohesion: 0.14
Nodes (8): ARCHETYPE_HINTS, FormulaToWorldPage(), SAMPLE_FORMULAS, FormulaDetailPage(), LessonDetailPage(), getLessonBySlug(), getFormulaBySlug(), parseFormulaToWorld()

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
Nodes (4): @aetheria/animation-engine@*, @aetheria/design-system@*, @aetheria/animation-engine, @aetheria/design-system

### Community 70 - "Thang pH và Chất chỉ thị màu"
Cohesion: 0.50
Nodes (4): Công thức, Kiến thức liên quan, Môi trường mô phỏng (`CHE14`), Thang pH và Chất chỉ thị màu

### Community 72 - "PresentationPage"
Cohesion: 0.47
Nodes (4): PresentationPage(), createPoll(), load(), toggleReveal()

### Community 73 - "Hệ thống Thiết kế — Aetheria Academy"
Cohesion: 0.50
Nodes (3): Bảng màu Học viện Cổ điển, Hệ thống Thiết kế — Aetheria Academy, Phông chữ tiếng Việt

### Community 76 - "ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ"
Cohesion: 0.50
Nodes (3): ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ, Lợi ích, Quyết định

### Community 78 - "Aetheria Academy – Kho Tri Thức Obsidian"
Cohesion: 0.67
Nodes (3): Aetheria Academy – Kho Tri Thức Obsidian, Biểu đồ liên kết khái niệm cốt lõi, Bản đồ thư mục

### Community 88 - "engines.test.ts"
Cohesion: 0.15
Nodes (12): DIFF_LABELS, PracticePage(), checkOne(), gradeQuestion(), buildQuestionBank(), filterPracticeQuestions(), PRACTICE_QUESTION_BANK, ACADEMY_LEVELS (+4 more)

### Community 112 - "AcademyCard"
Cohesion: 0.15
Nodes (14): ReverseSimulationPage(), ScienceDetectivePage(), ForgotPasswordPage(), LoginPage(), RegisterPage(), TeacherDashboardPage(), createClassroom(), load() (+6 more)

### Community 113 - "InteractiveFormulaPlayground.tsx"
Cohesion: 0.21
Nodes (12): DEFAULT_UNIT_CONVERSIONS, displayToSI(), getUnitOptions(), InteractiveFormulaPlayground(), generatePractice(), handleSaveExperiment(), handleShareConfig(), notify() (+4 more)

### Community 114 - "packages_ui_src_index_academybutton"
Cohesion: 0.20
Nodes (4): SUBJECT_META, QUIZ_BANK, LESSONS, STUDY_ROOM_ITEMS

### Community 115 - "vercel.json"
Cohesion: 0.50
Nodes (3): framework, headers, $schema

### Community 116 - "animation-engine/src/index.ts"
Cohesion: 0.15
Nodes (12): AcademyCharacterProfile, ALL_CHARACTER_STATES, CHARACTER_STATE_SPECS, CharacterMotionSpec, clampGrade(), CURRICULUM_EXTRA_LESSONS, SEEDS, SUBJECT_GUIDE (+4 more)

### Community 117 - "simulation-core/src/index.ts"
Cohesion: 0.19
Nodes (7): SimulationDetailPage(), SimulationCatalogEntry, getMvpSimulations(), getSimulationBySlug(), getSimulationsBySubject(), SIMULATION_CATALOG, VIEWPORTS

### Community 119 - "Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)"
Cohesion: 0.33
Nodes (5): 1. Phase Status, 2. Features Implemented & Deep Upgrades Verified, 3. Scientific Validation & Exhaustive Automated Test Results, 4. Graphify & Obsidian Updates, Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)

### Community 120 - "acceptance.test.ts"
Cohesion: 0.27
Nodes (10): generateLumiReply(), computeMendelianPunnett(), calculateMolarMass(), CHEMICAL_EQUATIONS, evaluateFormula(), analyzeQuadratic(), computePythagoras(), Solid3DType (+2 more)

### Community 121 - "PhysicsSimulations.tsx"
Cohesion: 0.22
Nodes (6): ParametricPhysicsDiagram(), ParametricPhysicsSim(), SimCallbacks, FALL_OBJECTS, FallObjectKey, PLANET_GRAVITIES

### Community 122 - "ChemistrySimulations.tsx"
Cohesion: 0.11
Nodes (20): ATOM_COLORS, CATEGORY_COLORS, CustomAtom, CustomBond, MAX_VALENCE, MolecularBuilderSim(), ParametricChemistryDiagram(), ParametricChemistrySim() (+12 more)

### Community 123 - "mathematics-engine/src/index.ts"
Cohesion: 0.27
Nodes (8): math, numericalDerivative(), PythagorasResult, QuadraticAnalysis, riemannIntegral(), safeEvaluateExpression(), sampleFunctionGraph(), Solid3DMeasurement

### Community 124 - "academy/page.tsx"
Cohesion: 0.33
Nodes (4): AcademyMapPage(), BuildingMiniIcon(), BUILDINGS, CampusBuilding

### Community 125 - "EquationBalancerSim"
Cohesion: 0.40
Nodes (5): EquationBalancerSim(), updateCoeff(), evaluateEquationBalance(), parseChemicalFormula(), expand()

### Community 127 - "SettingsPage"
Cohesion: 1.00
Nodes (3): SettingsPage(), applyPrefsToDocument(), save()

### Community 128 - "TeacherAssignmentsPage"
Cohesion: 1.00
Nodes (3): TeacherAssignmentsPage(), load(), submit()

## Knowledge Gaps
- **45 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ref_components_subjectcatalogview` to `shared-types/src/index.ts`, `FixedTimestepRunner`, `MathBioAstroSimulations.tsx`, `notebook/page.tsx`, `educational-content/src/index.ts`, `ui/src/index.ts`, `web/package.json`, `formula-engine/src/index.ts`, `dependencies`, `ParchmentPanel`, `react`, `design-system/src/index.ts`, `ref_lucide_react`, `assessment-engine/src/index.ts`, `next`, `SubjectCatalogView.tsx`, `UniversalSimulationWorkspace.tsx`, `lessons/[slug]/page.tsx`, `classrooms/page.tsx`, `engines.test.ts`, `AcademyCard`, `InteractiveFormulaPlayground.tsx`, `packages_ui_src_index_academybutton`, `simulation-core/src/index.ts`, `PhysicsSimulations.tsx`, `ChemistrySimulations.tsx`, `academy/page.tsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `validation/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0753045404208195 - nodes in this community are weakly interconnected._
- **Why does `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` connect `System-Architecture.md` to `FixedTimestepRunner`, `simulation-core/src/index.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `main.py` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Why does `FixedTimestepRunner` connect `FixedTimestepRunner` to `ProjectileMotionEngine`, `ValidationResult`, `System-Architecture.md`, `NewtonSecondLawEngine`, `NewtonThirdLawEngine`, `FreeFallEngine`, `OhmLawEngine`, `PhysicsSimulations.tsx`, `simulation-core/src/index.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.06190476190476191 - nodes in this community are weakly interconnected._
- **Should `physics-engine/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07671957671957672 - nodes in this community are weakly interconnected._
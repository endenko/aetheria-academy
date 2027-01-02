# Graph Report - TruongDoanTruongNhom  (2027-01-02)

## Corpus Check
- 198 files · ~199,754 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 4, .example 1)

## Summary
- 1417 nodes · 2712 edges · 133 communities (90 shown, 43 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8c2f59ca`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- validation/src/index.ts
- academy/page.tsx
- main.py
- scripts
- physics-engine/src/index.ts
- FixedTimestepRunner
- comprehensive-science.test.ts
- BaseSimulationEngine
- compilerOptions
- notebook/page.tsx
- packages_ui_src_index_academybutton
- ValidationResult
- GradeLevel
- project.yml
- QuickSearchModal.tsx
- web/package.json
- next
- Home.md
- dependencies
- simulation-core/src/index.ts
- shared-types/src/index.ts
- react
- design-system/src/index.ts
- ui/package.json
- Con lắc đơn
- Định luật I Newton – Quán tính
- assessment-engine/src/index.ts
- TeacherDashboardPage
- Định luật II Newton
- paths
- steps
- CharacterDialogue
- UniversalSimulationWorkspace
- Bảng theo dõi 72 bước — Aetheria Academy
- mathematics-engine/package.json
- comprehensive-science.test.ts
- Bảng tuần hoàn nguyên tố.md
- PeriodicTableSim
- astronomy-engine/package.json
- biology-engine/package.json
- chemistry-engine/package.json
- formula-engine/package.json
- physics-engine/package.json
- UniversalSimulationWorkspace.tsx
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
- next.config.ts
- lessons/[slug]/page.tsx
- packages_ui_src_index_academybutton
- ui/src/index.ts
- scientists/[slug]/page.tsx
- Định lý Pythagoras
- Cấu tạo tế bào.md
- @aetheria/animation-engine@*
- ExperimentRecorder
- GradeLevel
- PresentationPage
- Hệ thống Thiết kế — Aetheria Academy
- formula-engine/src/index.ts
- Character-Animation-System.md
- ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ
- Database-Schema.md
- ExamPrepStudio.tsx
- animation-engine/src/index.ts
- PhysicsSimulations.tsx
- @aetheria/formula-engine@*
- @aetheria/validation@*
- @aetheria/shared-types@*
- physics-engine/src/parametric.ts
- db.ts
- lucide-react@^0.487.0
- reverse-simulation/page.tsx
- content/page.tsx
- three@^0.175.0
- zustand@^5.0.3
- postcss.config.mjs
- animation_system.md
- architecture.md
- authentication.md
- chemistry_engine.md
- coding_conventions.md
- StemWorkshopStudio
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
- laboratory/page.tsx
- vercel.json
- System-Architecture.md
- Rơi tự do
- Hàm số bậc hai $y = ax^2 + bx + c$
- Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)
- acceptance.test.ts
- NewtonThirdLawEngine
- ChemistrySimulations.tsx
- tsconfig.json
- educational-content/src/index.ts
- EquationBalancerSim
- Aetheria Academy – Kho Tri Thức Obsidian
- @aetheria/mathematics-engine@*
- @aetheria/simulation-core@*
- clsx@^2.1.1
- react-dom@^19.0.0
- recharts
- tailwind-merge@^3.2.0

## God Nodes (most connected - your core abstractions)
1. `react` - 69 edges
2. `next` - 60 edges
3. `AcademyCard()` - 34 edges
4. `SubjectId` - 32 edges
5. `AcademyButton()` - 30 edges
6. `BaseSimulationEngine` - 28 edges
7. `GradeLevel` - 23 edges
8. `CharacterDialogue()` - 19 edges
9. `Định luật II Newton` - 18 edges
10. `FixedTimestepRunner` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Phase 05 — Universal Simulation & Formula Engine` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/00-Project/72-Step-Checklist.md → packages/simulation-core/src/index.ts
- `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/09-Simulation-Engine/Universal-Simulation-Architecture.md → packages/simulation-core/src/index.ts
- `Quyết định` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/19-Architecture-Decisions/ADR-001-Monorepo-And-Simulation-Core.md → packages/simulation-core/src/index.ts
- `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` --references--> `ExperimentRecorder`  [INFERRED]
  docs/Aetheria-Vault/09-Simulation-Engine/Universal-Simulation-Architecture.md → packages/simulation-core/src/index.ts
- `1. Xưởng Thực Hành STEM Chế Tạo & Kiểm Thử (`/explore/stem-workshop`)` --references--> `evaluateStemBridge()`  [INFERRED]
  docs/Aetheria-Vault/18-Development-Logs/Phase-14-STEM-Practical-Studio-And-Visual-Upgrades.md → packages/physics-engine/src/stem-kits.ts

## Import Cycles
- 2-file cycle: `packages/physics-engine/src/index.ts -> packages/physics-engine/src/stem-kits.ts -> packages/physics-engine/src/index.ts`

## Communities (133 total, 43 thin omitted)

### Community 0 - "validation/src/index.ts"
Cohesion: 0.08
Nodes (11): TutorContext, assignmentCreateSchema, classroomCreateSchema, contentAdminSchema, experimentSaveSchema, forgotPasswordSchema, loginSchema, noteCreateSchema (+3 more)

### Community 1 - "academy/page.tsx"
Cohesion: 0.33
Nodes (4): AcademyMapPage(), BuildingMiniIcon(), BUILDINGS, CampusBuilding

### Community 2 - "main.py"
Cohesion: 0.11
Nodes (19): api_free_fall(), api_newton2(), api_pendulum(), api_projectile(), api_quadratic(), FreeFallRequest, health(), Newton2Request (+11 more)

### Community 3 - "scripts"
Cohesion: 0.07
Nodes (29): description, devDependencies, @playwright/test@^1.52.0, @types/node@^22.14.0, typescript@^5.8.2, vitest@^3.1.1, engines, node (+21 more)

### Community 4 - "physics-engine/src/index.ts"
Cohesion: 0.06
Nodes (50): DEFAULT_FILTER_ORDER, KIT_TABS, KitId, CartKinematics, FallBodyState, FreeFallParameters, FreeFallResults, FreeFallState (+42 more)

### Community 5 - "FixedTimestepRunner"
Cohesion: 0.14
Nodes (9): HeroPendulumLab(), PendulumSim(), Phase 05 — Universal Simulation & Formula Engine, ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất, Bối cảnh, Hệ quả, Quyết định, PendulumEngine (+1 more)

### Community 6 - "comprehensive-science.test.ts"
Cohesion: 0.17
Nodes (13): AstronomyObservatorySim(), Geometry3DSim(), PythagorasSim(), SOLIDS_LIST, ThreeSolidViewport(), classifyOrbitType(), createInitialOrbit(), MoonPhaseInfo (+5 more)

### Community 8 - "compilerOptions"
Cohesion: 0.07
Nodes (30): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+22 more)

### Community 9 - "notebook/page.tsx"
Cohesion: 0.47
Nodes (4): NotebookPage(), createNote(), deleteNote(), load()

### Community 10 - "packages_ui_src_index_academybutton"
Cohesion: 0.24
Nodes (5): ChapterDetailPage(), SubjectArchitecturalMotif(), SubjectCatalogView(), CHAPTERS, getChapterBySlug()

### Community 11 - "ValidationResult"
Cohesion: 0.18
Nodes (3): Newton1Sim(), NewtonFirstLawEngine, ValidationResult

### Community 12 - "GradeLevel"
Cohesion: 0.12
Nodes (16): StoredClassroom, StoredContentEntry, StoredExperiment, StoredNote, AchievementBadgeSpec, ChapterDefinition, GradeCurriculumSummary, CompactFormulaSpec (+8 more)

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "QuickSearchModal.tsx"
Cohesion: 0.24
Nodes (6): AppShell(), EXPLORE_LINKS, PRIMARY_NAV, QuickSearchModal(), SearchHit, SearchKind

### Community 15 - "web/package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.24.0, eslint-config-next@^15.2.4, tailwindcss@^4.1.3, @tailwindcss/postcss@^4.1.3, @types/katex@^0.16.7, @types/node@^22.14.0, @types/react@^19.0.12 (+16 more)

### Community 16 - "next"
Cohesion: 0.16
Nodes (4): FAQ_ITEMS, LEARNING_CYCLE, GRADE_LEVELS, FORMULA_LIBRARY

### Community 17 - "Home.md"
Cohesion: 0.11
Nodes (8): Giao diện API & Next.js Route Handlers, Trò chơi hóa & Phòng học Cá nhân, Kiến trúc Trợ lý Học tập Lumi AI, Chiến lược Kiểm thử & Xác thực Khoa học, Triển khai, CI/CD, Sao lưu & Khôi phục, Chu trình Sư phạm 7 Bước, Nhật ký Phát triển — Phase 01: Foundation & Knowledge Management, Danh mục Tài nguyên Đồ họa Gốc

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aetheria/assessment-engine@*, @aetheria/astronomy-engine@*, @aetheria/biology-engine@*, @aetheria/chemistry-engine@*, @aetheria/educational-content@*, @aetheria/physics-engine@*, @aetheria/ui@* (+15 more)

### Community 19 - "simulation-core/src/index.ts"
Cohesion: 0.12
Nodes (17): SimulationDetailPage(), SimulationCatalogEntry, ASTRONOMY_CATALOG, ASTRONOMY_SPECS, BIOLOGY_CATALOG, BIOLOGY_SPECS, CHEMISTRY_CATALOG, EXTRA_CHEMISTRY_SPECS (+9 more)

### Community 20 - "shared-types/src/index.ts"
Cohesion: 0.13
Nodes (12): PROMPTS_BY_SUBJECT, TutorPage(), ConceptNode, DifficultyLevel, LearningMode, LessonSection, QuestionType, QuizDefinition (+4 more)

### Community 22 - "design-system/src/index.ts"
Cohesion: 0.12
Nodes (15): SavedExp, FIELD_FILTERS, KnowledgeMapPage(), SUBJECT_LIST, ClassroomRow, StudentRow, AETHERIA_COLORS, AETHERIA_RADII (+7 more)

### Community 23 - "ui/package.json"
Cohesion: 0.13
Nodes (20): dependencies, @aetheria/animation-engine@*, @aetheria/design-system@*, @aetheria/shared-types@*, clsx@^2.1.1, katex@^0.16.21, lucide-react@^0.487.0, tailwind-merge@^3.2.0 (+12 more)

### Community 24 - "Con lắc đơn"
Cohesion: 0.40
Nodes (5): Con lắc đơn, Công thức (góc nhỏ $\theta_0 \le 10^\circ$), Kiến thức liên quan, Kiểm thử tính đúng đắn, Phương trình phi tuyến cho góc lớn

### Community 25 - "Định luật I Newton – Quán tính"
Cohesion: 0.40
Nodes (5): Công thức, Kiến thức liên quan, Mô hình mô phỏng, Mục tiêu học tập, Định luật I Newton – Quán tính

### Community 26 - "assessment-engine/src/index.ts"
Cohesion: 0.16
Nodes (13): POST(), DIFF_LABELS, QuizDetailPage(), getQuizById(), GradedQuestionResult, gradeQuiz(), MISCONCEPTION_EXPLANATIONS, QuizGradeReport (+5 more)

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

### Community 31 - "CharacterDialogue"
Cohesion: 0.15
Nodes (9): GeometryPage(), GraphingPage(), MoleculesPage(), OnboardingPage(), SUBJECT_CHOICES, PeriodicTablePage(), Poll, PRESENTATION_DECKS (+1 more)

### Community 32 - "UniversalSimulationWorkspace"
Cohesion: 0.33
Nodes (3): UniversalSimulationWorkspace(), awardXp(), checkMiniQuestion()

### Community 33 - "Bảng theo dõi 72 bước — Aetheria Academy"
Cohesion: 0.15
Nodes (12): Bảng theo dõi 72 bước — Aetheria Academy (72/72 Đã hoàn thành & Kiểm chứng), Phase 01 — Project Foundation & Knowledge Management, Phase 02 — Design System & Art Direction, Phase 03 — Database & Authentication, Phase 04 — Educational Content Management, Phase 06 — Physics Laboratory, Phase 07 — Chemistry Laboratory, Phase 08 — Mathematics, Biology & Astronomy (+4 more)

### Community 34 - "mathematics-engine/package.json"
Cohesion: 0.19
Nodes (12): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, mathjs@^14.2.1, @aetheria/shared-types, @aetheria/simulation-core, mathjs, main (+4 more)

### Community 35 - "comprehensive-science.test.ts"
Cohesion: 0.18
Nodes (11): BiologyModelSim(), BIOLOGY_MODELS, BiologyHotspot, BiologyModelSpec, getBiologyModel(), PunnettResult, ACADEMY_LEVELS, ACHIEVEMENTS (+3 more)

### Community 36 - "Bảng tuần hoàn nguyên tố.md"
Cohesion: 0.18
Nodes (9): Bảng tuần hoàn 118 nguyên tố hóa học, Cân bằng phương trình hóa học, Kiến thức liên quan, Kiểm thử tính đúng đắn, Nguyên lý bảo toàn nguyên tử, Công thức, Kiến thức liên quan, Môi trường mô phỏng (`CHE14`) (+1 more)

### Community 37 - "PeriodicTableSim"
Cohesion: 0.83
Nodes (4): PeriodicTableSim(), getCellBg(), getQuantumBlock(), renderTile()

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

### Community 43 - "UniversalSimulationWorkspace.tsx"
Cohesion: 0.15
Nodes (6): LessonDetailPage(), FORMULA_SNIPPETS, NoteItem, SUBJECT_ACCENT, LEARNING_MODES, getLessonBySlug()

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
Nodes (26): buildShellsAndConfig(), ChemicalElement, ElementCategory, getElementByNumber(), getElementBySymbol(), MatterState, PERIODIC_ELEMENTS, RAW_ELEMENTS (+18 more)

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
Cohesion: 0.22
Nodes (6): ARCHETYPE_HINTS, FormulaToWorldPage(), SAMPLE_FORMULAS, FormulaDetailPage(), getFormulaBySlug(), parseFormulaToWorld()

### Community 64 - "packages_ui_src_index_academybutton"
Cohesion: 0.13
Nodes (8): ProfilePage(), SettingsPage(), applyPrefsToDocument(), save(), TeacherAssignmentsPage(), load(), submit(), QUIZ_BANK

### Community 65 - "ui/src/index.ts"
Cohesion: 0.24
Nodes (12): AcademyButtonProps, AchievementBadge(), BookNavigation(), ExperimentToolbar(), FormulaCard(), ProgressRing(), ScientificInput(), SimulationCard() (+4 more)

### Community 66 - "scientists/[slug]/page.tsx"
Cohesion: 0.19
Nodes (11): Assignment, Classroom, ClassroomsPage(), joinClass(), load(), vote(), Poll, WhatIfPage() (+3 more)

### Community 67 - "Định lý Pythagoras"
Cohesion: 0.40
Nodes (5): Công thức, Kiến thức liên quan, Kiểm thử tính đúng đắn, Mô hình mô phỏng (`MAT10`), Định lý Pythagoras

### Community 68 - "Cấu tạo tế bào.md"
Cohesion: 0.40
Nodes (3): Bào quan trọng tâm, Cấu tạo Tế bào Động vật & Thực vật, Ánh xạ Chương trình Giáo dục Phổ thông 2018

### Community 69 - "@aetheria/animation-engine@*"
Cohesion: 0.33
Nodes (4): @aetheria/animation-engine@*, @aetheria/design-system@*, @aetheria/animation-engine, @aetheria/design-system

### Community 71 - "GradeLevel"
Cohesion: 0.25
Nodes (8): clampGrade(), CURRICULUM_EXTRA_LESSONS, CurriculumSeed, SEEDS, SUBJECT_GUIDE, SUBJECT_QUIZ, TRACKS, LessonDefinition

### Community 72 - "PresentationPage"
Cohesion: 0.47
Nodes (4): PresentationPage(), createPoll(), load(), toggleReveal()

### Community 73 - "Hệ thống Thiết kế — Aetheria Academy"
Cohesion: 0.50
Nodes (3): Bảng màu Học viện Cổ điển, Hệ thống Thiết kế — Aetheria Academy, Phông chữ tiếng Việt

### Community 74 - "formula-engine/src/index.ts"
Cohesion: 0.21
Nodes (8): FormulasPage(), FormulaEvaluationResult, FormulaToWorldMatch, math, searchFormulas(), WORLD_PATTERNS, FormulaDefinition, FormulaRearrangement

### Community 76 - "ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ"
Cohesion: 0.50
Nodes (3): ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ, Lợi ích, Quyết định

### Community 78 - "ExamPrepStudio.tsx"
Cohesion: 0.21
Nodes (7): DIFF_LABELS, PracticePage(), checkOne(), ExamPrepStudio(), submitSprint(), ExamTrack, gradeQuestion()

### Community 80 - "animation-engine/src/index.ts"
Cohesion: 0.21
Nodes (10): MOOD_STATES, PROFESSOR_CARDS, ACADEMY_CHARACTERS, AcademyCharacterProfile, ALL_CHARACTER_STATES, CHARACTER_STATE_SPECS, CharacterMotionSpec, CharacterAnimationState (+2 more)

### Community 81 - "PhysicsSimulations.tsx"
Cohesion: 0.14
Nodes (8): ParametricPhysicsDiagram(), ParametricPhysicsSim(), ProjectileSim(), SimCallbacks, FALL_OBJECTS, FallObjectKey, PLANET_GRAVITIES, ProjectileMotionEngine

### Community 85 - "physics-engine/src/parametric.ts"
Cohesion: 0.50
Nodes (4): evaluateParametricPhysics(), PARAMETRIC_PHYSICS_MODELS, ParametricPhysicsSpec, SimulationParameterSpec

### Community 86 - "db.ts"
Cohesion: 0.12
Nodes (18): getCurrentUser(), GUEST_PROFILE, SESSION_COOKIE, verifySessionToken(), AetheriaDatabase, AuditLogEntry, awardXpOnce(), createSeedDatabase() (+10 more)

### Community 88 - "reverse-simulation/page.tsx"
Cohesion: 0.31
Nodes (4): buildArcPoints(), FormulaBattlePage(), ReverseSimulationPage(), ParameterSlider()

### Community 89 - "content/page.tsx"
Cohesion: 0.36
Nodes (6): AdminContentPage(), load(), publish(), AdminSimulationsPage(), ContentStatus, StatusBadge()

### Community 99 - "StemWorkshopStudio"
Cohesion: 0.13
Nodes (17): StemWorkshopStudio(), 1. Xưởng Thực Hành STEM Chế Tạo & Kiểm Thử (`/explore/stem-workshop`), 2. Minh Họa Cắt Lớp & Giải Thích "Tại Sao Lại Xảy Ra?", 3. Hoàn Thiện Thẩm Mỹ Cổ Điển (Academy Surface System), Phase 14 — Xưởng Thực Hành STEM & Nâng Cấp Trực Quan Sâu, 1. Bổ sung 4 Bộ Kit STEM Mới (Tổng cộng 8 Bộ Kit trong `/explore/stem-workshop`), 2. Hoàn thiện Giải thích Cắt Lớp trên Vật lý, Hóa học & Dashboard, Phase 15 — Nâng cấp Toàn diện 8 Bộ Kit Thực Hành STEM & Cắt Lớp Trực Quan (+9 more)

### Community 112 - "AcademyCard"
Cohesion: 0.19
Nodes (11): ScienceDetectivePage(), TimeMachinePage(), ForgotPasswordPage(), LibraryPage(), LoginPage(), RegisterPage(), TeacherStudentsPage(), CharacterAvatar() (+3 more)

### Community 113 - "InteractiveFormulaPlayground.tsx"
Cohesion: 0.21
Nodes (12): DEFAULT_UNIT_CONVERSIONS, displayToSI(), getUnitOptions(), InteractiveFormulaPlayground(), generatePractice(), handleSaveExperiment(), handleShareConfig(), notify() (+4 more)

### Community 115 - "vercel.json"
Cohesion: 0.50
Nodes (3): framework, headers, $schema

### Community 116 - "System-Architecture.md"
Cohesion: 0.33
Nodes (3): Kiến trúc Hệ thống Aetheria Academy, Nguyên tắc thiết kế cốt lõi, Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)

### Community 117 - "Rơi tự do"
Cohesion: 0.40
Nodes (5): Công thức (quy ước chiều dương hướng xuống), Kiến thức liên quan, Kiểm thử tính đúng đắn, Mô hình mô phỏng (`PHY04`), Rơi tự do

### Community 118 - "Hàm số bậc hai $y = ax^2 + bx + c$"
Cohesion: 0.50
Nodes (4): Các yếu tố đặc trưng ($a \ne 0$), Hàm số bậc hai $y = ax^2 + bx + c$, Kiến thức liên quan, Kiểm thử tính đúng đắn

### Community 119 - "Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)"
Cohesion: 0.18
Nodes (9): 1. Phase Status, 2. Features Implemented & Deep Upgrades Verified, 3. Scientific Validation & Exhaustive Automated Test Results, 4. Graphify & Obsidian Updates, Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy), 1. Các mô hình khoa học được nâng cấp trực quan, 2. Công cụ hỗ trợ học tập xuyên suốt, Liên kết nội bộ (+1 more)

### Community 120 - "acceptance.test.ts"
Cohesion: 0.33
Nodes (12): PhScaleSim(), handlePhChange(), generateLumiReply(), computeMoonPhase(), computeMendelianPunnett(), calculateMolarMass(), evaluatePhState(), evaluateFormula() (+4 more)

### Community 121 - "NewtonThirdLawEngine"
Cohesion: 0.17
Nodes (3): Newton3Sim(), NewtonThirdLawEngine, stepCart()

### Community 122 - "ChemistrySimulations.tsx"
Cohesion: 0.09
Nodes (15): ATOM_COLORS, CATEGORY_COLORS, CustomAtom, CustomBond, MAX_VALENCE, MolecularBuilderSim(), ParametricChemistryDiagram(), ParametricChemistrySim() (+7 more)

### Community 123 - "tsconfig.json"
Cohesion: 0.14
Nodes (14): ParametricMathSim(), QuadraticGraphSim(), exclude, extends, include, math, numericalDerivative(), PythagorasResult (+6 more)

### Community 124 - "educational-content/src/index.ts"
Cohesion: 0.11
Nodes (16): AchievementsPage(), StudentDashboardPage(), SUBJECT_META, computeLevelFromXp(), CORE_ACHIEVEMENTS, CORE_SCIENTISTS, DAILY_DISCOVERY_QUESTIONS, EDUCATIONAL_CONCEPT_GRAPH (+8 more)

### Community 125 - "EquationBalancerSim"
Cohesion: 0.40
Nodes (5): EquationBalancerSim(), updateCoeff(), evaluateEquationBalance(), parseChemicalFormula(), expand()

### Community 126 - "Aetheria Academy – Kho Tri Thức Obsidian"
Cohesion: 0.67
Nodes (3): Aetheria Academy – Kho Tri Thức Obsidian, Biểu đồ liên kết khái niệm cốt lõi, Bản đồ thư mục

## Knowledge Gaps
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `academy/page.tsx`, `physics-engine/src/index.ts`, `FixedTimestepRunner`, `comprehensive-science.test.ts`, `packages_ui_src_index_academybutton`, `QuickSearchModal.tsx`, `web/package.json`, `next`, `dependencies`, `simulation-core/src/index.ts`, `shared-types/src/index.ts`, `design-system/src/index.ts`, `assessment-engine/src/index.ts`, `CharacterDialogue`, `UniversalSimulationWorkspace.tsx`, `lessons/[slug]/page.tsx`, `packages_ui_src_index_academybutton`, `ui/src/index.ts`, `scientists/[slug]/page.tsx`, `formula-engine/src/index.ts`, `ExamPrepStudio.tsx`, `animation-engine/src/index.ts`, `PhysicsSimulations.tsx`, `reverse-simulation/page.tsx`, `content/page.tsx`, `AcademyCard`, `InteractiveFormulaPlayground.tsx`, `laboratory/page.tsx`, `ChemistrySimulations.tsx`, `educational-content/src/index.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `validation/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0753045404208195 - nodes in this community are weakly interconnected._
- **Why does `FixedTimestepRunner` connect `FixedTimestepRunner` to `ValidationResult`, `PhysicsSimulations.tsx`, `simulation-core/src/index.ts`, `System-Architecture.md`, `NewtonSecondLawEngine`, `FreeFallEngine`, `OhmLawEngine`, `NewtonThirdLawEngine`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `main.py` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Why does `next` connect `design-system/src/index.ts` to `validation/src/index.ts`, `academy/page.tsx`, `packages_ui_src_index_academybutton`, `GradeLevel`, `QuickSearchModal.tsx`, `web/package.json`, `next`, `dependencies`, `simulation-core/src/index.ts`, `shared-types/src/index.ts`, `assessment-engine/src/index.ts`, `CharacterDialogue`, `UniversalSimulationWorkspace.tsx`, `layout.tsx`, `next.config.ts`, `lessons/[slug]/page.tsx`, `packages_ui_src_index_academybutton`, `scientists/[slug]/page.tsx`, `formula-engine/src/index.ts`, `ExamPrepStudio.tsx`, `animation-engine/src/index.ts`, `db.ts`, `content/page.tsx`, `AcademyCard`, `InteractiveFormulaPlayground.tsx`, `laboratory/page.tsx`, `educational-content/src/index.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.07096774193548387 - nodes in this community are weakly interconnected._
- **Should `physics-engine/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0602322206095791 - nodes in this community are weakly interconnected._
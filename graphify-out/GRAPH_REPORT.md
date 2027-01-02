# Graph Report - TruongDoanTruongNhom  (2027-01-02)

## Corpus Check
- 200 files · ~205,506 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 4, .example 1)

## Summary
- 1458 nodes · 2725 edges · 127 communities (82 shown, 45 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b898f14e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- validation/src/index.ts
- dashboard/page.tsx
- main.py
- scripts
- physics-engine/src/index.ts
- FixedTimestepRunner
- comprehensive-science.test.ts
- BaseSimulationEngine
- compilerOptions
- notebook/page.tsx
- next
- ValidationResult
- GradeLevel
- project.yml
- UniversalSimulationWorkspace.tsx
- web/package.json
- comprehensive-science.test.ts
- Home.md
- dependencies
- simulation-core/src/index.ts
- shared-types/src/index.ts
- packages_ui_src_index_academybutton
- ui/package.json
- Con lắc đơn
- Định luật I Newton – Quán tính
- next
- TeacherDashboardPage
- Định luật II Newton
- paths
- steps
- CharacterDialogue
- gradeQuestion
- Bảng theo dõi 72 bước — Aetheria Academy
- mathematics-engine/package.json
- Bảng tuần hoàn nguyên tố.md
- SubjectId
- engines.test.ts
- astronomy-engine/package.json
- biology-engine/package.json
- chemistry-engine/package.json
- formula-engine/package.json
- physics-engine/package.json
- @aetheria/chemistry-engine@*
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
- scripts
- design-system/package.json
- shared-types/package.json
- Aetheria Academy – Học viện Khoa học Kỳ diệu
- AGENTS.md — Aetheria Academy
- @aetheria/design-system@*
- TeacherAssignmentsPage
- ui/src/index.ts
- ClassroomsPage
- Định lý Pythagoras
- Cấu tạo tế bào.md
- @aetheria/animation-engine@*
- ExperimentRecorder
- @aetheria/physics-engine@*
- PresentationPage
- Hệ thống Thiết kế — Aetheria Academy
- @aetheria/ui@*
- Character-Animation-System.md
- ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ
- Database-Schema.md
- katex@^0.16.21
- animation-engine/src/index.ts
- PhysicsSimulations.tsx
- @aetheria/formula-engine@*
- @aetheria/validation@*
- @aetheria/shared-types@*
- mathjs@^14.2.1
- db.ts
- lucide-react@^0.487.0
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
- formula-engine/src/index.ts
- vercel.json
- System-Architecture.md
- Rơi tự do
- Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)
- acceptance.test.ts
- NewtonThirdLawEngine
- ChemistrySimulations.tsx
- tsconfig.json
- educational-content/src/index.ts
- Aetheria Academy – Kho Tri Thức Obsidian
- LessonDetailPage
- Phase 16 — Trung Tâm Giảng Dạy Tương Tác & Trình Chiếu Lớp Học
- Hàm số bậc hai $y = ax^2 + bx + c$
- SettingsPage
- Phase 14 — Xưởng Thực Hành STEM & Nâng Cấp Trực Quan Sâu
- Phase 15 — Nâng cấp Toàn diện 8 Bộ Kit Thực Hành STEM & Cắt Lớp Trực Quan

## God Nodes (most connected - your core abstractions)
1. `react` - 69 edges
2. `next` - 60 edges
3. `SubjectId` - 32 edges
4. `AcademyCard()` - 30 edges
5. `BaseSimulationEngine` - 28 edges
6. `AcademyButton()` - 26 edges
7. `GradeLevel` - 23 edges
8. `CharacterDialogue()` - 19 edges
9. `Định luật II Newton` - 18 edges
10. `FixedTimestepRunner` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Quyết định` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/19-Architecture-Decisions/ADR-001-Monorepo-And-Simulation-Core.md → packages/simulation-core/src/index.ts
- `3. Kiểm Chứng Hình Học, Sinh Học & Thiên Văn Trong `MathBioAstroSimulations.tsx`` --references--> `Geometry3DSim()`  [INFERRED]
  docs/Aetheria-Vault/18-Development-Logs/Phase-17-Deep-Educational-Breakdowns.md → apps/web/src/components/simulations/MathBioAstroSimulations.tsx
- `Current Phase` --references--> `Geometry3DSim()`  [INFERRED]
  .serena/memories/current_phase.md → apps/web/src/components/simulations/MathBioAstroSimulations.tsx
- `Phase 05 — Universal Simulation & Formula Engine` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/00-Project/72-Step-Checklist.md → packages/simulation-core/src/index.ts
- `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` --references--> `FixedTimestepRunner`  [INFERRED]
  docs/Aetheria-Vault/09-Simulation-Engine/Universal-Simulation-Architecture.md → packages/simulation-core/src/index.ts

## Import Cycles
- 2-file cycle: `packages/physics-engine/src/index.ts -> packages/physics-engine/src/stem-kits.ts -> packages/physics-engine/src/index.ts`

## Communities (127 total, 45 thin omitted)

### Community 0 - "validation/src/index.ts"
Cohesion: 0.06
Nodes (16): POST(), QuizDetailPage(), getQuizById(), gradeQuiz(), SubmittedAnswer, TutorContext, assignmentCreateSchema, classroomCreateSchema (+8 more)

### Community 1 - "dashboard/page.tsx"
Cohesion: 0.14
Nodes (10): SUBJECT_META, AppShell(), EXPLORE_LINKS, PRIMARY_NAV, QuickSearchModal(), SearchHit, SearchKind, LESSONS (+2 more)

### Community 2 - "main.py"
Cohesion: 0.11
Nodes (19): api_free_fall(), api_newton2(), api_pendulum(), api_projectile(), api_quadratic(), FreeFallRequest, health(), Newton2Request (+11 more)

### Community 3 - "scripts"
Cohesion: 0.06
Nodes (32): nextConfig, description, devDependencies, @playwright/test@^1.52.0, @types/node@^22.14.0, typescript@^5.8.2, vitest@^3.1.1, engines (+24 more)

### Community 4 - "physics-engine/src/index.ts"
Cohesion: 0.06
Nodes (47): CartKinematics, FallBodyState, FreeFallParameters, FreeFallResults, FreeFallState, Newton1Parameters, Newton1Results, Newton1State (+39 more)

### Community 5 - "FixedTimestepRunner"
Cohesion: 0.17
Nodes (6): HeroPendulumLab(), Newton2Sim(), PendulumSim(), Phase 05 — Universal Simulation & Formula Engine, PendulumEngine, FixedTimestepRunner

### Community 6 - "comprehensive-science.test.ts"
Cohesion: 0.12
Nodes (15): AstronomyObservatorySim(), BiologyModelSim(), 1. Chi Tiết Hóa 135 Mô Phỏng Trong `UniversalSimulationWorkspace.tsx`, 2. Chi Tiết Hóa 321+ Công Thức Trong `InteractiveFormulaPlayground.tsx`, 3. Kiểm Chứng Hình Học, Sinh Học & Thiên Văn Trong `MathBioAstroSimulations.tsx`, Phase 17 — Làm Sâu Chi Tiết Toàn Bộ Công Thức, Mô Phỏng & Khái Niệm Liên Môn, classifyOrbitType(), createInitialOrbit() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.07
Nodes (30): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+22 more)

### Community 9 - "notebook/page.tsx"
Cohesion: 0.47
Nodes (4): NotebookPage(), createNote(), deleteNote(), load()

### Community 10 - "next"
Cohesion: 0.13
Nodes (8): AcademyMapPage(), BuildingMiniIcon(), BUILDINGS, ChapterDetailPage(), SubjectArchitecturalMotif(), SubjectCatalogView(), CHAPTERS, getChapterBySlug()

### Community 11 - "ValidationResult"
Cohesion: 0.15
Nodes (3): Newton1Sim(), NewtonFirstLawEngine, ValidationResult

### Community 12 - "GradeLevel"
Cohesion: 0.29
Nodes (7): clampGrade(), CURRICULUM_EXTRA_LESSONS, SEEDS, SUBJECT_GUIDE, SUBJECT_QUIZ, TRACKS, LessonDefinition

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "UniversalSimulationWorkspace.tsx"
Cohesion: 0.15
Nodes (9): MolecularBuilderSim(), PeriodicTableSim(), getCellBg(), getQuantumBlock(), renderTile(), PythagorasSim(), LEARNING_MODES, LearningMode (+1 more)

### Community 15 - "web/package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9.24.0, eslint-config-next@^15.2.4, tailwindcss@^4.1.3, @tailwindcss/postcss@^4.1.3, @types/katex@^0.16.7, @types/node@^22.14.0, @types/react@^19.0.12 (+16 more)

### Community 16 - "comprehensive-science.test.ts"
Cohesion: 0.21
Nodes (12): 1. Xưởng Thực Hành STEM Chế Tạo & Kiểm Thử (`/explore/stem-workshop`), 1. Bổ sung 4 Bộ Kit STEM Mới (Tổng cộng 8 Bộ Kit trong `/explore/stem-workshop`), evaluateParametricPhysics(), PARAMETRIC_PHYSICS_MODELS, evaluateElasticRacer(), evaluateOpticalInstrument(), evaluateSmartGreenhouse(), evaluateSolarWindTurbine() (+4 more)

### Community 17 - "Home.md"
Cohesion: 0.11
Nodes (8): Giao diện API & Next.js Route Handlers, Trò chơi hóa & Phòng học Cá nhân, Kiến trúc Trợ lý Học tập Lumi AI, Chiến lược Kiểm thử & Xác thực Khoa học, Triển khai, CI/CD, Sao lưu & Khôi phục, Chu trình Sư phạm 7 Bước, Nhật ký Phát triển — Phase 01: Foundation & Knowledge Management, Danh mục Tài nguyên Đồ họa Gốc

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @aetheria/assessment-engine@*, @aetheria/astronomy-engine@*, @aetheria/biology-engine@*, @aetheria/educational-content@*, @aetheria/mathematics-engine@*, clsx@^2.1.1, next@^15.2.4 (+14 more)

### Community 19 - "simulation-core/src/index.ts"
Cohesion: 0.12
Nodes (17): SimulationDetailPage(), SimulationCatalogEntry, ASTRONOMY_CATALOG, ASTRONOMY_SPECS, BIOLOGY_CATALOG, BIOLOGY_SPECS, CHEMISTRY_CATALOG, EXTRA_CHEMISTRY_SPECS (+9 more)

### Community 20 - "shared-types/src/index.ts"
Cohesion: 0.13
Nodes (16): exclude, extends, include, GradedQuestionResult, MISCONCEPTION_EXPLANATIONS, QuizGradeReport, buildQuestionBank(), filterPracticeQuestions() (+8 more)

### Community 22 - "packages_ui_src_index_academybutton"
Cohesion: 0.09
Nodes (17): FIELD_FILTERS, KnowledgeMapPage(), SUBJECT_LIST, FAQ_ITEMS, LEARNING_CYCLE, CLASSROOM_MISCONCEPTIONS, ClassroomRow, StudentTelemetryRow (+9 more)

### Community 23 - "ui/package.json"
Cohesion: 0.13
Nodes (20): dependencies, @aetheria/animation-engine@*, @aetheria/design-system@*, @aetheria/shared-types@*, clsx@^2.1.1, katex@^0.16.21, lucide-react@^0.487.0, tailwind-merge@^3.2.0 (+12 more)

### Community 24 - "Con lắc đơn"
Cohesion: 0.40
Nodes (5): Con lắc đơn, Công thức (góc nhỏ $\theta_0 \le 10^\circ$), Kiến thức liên quan, Kiểm thử tính đúng đắn, Phương trình phi tuyến cho góc lớn

### Community 25 - "Định luật I Newton – Quán tính"
Cohesion: 0.40
Nodes (5): Công thức, Kiến thức liên quan, Mô hình mô phỏng, Mục tiêu học tập, Định luật I Newton – Quán tính

### Community 26 - "next"
Cohesion: 0.08
Nodes (18): Assignment, Classroom, Poll, SavedExp, ARCHETYPE_HINTS, SAMPLE_FORMULAS, FORMULA_SNIPPETS, NoteItem (+10 more)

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
Cohesion: 0.11
Nodes (15): GeometryPage(), GraphingPage(), MoleculesPage(), OnboardingPage(), SUBJECT_CHOICES, PeriodicTablePage(), DrawStroke, PEN_COLORS (+7 more)

### Community 32 - "gradeQuestion"
Cohesion: 0.15
Nodes (8): PracticePage(), checkOne(), ExamPrepStudio(), submitSprint(), UniversalSimulationWorkspace(), awardXp(), checkMiniQuestion(), gradeQuestion()

### Community 33 - "Bảng theo dõi 72 bước — Aetheria Academy"
Cohesion: 0.15
Nodes (12): Bảng theo dõi 72 bước — Aetheria Academy (72/72 Đã hoàn thành & Kiểm chứng), Phase 01 — Project Foundation & Knowledge Management, Phase 02 — Design System & Art Direction, Phase 03 — Database & Authentication, Phase 04 — Educational Content Management, Phase 06 — Physics Laboratory, Phase 07 — Chemistry Laboratory, Phase 08 — Mathematics, Biology & Astronomy (+4 more)

### Community 34 - "mathematics-engine/package.json"
Cohesion: 0.19
Nodes (12): dependencies, @aetheria/shared-types@*, @aetheria/simulation-core@*, mathjs@^14.2.1, @aetheria/shared-types, @aetheria/simulation-core, mathjs, main (+4 more)

### Community 35 - "Bảng tuần hoàn nguyên tố.md"
Cohesion: 0.18
Nodes (9): Bảng tuần hoàn 118 nguyên tố hóa học, Cân bằng phương trình hóa học, Kiến thức liên quan, Kiểm thử tính đúng đắn, Nguyên lý bảo toàn nguyên tử, Công thức, Kiến thức liên quan, Môi trường mô phỏng (`CHE14`) (+1 more)

### Community 36 - "SubjectId"
Cohesion: 0.24
Nodes (9): CampusBuilding, StoredClassroom, StoredContentEntry, CurriculumSeed, ChapterDefinition, GradeCurriculumSummary, CompactFormulaSpec, GradeLevel (+1 more)

### Community 37 - "engines.test.ts"
Cohesion: 0.15
Nodes (10): FormulaToWorldPage(), FormulaDetailPage(), BIOLOGY_MODELS, BiologyHotspot, BiologyModelSpec, PunnettResult, EDUCATIONAL_CONCEPT_GRAPH, VERIFIED_CORE_LESSONS (+2 more)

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
Cohesion: 0.09
Nodes (29): buildShellsAndConfig(), ChemicalElement, ElementCategory, getElementByNumber(), getElementBySymbol(), MatterState, PERIODIC_ELEMENTS, RAW_ELEMENTS (+21 more)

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

### Community 64 - "TeacherAssignmentsPage"
Cohesion: 0.67
Nodes (3): TeacherAssignmentsPage(), load(), submit()

### Community 65 - "ui/src/index.ts"
Cohesion: 0.09
Nodes (34): AdminContentPage(), load(), publish(), AdminSimulationsPage(), buildArcPoints(), FormulaBattlePage(), ReverseSimulationPage(), ScienceDetectivePage() (+26 more)

### Community 66 - "ClassroomsPage"
Cohesion: 0.83
Nodes (4): ClassroomsPage(), joinClass(), load(), vote()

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
Cohesion: 0.29
Nodes (7): PresentationPage(), createPoll(), getRelCoords(), handleDrawDown(), handleDrawMove(), load(), toggleReveal()

### Community 73 - "Hệ thống Thiết kế — Aetheria Academy"
Cohesion: 0.50
Nodes (3): Bảng màu Học viện Cổ điển, Hệ thống Thiết kế — Aetheria Academy, Phông chữ tiếng Việt

### Community 76 - "ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ"
Cohesion: 0.50
Nodes (3): ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ, Lợi ích, Quyết định

### Community 80 - "animation-engine/src/index.ts"
Cohesion: 0.21
Nodes (10): MOOD_STATES, PROFESSOR_CARDS, ACADEMY_CHARACTERS, AcademyCharacterProfile, ALL_CHARACTER_STATES, CHARACTER_STATE_SPECS, CharacterMotionSpec, CharacterAnimationState (+2 more)

### Community 81 - "PhysicsSimulations.tsx"
Cohesion: 0.15
Nodes (8): OhmLawSim(), ParametricPhysicsDiagram(), ParametricPhysicsSim(), SimCallbacks, FALL_OBJECTS, FallObjectKey, OhmLawEngine, PLANET_GRAVITIES

### Community 86 - "db.ts"
Cohesion: 0.11
Nodes (19): getCurrentUser(), GUEST_PROFILE, SESSION_COOKIE, verifySessionToken(), AetheriaDatabase, AuditLogEntry, awardXpOnce(), createSeedDatabase() (+11 more)

### Community 99 - "StemWorkshopStudio.tsx"
Cohesion: 0.08
Nodes (4): DEFAULT_FILTER_ORDER, KIT_TABS, KitId, StemWorkshopStudio()

### Community 113 - "formula-engine/src/index.ts"
Cohesion: 0.07
Nodes (29): FormulasPage(), DEFAULT_UNIT_CONVERSIONS, displayToSI(), getUnitOptions(), InteractiveFormulaPlayground(), generatePractice(), handleSaveExperiment(), handleShareConfig() (+21 more)

### Community 115 - "vercel.json"
Cohesion: 0.50
Nodes (3): framework, headers, $schema

### Community 116 - "System-Architecture.md"
Cohesion: 0.20
Nodes (7): Kiến trúc Hệ thống Aetheria Academy, Nguyên tắc thiết kế cốt lõi, Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`), ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất, Bối cảnh, Hệ quả, Quyết định

### Community 117 - "Rơi tự do"
Cohesion: 0.40
Nodes (5): Công thức (quy ước chiều dương hướng xuống), Kiến thức liên quan, Kiểm thử tính đúng đắn, Mô hình mô phỏng (`PHY04`), Rơi tự do

### Community 119 - "Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy)"
Cohesion: 0.18
Nodes (9): 1. Phase Status, 2. Features Implemented & Deep Upgrades Verified, 3. Scientific Validation & Exhaustive Automated Test Results, 4. Graphify & Obsidian Updates, Phase 01–12 & Deep Upgrade Pass — Completion Report (Aetheria Academy), 1. Các mô hình khoa học được nâng cấp trực quan, 2. Công cụ hỗ trợ học tập xuyên suốt, Liên kết nội bộ (+1 more)

### Community 120 - "acceptance.test.ts"
Cohesion: 0.35
Nodes (11): PhScaleSim(), handlePhChange(), generateLumiReply(), computeMoonPhase(), computeMendelianPunnett(), calculateMolarMass(), evaluatePhState(), analyzeQuadratic() (+3 more)

### Community 122 - "ChemistrySimulations.tsx"
Cohesion: 0.09
Nodes (18): ATOM_COLORS, CATEGORY_COLORS, CustomAtom, CustomBond, EquationBalancerSim(), updateCoeff(), MAX_VALENCE, ParametricChemistryDiagram() (+10 more)

### Community 123 - "tsconfig.json"
Cohesion: 0.16
Nodes (15): Geometry3DSim(), ParametricMathSim(), QuadraticGraphSim(), SOLIDS_LIST, ThreeSolidViewport(), computeSolid3D(), math, numericalDerivative() (+7 more)

### Community 124 - "educational-content/src/index.ts"
Cohesion: 0.10
Nodes (19): AchievementsPage(), StudentDashboardPage(), ProfilePage(), ACADEMY_LEVELS, AchievementBadgeSpec, ACHIEVEMENTS, computeLevelFromXp(), CORE_ACHIEVEMENTS (+11 more)

### Community 126 - "Aetheria Academy – Kho Tri Thức Obsidian"
Cohesion: 0.67
Nodes (3): Aetheria Academy – Kho Tri Thức Obsidian, Biểu đồ liên kết khái niệm cốt lõi, Bản đồ thư mục

### Community 128 - "Phase 16 — Trung Tâm Giảng Dạy Tương Tác & Trình Chiếu Lớp Học"
Cohesion: 0.40
Nodes (4): 1. Smartboard Presentation Studio (`/presentation`), 2. Bộ Công Cụ Giáo Viên (`/teacher`, `/teacher/assignments`, `/teacher/students`), 3. Chế Độ Sư Phạm & Phiếu Thực Hành Trong Bài Học (`/lessons/[slug]` & `/classrooms`), Phase 16 — Trung Tâm Giảng Dạy Tương Tác & Trình Chiếu Lớp Học

### Community 130 - "Hàm số bậc hai $y = ax^2 + bx + c$"
Cohesion: 0.50
Nodes (4): Các yếu tố đặc trưng ($a \ne 0$), Hàm số bậc hai $y = ax^2 + bx + c$, Kiến thức liên quan, Kiểm thử tính đúng đắn

### Community 131 - "SettingsPage"
Cohesion: 1.00
Nodes (3): SettingsPage(), applyPrefsToDocument(), save()

### Community 132 - "Phase 14 — Xưởng Thực Hành STEM & Nâng Cấp Trực Quan Sâu"
Cohesion: 0.67
Nodes (3): 2. Minh Họa Cắt Lớp & Giải Thích "Tại Sao Lại Xảy Ra?", 3. Hoàn Thiện Thẩm Mỹ Cổ Điển (Academy Surface System), Phase 14 — Xưởng Thực Hành STEM & Nâng Cấp Trực Quan Sâu

## Knowledge Gaps
- **45 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `FixedTimestepRunner` connect `FixedTimestepRunner` to `ProjectileMotionEngine`, `ValidationResult`, `PhysicsSimulations.tsx`, `simulation-core/src/index.ts`, `System-Architecture.md`, `FreeFallEngine`, `NewtonThirdLawEngine`, `next`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `validation/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06108597285067873 - nodes in this community are weakly interconnected._
- **Why does `Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)` connect `System-Architecture.md` to `FixedTimestepRunner`, `ExperimentRecorder`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `dashboard/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._
- **Why does `react` connect `CharacterDialogue` to `ui/src/index.ts`, `dashboard/page.tsx`, `StemWorkshopStudio.tsx`, `ChemistrySimulations.tsx`, `next`, `UniversalSimulationWorkspace.tsx`, `web/package.json`, `animation-engine/src/index.ts`, `formula-engine/src/index.ts`, `dependencies`, `simulation-core/src/index.ts`, `PhysicsSimulations.tsx`, `react`, `packages_ui_src_index_academybutton`, `next`, `tsconfig.json`, `educational-content/src/index.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `main.py` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.05832147937411095 - nodes in this community are weakly interconnected._
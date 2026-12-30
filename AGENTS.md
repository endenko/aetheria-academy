# AGENTS.md — Aetheria Academy

## Project Identity
- **Name**: Aetheria Academy – Học viện Khoa học Kỳ diệu
- **Slogan**: Chạm vào kiến thức – Khám phá thế giới.
- **Audience**: Vietnamese secondary & high school students (Grades 6–12), teachers, and administrators.
- **Primary Language**: Vietnamese for all user-facing copy; TypeScript & Python for engineering.

## Architectural Rules
1. Never mix scientific calculations directly inside UI components. Pure scientific models live under `packages/*-engine` and `packages/formula-engine`.
2. Every simulation implements `SimulationEngine<TParameters, TState, TResults>` from `@aetheria/simulation-core` with consistent SI units internally and deterministic fixed-timestep stepping.
3. Never use `eval()` or `new Function()` for mathematical expressions — use the restricted `mathjs` evaluator in `@aetheria/mathematics-engine` and `@aetheria/formula-engine`.
4. Never use AI-generated numbers as the scientific source of truth. Lumi AI always reads deterministic results from the active simulation engine and formula calculator.
5. Maintain an honest content registry distinguishing `verified`, `implemented`, `draft`, and `planned` content. Never mark planned items as interactive or verified.
6. Every visible button must trigger a real action. No dead links, no hardcoded simulation results, no fake analytics.

## Development Tooling
- **Serena MCP**: Semantic symbol inspection & 18 architectural memories in `.serena/memories/`.
- **Graphify**: Structural knowledge graph via `graphify update .` -> `graphify-out/`.
- **Obsidian Vault**: Complete project & scientific documentation in `docs/Aetheria-Vault/`.
- **Testing**: `npm test` (Vitest unit, scientific, integration), `npm run test:python` (Pytest), `npm run test:e2e` (Playwright).

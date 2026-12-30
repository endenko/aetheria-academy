# System Architecture
- Monorepo (npm workspaces): apps/web (Next.js 15 App Router + React 19 + TS + Tailwind v4), apps/scientific-api (FastAPI + NumPy + Pytest), packages/* (14 shared domain packages).
- Persistence: Repository layer supporting Supabase PostgreSQL + Auth + RLS when env vars are set, with automatic seamless local persistent JSON store (.aetheria-data/db.json) + scrypt hashing + signed HTTP-only cookies for local/offline zero-friction operation, plus Guest Learning Mode.
- Simulation execution: Runs client-side in browser with fixed-timestep numerical solvers (RK4 / Symplectic Euler / exact analytical checks) decoupled from requestAnimationFrame.

# Coding Conventions
- TypeScript strict mode across apps/web and packages/*.
- Separation of concerns: pure scientific logic in packages/*-engine; UI in packages/ui and apps/web.
- SI units internally for all physics/chemistry/astronomy calculations; explicit unit converters at UI boundary.
- No eval() or new Function() for formula parsing; use restricted mathjs evaluator.
- Vietnamese user-facing strings; English code identifiers & JSDoc.
- Every visible button must have real interactive behavior.
- Content registry strictly tracks verified | implemented | draft | planned status.

---
title: Deployment & Operations
tags: [deployment, devops, supabase]
---

# Triển khai, CI/CD, Sao lưu & Khôi phục

- **CI/CD**: `.github/workflows/ci.yml` chạy TypeScript check, Vitest, Pytest và Next.js production build.
- **Database**: Chạy `supabase/migrations/0001_initial_schema.sql`, `0002_rls_policies.sql` và `supabase/seeds/001_seed_aetheria.sql`.
- **Docker**: `apps/scientific-api/Dockerfile` cho dịch vụ Python tùy chọn.
- **Rollback**: Luôn sao lưu snapshot PostgreSQL trước khi chạy migration; giữ phiên bản build trước đó để hoàn tác tức thời.

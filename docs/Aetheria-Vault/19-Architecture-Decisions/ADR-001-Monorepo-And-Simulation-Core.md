---
title: ADR-001 Monorepo and Universal Simulation Core
status: accepted
tags: [adr, architecture]
---

# ADR-001: Kiến trúc Monorepo và Động cơ Mô phỏng Hợp nhất

## Bối cảnh
Dự án cần 135 trải nghiệm tương tác trải dài 5 lĩnh vực khoa học nhưng không được trùng lặp công thức hay trộn logic tính toán vào UI.

## Quyết định
Tách 14 gói TypeScript trong `packages/*` với giao diện cốt lõi `SimulationEngine<TParameters, TState, TResults>` và `FixedTimestepRunner` tại `@aetheria/simulation-core`. Mọi bộ giải khoa học đều thuần TypeScript/SI và kiểm thử độc lập bằng Vitest.

## Hệ quả
Tái sử dụng tối đa giữa Bài học, Phòng thí nghiệm, Formula to World, Science Detective, Reverse Simulation và bài kiểm tra mô phỏng.

---
title: "Phase 19 — Nâng Cấp Trực Quan 4 Chế Độ Khám Phá (Science Detective, Reverse Simulation, Time Machine, Formula Battle)"
date: 2027-01-02
tags:
  - development-log
  - explore-modes
  - science-detective
  - reverse-simulation
  - time-machine
  - formula-battle
aliases:
  - Phase 19 Explore Modes Upgrade
---

# Phase 19 — Nâng Cấp Trực Quan 4 Chế Độ Khám Phá Tương Tác

> [!success] Kiểm Chứng Toàn Hệ Thống Hoàn Hảo
> - **ESLint (`npm run lint`)**: 0 lỗi, 0 cảnh báo
> - **TypeScript (`npm run typecheck`)**: 0 lỗi
> - **Vitest (`npm test`)**: 37/37 PASSED
> - **Pytest (`pytest apps/scientific-api/tests -v`)**: 5/5 PASSED
> - **Next.js 15 Production Build**: 235/235 routes thành công
> - **Playwright E2E (`npm run test:e2e`)**: 26/26 PASSED (`tests/e2e/aetheria.spec.ts` + `tests/e2e/explore-modes.spec.ts`)
> - **Graphify (`graphify update .`)**: 1.476 nodes, 2.790 edges, 133 communities

## 1. Kiến Trúc Visualizer Mới (`ExploreVisualizers.tsx`)

Tạo module `apps/web/src/components/explore/ExploreVisualizers.tsx` cung cấp các dụng cụ và buồng thí nghiệm SVG tương tác chuẩn xác theo mô hình của [[Aetheria Academy]] và [[Simulation Engine]]:

- **`ScienceDetectiveEvidenceChamber` (`/explore/science-detective`)**:
  - Buồng mô phỏng đối chiếu **Mô hình đang lỗi (Bug)** vs **Mô hình sau khi vá lỗi** chạy hoạt ảnh `requestAnimationFrame` theo thời gian thực cho cả 3 vụ án (`case-vacuum-fall`, `case-friction-reverse`, `case-water-molar`).
  - Hỗ trợ chế độ **Quay chậm 0.5x**, nút **Chạy lại đối chiếu**, và hiển thị công thức toán-hóa chuẩn KaTeX.
- **`ReverseTargetGauge` (`/explore/reverse-simulation`)**:
  - Thước đo độ lệch mục tiêu bằng đồng thau với vùng dung sai xanh lá `[targetOutput - tolerance, targetOutput + tolerance]`, kim chỉ thị trượt theo tham số, cảnh báo độ thiếu/vượt tức thời và công thức biến đổi ngược tương ứng từng nhiệm vụ (`rev-100m`, `rev-pendulum-2s`, `rev-parabola`, `rev-velocity`).
- **`HistoricalInstrumentStage` (`/explore/time-machine`)**:
  - 7 minh họa SVG dụng cụ khoa học đặc trưng từng thời kỳ (`ancient-greece`, `seventeenth-century`, `newton-1687`, `nineteenth-century`, `mendeleev-1869`, `twentieth-century`, `space-age`) kết hợp nút đóng dấu **"Ghi dấu Khám phá Kỷ nguyên này (+15 XP)"** đồng bộ qua `PATCH /api/profile`.

## 2. Đấu Trường Công Thức Đa Hành Tinh (`FormulaBattlePage`)

- Bổ sung 3 vòng đấu trọng lực có thể chuyển đổi ngay trên sân đấu `/explore/formula-battle`:
  - **Vòng 1: Trái Đất** ($g = 9.8\;\text{m/s}^2$, mục tiêu $20.4\;\text{m}$)
  - **Vòng 2: Mặt Trăng** ($g = 1.62\;\text{m/s}^2$, mục tiêu $30.0\;\text{m}$)
  - **Vòng 3: Sao Hỏa** ($g = 3.71\;\text{m/s}^2$, mục tiêu $25.0\;\text{m}$)
- Hoạt ảnh hai quả cầu bay đồng thời dọc quỹ đạo `arc1` và `arc2` bằng `requestAnimationFrame`, kèm bảng tổng sắp tương phản cao Academy Navy `#243447`.

## Liên Kết Liên Quan
- [[Home]]
- [[Phase-18-10-Kit-STEM-And-Lab-Instruments]]

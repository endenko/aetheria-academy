---
title: "Phase 21 — Sân Khấu Hiện Tượng Công Thức Động, 15 Trạng Thái Chibi & Sinh Lý Học Chuyển Động"
date: 2027-01-03
tags:
  - development-log
  - formula-stage
  - chibi-animations
  - biology-physiology
  - daily-discovery
aliases:
  - Phase 21 Phenomenon & Physiology Animations
---

# Phase 21 — Sân Khấu Hiện Tượng Công Thức, 15 Biểu Cảm Chibi & Sinh Lý Chuyển Động

> [!success] Kiểm Chứng Toàn Hệ Thống Hoàn Hảo
> - **ESLint (`npm run lint`)**: 0 lỗi, 0 cảnh báo
> - **TypeScript (`npm run typecheck`)**: 0 lỗi
> - **Vitest (`npm test`)**: 42/42 PASSED
> - **Pytest (`pytest apps/scientific-api/tests -v`)**: 5/5 PASSED
> - **Next.js 15 Production Build**: 236/236 routes thành công
> - **Playwright E2E (`npm run test:e2e`)**: 32/32 PASSED (`aetheria.spec.ts` + `explore-modes.spec.ts` + `media-hub.spec.ts` + `phase21-upgrades.spec.ts`)
> - **Graphify (`graphify update .`)**: 1.537 nodes, 2.889 edges, 135 communities

## 1. Sân Khấu Hiện Tượng Động Trên Tất Cả 321+ Trang Công Thức (`/formulas/[slug]`)

- Tạo `apps/web/src/components/FormulaPhenomenonStage.tsx` nhúng trực tiếp vào `InteractiveFormulaPlayground.tsx`:
  - Khi học sinh thay đổi biến số hoặc nhấp chọn từng đại lượng ($F, m, a, U, I, R, l, g, \text{pH}...$), mô hình SVG động chạy theo `requestAnimationFrame` phản hồi tức thời: xe đẩy tăng tốc, bóng đèn định luật Ohm sáng rực cùng dòng electron chuyển động, con lắc dao động đúng $\omega = \sqrt{g/l}$, bình hóa học đổi màu theo pH và quỹ đạo hành tinh xoay mượt mà.
- Tích hợp `ContextMediaShowcase` vào `/formulas/[slug]` giúp học sinh xem thêm video thí nghiệm thực tế, ảnh tư liệu và tải file `.CSV`/`.JSON` ngay bên dưới từng công thức.

## 2. Mở Rộng 15 Trạng Thái Chibi & Sinh Lý Học Chuyển Động

- **`packages/ui/src/Characters.tsx` & `LandingInteractiveSections.tsx`**: Mở rộng lớp phủ trạng thái (cánh cú `Flying`, bóng suy nghĩ `Thinking`, sao chúc mừng `Celebrating`/`Discovering`, chữ `Zzz` khi `Sleeping`) và nút **"+ Đủ 15 biểu cảm"** trên Trang chủ.
- **Mô hình Sinh học Chuyển động (`MathBioAstroSimulations.tsx` & `globals.css`)**: Bổ sung `@keyframes dashFlow` và `heartbeatPulse` cho tuần hoàn máu đỏ/xanh + nhịp tim & cung lượng tim, tia nắng & bọt khí O₂ quang hợp, chu trình bốc hơi – mưa rơi vòng tuần hoàn nước và xung thần kinh hướng tâm – ly tâm.
- **Dashboard Học sinh (`/dashboard`)**: Mở rộng `DAILY_DISCOVERY_QUESTIONS` lên 5 câu hỏi liên môn kèm nút chuyển câu và thẻ truy cập nhanh `/media-hub`.

## Liên Kết Liên Quan
- [[Home]]
- [[Phase-20-Multimedia-Observatory-And-Datasets]]

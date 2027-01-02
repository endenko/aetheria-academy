---
title: "Phase 22 — Máy Vẽ Đồ Thị Đa Hàm Giải Tích, Bảng Tuần Hoàn Subatomic & Lumi Tutor Trực Quan"
date: 2027-01-03
tags:
  - development-log
  - graphing-calculator
  - periodic-table
  - lumi-tutor
  - verification
aliases:
  - Phase 22 STEM Workbenches Upgrade
---

# Phase 22 — Nâng Cấp Máy Vẽ Đồ Thị, Bảng Tuần Hoàn 118 Nguyên Tố & Trợ Lý Lumi AI Trực Quan

> [!success] Kiểm Chứng Toàn Hệ Thống Hoàn Hảo
> - **ESLint (`npm run lint`)**: 0 lỗi, 0 cảnh báo
> - **TypeScript (`npm run typecheck`)**: 0 lỗi
> - **Vitest (`npm test`)**: 42/42 PASSED
> - **Pytest (`pytest apps/scientific-api/tests -v`)**: 5/5 PASSED
> - **Next.js 15 Production Build**: 236/236 routes thành công
> - **Playwright E2E (`npm run test:e2e`)**: 35/35 PASSED (`aetheria.spec.ts` + `explore-modes.spec.ts` + `media-hub.spec.ts` + `phase21-upgrades.spec.ts` + `phase22-upgrades.spec.ts`)
> - **Graphify (`graphify update .`)**: 1.546 nodes, 2.900 edges, 140 communities

## 1. Máy Vẽ Đồ Thị Đa Hàm & Giải Tích (`/graphing` & `MAT09`)

- Nâng cấp `QuadraticGraphSim` (`apps/web/src/components/simulations/MathBioAstroSimulations.tsx`):
  - **Vẽ đồng thời hai hàm $f(x)$ và $g(x)$**: Tự động dò và đánh dấu giao điểm $(x, y)$ trên hệ trục $Oxy$.
  - **Tiếp tuyến & Tích phân trực quan**: Vẽ tiếp tuyến màu vàng đồng tại điểm $x_0$ cùng vùng tô diện tích tích phân Riemann $\int_0^b f(x)\,dx$ có thể điều chỉnh cận trên $b$.
  - **Chip hàm mẫu & Xuất `.CSV`**: Chuyển nhanh hàm bậc ba, sóng tắt dần, hàm cos kép và xuất bảng giá trị $(x, f(x), g(x))$ ra file `.CSV`, kèm `ContextMediaShowcase` trên `/graphing`.

## 2. Bảng Tuần Hoàn 118 Nguyên Tố & Xưởng Phân Tử (`/periodic-table`, `/molecules`)

- Bổ sung phân tích hạt hạ nguyên tử (`Proton p⁺`, `Neutron n⁰`, `e⁻` lớp ngoài cùng) và nút **"Tải 118 NT (.CSV)"** tải trọn bộ 118 nguyên tố chuẩn IUPAC từ `PERIODIC_ELEMENTS`.
- Tích hợp `ContextMediaShowcase` vào `/periodic-table` và `/molecules` để xem thí nghiệm ngọn lửa kim loại ĐH Harvard và tải dữ liệu thực tế.

## 3. Khung Minh Họa Ngữ Cảnh Trực Quan Trong Lumi AI (`/tutor`)

- Thêm hộp SVG `renderTutorVisual()` phản ứng tức thời theo môn học & thông số thanh trượt (`a = F/m`, màu dung dịch `pH`, độ sáng pha Mặt Trăng, đồ thị Parabol $\Delta$, bào quan tế bào), nút **"Mở mô phỏng trực tiếp"** và **"Xuất (.TXT)"** lưu biên bản hỏi đáp.

## Liên Kết Liên Quan
- [[Home]]
- [[Phase-21-Formula-Phenomenon-And-Bio-Animations]]

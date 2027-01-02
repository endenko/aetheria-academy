---
title: "Phase 18 — Hoàn Thiện 10 Bộ Kit STEM & Dụng Cụ Thao Tác Phòng Thí Nghiệm Hóa"
date: 2027-01-02
tags:
  - development-log
  - archimedes
  - lever-workbench
  - virtual-chemistry-lab
  - verification
aliases:
  - Phase 18 Practical Models Expansion
---

# Phase 18 — Mở Rộng 10 Bộ Kit STEM Thực Hành & Dụng Cụ Thao Tác Hóa Học

> [!success] Kiểm Chứng Toàn Hệ Thống Hoàn Hảo
> - **ESLint (`npm run lint`)**: 0 lỗi, 0 cảnh báo
> - **TypeScript (`npm run typecheck`)**: 0 lỗi
> - **Vitest (`npm test`)**: 37/37 PASSED
> - **Pytest (`pytest apps/scientific-api/tests -v`)**: 5/5 PASSED
> - **Next.js 15 Production Build**: 235/235 routes thành công
> - **Playwright E2E (`npm run test:e2e`)**: 22/22 PASSED

## 1. Bổ Sung Kit 9 & Kit 10 (Nâng Tổng Số Xưởng STEM Lên 10 Bộ Kit)

- **Kit 9 — Bể Nhúng Lực Đẩy Archimedes & Cân Lực Kế Thực Hành (`evaluateBuoyancyCrane`)**: Chọn vật liệu (`Gỗ thông`, `Nước đá`, `Nhôm`, `Sắt rèn`, `Đồng đỏ`), chất lỏng (`Nước ngọt`, `Nước biển`, `Dầu thực vật`, `Nước muối bão hòa`), thể tích $V$ (`0.5–5.0 dm³`) và độ hạ ròng rọc (`0–100%`). Minh họa ròng rọc lực kế giảm số chỉ khi hạ xuống bể, dây chùng về `0 N` khi vật nổi cân bằng và thể tích nước tràn sang bình hứng chia vạch mL.
- **Kit 10 — Bàn Thực Hành Cân Đòn Bẩy Đa Quả Cân (`evaluateLeverWorkbench`)**: Treo và dịch chuyển khoảng cách móc quả cân hai bên điểm tựa `O`, tính mô-men quay $M_{\text{trái}}$ vs $M_{\text{phải}}$, xoay góc nghiêng thanh đòn theo $\Delta M$ và hoàn thành thử thách đòn bẩy $3:1$.

## 2. Dụng Cụ Thao Tác Thực Tế Trong Phòng Thí Nghiệm Hóa Ảo (`VirtualChemistryLabSim`)

Bổ sung 3 thao tác thí nghiệm trực tiếp ngay trên cốc thủy tinh phản ứng:
- **Khuấy đũa thủy tinh**: Hiệu ứng đũa khuấy nghiêng chuyển động trong dung dịch.
- **Nhỏ Quỳ tím (Pipet)**: Nhỏ giọt chỉ thị màu trực quan và hiển thị kết luận màu quỳ tím tương ứng độ pH hiện tại (`Đỏ hồng`, `Tím chuẩn`, `Xanh dương`).
- **Đèn cồn đun nhẹ (+22°C)**: Bật/tắt ngọn lửa đèn cồn dưới chân đế làm tăng nhiệt độ thực nghiệm.

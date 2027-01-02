---
title: "Phase 17 — Chi Tiết Hóa Lời Giải, Bảng Đối Chiếu Định Lượng & Kiểm Chứng Liên Môn"
date: 2027-01-02
tags:
  - development-log
  - formula-playground
  - simulation-workspace
  - verification
aliases:
  - Phase 17 Deep Educational Breakdowns
---

# Phase 17 — Làm Sâu Chi Tiết Toàn Bộ Công Thức, Mô Phỏng & Khái Niệm Liên Môn

> [!success] Kiểm Chứng Cuối Cùng (22/22 E2E)
> - **Vitest (`npm test`)**: 37/37 PASSED
> - **Pytest (`pytest apps/scientific-api/tests -v`)**: 5/5 PASSED
> - **Next.js 15 Production Build**: 235/235 routes thành công
> - **Playwright E2E (`npm run test:e2e`)**: 22/22 PASSED

## 1. Chi Tiết Hóa 135 Mô Phỏng Trong `UniversalSimulationWorkspace.tsx`

- **Hướng dẫn Thực hành 4 Bước Cụ thể**: Hiển thị trực tiếp ở chế độ *Hướng dẫn* (`Quan sát → Dự đoán → Thay 1 biến → Kết luận`) để học sinh biết rõ trình tự thao tác khoa học.
- **Bảng Đối Chiếu Chênh Lệch Định Lượng (Chế độ So sánh A vs B)**: Tự động tính toán giá trị chênh lệch $\Delta = B - A$ và tỷ lệ phần trăm thay đổi (`+100%`, `-50%`) cho từng biến đầu vào & đại lượng đầu ra.
- **Bảng Thông Số Đang Đo Trực Tiếp & Gợi ý Hỏi Lumi AI**: Tổng hợp biến đang thử & kết quả tại Phiếu Tóm Tắt Lý Thuyết kèm 3 câu hỏi mẫu đặt thẳng vào Cú Lumi AI.

## 2. Chi Tiết Hóa 321+ Công Thức Trong `InteractiveFormulaPlayground.tsx`

- **Bảng Đầy Đủ Ý Nghĩa & Đơn Vị Chuẩn SI**: Liệt kê cùng lúc mọi biến số của công thức (`Ký hiệu | Tên đại lượng | Đơn vị SI | Ý nghĩa & Điều kiện xác định | Giá trị hiện tại`), chạm vào từng dòng để làm nổi bật thanh trượt tương ứng.
- **Bảng So Sánh Ban Đầu vs Thay Đổi**: Bảng 4 cột (`Đại lượng | Ban đầu | Thay đổi | Tỉ lệ`) đi kèm phân tích định lượng.

## 3. Kiểm Chứng Hình Học, Sinh Học & Thiên Văn Trong `MathBioAstroSimulations.tsx`

- **Hình học 3D (`Geometry3DSim`)**: Hiển thị tóm tắt hình trải phẳng và kiểm chứng trực tiếp **Công thức Euler đa diện lồi** $V - E + F = 2$.
- **Sinh học (`BiologyModelSim`)**: Bổ sung danh sách chọn nhanh toàn bộ thành phần cấu tạo trong mô hình đang xem.
- **Thiên văn học (`AstronomyObservatorySim`)**: Tính trực tiếp và hiển thị kiểm chứng **Định luật III Kepler** $T^2 / a^3 \approx 1.00$ năm²/AU³ cùng chiều tự quay hành tinh.

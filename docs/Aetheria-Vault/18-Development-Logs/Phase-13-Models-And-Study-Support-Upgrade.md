---
title: "Phase 13: Nâng cấp Chiều sâu Mô hình & Hệ thống Hỗ trợ Học tập"
date: 2027-01-02
tags:
  - development-log
  - simulations
  - study-support
  - verification
aliases:
  - Study Support Upgrade Pass
---

# Nhật ký Phát triển — Đợt Nâng cấp Mô hình & Hỗ trợ Học tập Toàn diện

> [!summary] Kết quả kiểm chứng
> Toàn bộ 36/36 Vitest, 5/5 Pytest, 234/234 trang Next.js Build và 19/19 Playwright E2E đều đạt sau khi hoàn tất mã nguồn.

## 1. Các mô hình khoa học được nâng cấp trực quan

```mermaid
flowchart LR
    SIM["135 Mô phỏng Khoa học"] --> PHY["Vật lý: Ròng rọc, Áp suất kép, Piston Bourdon, Quang điện, Điện trường, Dẫn nhiệt"]
    SIM --> CHE["Hóa học: Cân Mol 24.79L, Cân bằng NH3 động, Nhật ký Lab Ảo"]
    SIM --> BIO["Sinh học: Tháp Lindeman 10%, Phế nang O2/CO2, Cung phản xạ, Enzyme Tiêu hóa"]
    SIM --> AST["Thiên văn: Quỹ đạo RK4 vectơ v & F_g, Thước R⊕ Hệ Mặt Trời"]
```

- **Vật lý**: Ròng rọc cố định/động nhiều nhánh dây kèm cân bằng công; Áp suất kép (rắn `p = F/S` & thủy tĩnh `p = ρgh`); Xi-lanh khí lý tưởng kèm áp kế Bourdon; Hiệu ứng quang điện đổi màu chùm photon theo bước sóng λ + ampe kế vi dòng; Điện trường điểm & điện tích thử `q₀` tỉ lệ `1/r²`; Thanh dẫn nhiệt dao động mạng tinh thể.
- **Hóa học**: Mô hình riêng `mole-scale` cho [[Can-Bang-Phuong-Trinh|hệ thức Mol]] (`n = m/M` và bóng khí 24.79 L ĐKC); Haber-Bosch với bầy phân tử động `N₂, H₂, NH₃`; Phòng Lab Hóa ảo có Nhật ký quan sát và nút lưu 1 chạm vào Sổ tay.
- **Sinh học & Thiên văn học**: Tháp năng lượng Lindeman 4 bậc tính theo quy tắc 10%; Nhãn trao đổi khí & enzyme tiêu hóa; Vectơ `v` tiếp tuyến + `F_g` hướng tâm trong bài quỹ đạo RK4 và thước đo bán kính `R⊕`.

## 2. Công cụ hỗ trợ học tập xuyên suốt

- **UniversalSimulationWorkspace**: Bổ sung **Phiếu Tóm Tắt Lý Thuyết, Ghi Chép Nhanh (điền tự động thông số đo) & 2 Câu hỏi Vận dụng nhanh** ngay trên mọi trang mô phỏng.
- **Trung tâm Luyện thi (`/exam-preparation`)**: Xây dựng `ExamPrepStudio` gồm **Thẻ Lật Active Recall** lọc theo khối THCS/THPT & môn học (có lưu tiến độ *Đã thuộc* + *Sai lầm hay gặp*) và **Đề Thi Thử Tốc Độ 5 Câu Bấm Giờ**.
- **Phòng Luyện tập (`/practice`)**: Tìm kiếm từ khóa xuyên `1.050+` câu hỏi, bộ đếm phiên (`đúng/tổng` & `+XP`), gợi ý công thức tại chỗ và nút **Hỏi Lumi AI** gắn sẵn câu hỏi.
- **Trợ lý Lumi AI (`/tutor`)**: Tự động nhận ngữ cảnh qua URL (`?subject=&grade=&q=`), gợi ý câu hỏi theo cả 5 môn học và nút **Lưu giải thích vào Sổ tay**.

## Liên kết nội bộ

- [[Home]]
- [[Phase-01-to-12-Completion-Report]]

---
title: "Phase 16 — Nâng Cấp Toàn Diện Giao Diện Thực Hành Giảng Dạy & Lớp Học"
date: 2027-01-02
tags:
  - development-log
  - classroom-teaching
  - presentation-mode
  - teacher-dashboard
  - worksheet
aliases:
  - Phase 16 Classroom Teaching UI
---

# Phase 16 — Trung Tâm Giảng Dạy Tương Tác & Trình Chiếu Lớp Học

> [!success] Kiểm Chứng Hoàn Chỉnh (21/21 E2E)
> Toàn bộ 6 màn hình giảng dạy và học tập trên lớp (`/presentation`, `/teacher`, `/teacher/assignments`, `/teacher/students`, `/lessons/[slug]`, `/classrooms`) đều đã vượt qua **ESLint**, **TypeScript**, **Vitest (37/37)**, **Pytest (5/5)**, **Next build (235/235)** và **Playwright E2E (21/21)**.

## 1. Smartboard Presentation Studio (`/presentation`)

Biến màn hình trình chiếu thành bảng tương tác giảng dạy thực thụ:
- **Đồng hồ Đếm ngược Thảo luận Nhóm**: Tùy chọn `30s`, `1p`, `3p`, `Play / Pause / Reset` phục vụ chia cặp thảo luận trước khi làm thí nghiệm.
- **Che Công thức Dự đoán (`Prediction Freeze Mode`)**: Khóa công thức toán học để cả lớp tự lập luận rồi mở khóa đối chiếu tức thì.
- **Lớp Bút Vẽ Chú thích Trực tiếp trên Màn hình (Chalkboard Pen Overlay)**: 4 màu phấn vẽ ngay lên mô phỏng SVG và tắt/bật linh hoạt khi cần bấm thanh trượt.
- **Nhúng Trực tiếp Xưởng Thực hành STEM (8 Bộ Kit)** và chế độ Toàn màn hình (`Fullscreen API`) cùng thanh tỉ lệ bình chọn ẩn danh trực quan.

## 2. Bộ Công Cụ Giáo Viên (`/teacher`, `/teacher/assignments`, `/teacher/students`)

- **Bảng Điều Khiển Giáo Viên (`/teacher`)**: Thêm **4 Bộ Sưu Tập Giáo Án Thực Hành Nhanh** (mở Smartboard hoặc giao bài mẫu chỉ bằng 1 chạm), **Biểu đồ Thực hành Lớp học (`Recharts BarChart`)** và **Radar Sai Lầm Phổ Biến** liên kết tới đúng thí nghiệm chứng minh ngược.
- **Giao Bài Tập (`/teacher/assignments`)**: Hỗ trợ 3 mẫu phiếu giao bài 1-click, nạp sẵn từ URL (`?title=...&slug=...`), lọc theo loại bài tập, thanh phần trăm nộp bài và xem danh sách chi tiết học sinh đã nộp.
- **Quản Lý Học Sinh (`/teacher/students`)**: Tìm kiếm, lọc theo khối lớp `6–12`, nhãn đánh giá tự động và phiếu hồ sơ từng học sinh kèm nút sao chép lời nhận xét gửi phụ huynh.

## 3. Chế Độ Sư Phạm & Phiếu Thực Hành Trong Bài Học (`/lessons/[slug]` & `/classrooms`)

- **Chế độ Giảng dạy (GV)** ngay trong [[Định luật II Newton]] và 213 bài học: Hiển thị gợi ý sư phạm chia nhóm cho từng bước trong 7 bước học tập và nút **Chiếu lên Bảng**.
- **Phiếu Thực Hành Học Sinh (Giả thuyết → Quan sát → Kết luận)**: Cho phép điền kết quả thí nghiệm ngay dưới mô phỏng và lưu trực tiếp vào Sổ tay cá nhân (`POST /api/notebooks`).
- **Bình chọn Dự đoán Lớp học (`/classrooms`)**: Hiển thị biểu đồ thanh phần trăm rõ nét khi giáo viên công bố đáp án.

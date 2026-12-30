---
title: API Contracts
tags: [api, backend]
---

# Giao diện API & Next.js Route Handlers

- `GET /api/health` — Trạng thái hệ thống và kho lưu trữ
- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/forgot-password`, `GET /api/auth/me`
- `GET/PATCH /api/profile` — Hồ sơ, lớp học, mục tiêu và tùy chọn trợ năng
- `GET/POST /api/experiments` — Lưu, tải, so sánh phiên thí nghiệm & ảnh chụp
- `GET/POST/PATCH/DELETE /api/notebooks` — Sổ tay cá nhân & xuất CSV/JSON
- `GET/POST /api/quizzes` — Chấm điểm bài kiểm tra & cộng XP chống trùng lặp
- `GET/POST /api/classrooms`, `POST /api/classrooms/join`, `POST /api/classrooms/polls`, `POST /api/classrooms/assignments`
- `POST /api/tutor` — Trợ lý Lumi AI nhận ngữ cảnh bài học & thông số thí nghiệm
- `GET/POST/PATCH /api/admin/content` — Quản trị xuất bản bài học & nhật ký kiểm toán
- `apps/scientific-api` (`http://localhost:8000`) — Dịch vụ FastAPI tính toán khoa học Python + NumPy

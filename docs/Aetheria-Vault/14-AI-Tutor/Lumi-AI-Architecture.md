---
title: Lumi AI Architecture
tags: [ai-tutor, lumi]
---

# Kiến trúc Trợ lý Học tập Lumi AI

- Nhận ngữ cảnh có cấu trúc: `{ grade, subject, lesson, parameters, results, learningMode }`.
- Truy xuất từ kho bài học đã xác thực và dùng **bộ tính toán xác định** để đảm bảo con số luôn chính xác 100%.
- Hoạt động theo phương pháp gợi mở (Socratic) trước khi đưa lời giải hoàn chỉnh.
- Có sẵn động cơ giải thích ngoại tuyến thông minh khi không cấu hình khóa LLM bên ngoài.

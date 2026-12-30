---
title: ADR-002 Local and Supabase Persistence Adapter
status: accepted
tags: [adr, database]
---

# ADR-002: Lớp Lưu trữ Song song Supabase & Cục bộ

## Quyết định
Cung cấp đầy đủ SQL migrations + RLS cho Supabase PostgreSQL tại `supabase/migrations/`, đồng thời cài đặt Repository Adapter tự động sử dụng kho JSON nguyên tử `.aetheria-data/db.json` kèm mã hóa mật khẩu `scrypt` và cookie ký HMAC khi chưa cấu hình khóa đám mây.

## Lợi ích
Website hoạt động 100% tính năng thật ngay lập tức trên máy cục bộ và sẵn sàng nối Supabase sản xuất chỉ bằng biến môi trường.

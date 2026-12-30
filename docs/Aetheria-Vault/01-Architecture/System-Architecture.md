---
title: System Architecture
tags:
  - architecture
  - overview
---

# Kiến trúc Hệ thống Aetheria Academy

```mermaid
flowchart TD
    Browser["Trình duyệt Học sinh / Giáo viên"] --> Web["apps/web (Next.js 15 App Router)"]
    Web --> UI["@aetheria/ui & @aetheria/design-system"]
    Web --> SimCore["@aetheria/simulation-core"]
    SimCore --> Phy["@aetheria/physics-engine"]
    SimCore --> Che["@aetheria/chemistry-engine"]
    SimCore --> Mat["@aetheria/mathematics-engine"]
    SimCore --> Bio["@aetheria/biology-engine"]
    SimCore --> Ast["@aetheria/astronomy-engine"]
    Web --> Formula["@aetheria/formula-engine"]
    Web --> Assess["@aetheria/assessment-engine"]
    Web --> Content["@aetheria/educational-content"]
    Web --> API["Next.js Route Handlers (/api/*)"]
    API --> Repo["Repository Adapter"]
    Repo --> Supabase["Supabase PostgreSQL + RLS"]
    Repo --> LocalDB["Local Persistent Store (.aetheria-data/db.json)"]
    API --> PyAPI["apps/scientific-api (FastAPI + NumPy)"]
```

## Nguyên tắc thiết kế cốt lõi
1. **Tách biệt tính toán khoa học và giao diện**: Toàn bộ phương trình và bộ giải số nằm trong `packages/*-engine`.
2. **Đơn vị SI thống nhất**: Bộ giải nội bộ dùng chuẩn SI; lớp UI chịu trách nhiệm chuyển đổi đơn vị hiển thị.
3. **Không phụ thuộc AI trả phí**: Lumi AI dùng bộ giải xác định và tri thức đã kiểm chứng làm nguồn sự thật.
4. **Sẵn sàng triển khai**: Hỗ trợ Supabase PostgreSQL + RLS và tự động dự phòng kho dữ liệu bền vững cục bộ khi chạy không cần cấu hình đám mây.

Xem thêm: [[19-Architecture-Decisions/ADR-001-Monorepo-And-Simulation-Core]], [[09-Simulation-Engine/Universal-Simulation-Architecture]].

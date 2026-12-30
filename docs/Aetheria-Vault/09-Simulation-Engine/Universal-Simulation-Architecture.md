---
title: Universal Simulation Engine
tags: [simulation, architecture]
---

# Động cơ Mô phỏng Hợp nhất (`@aetheria/simulation-core`)

Mọi mô phỏng cài đặt giao diện chuẩn `SimulationEngine<TParameters, TState, TResults>` với:
- Bước thời gian cố định (`FixedTimestepRunner`, mặc định $\Delta t = 1/120\,\text{s}$) đảm bảo tốc độ khung hình không làm sai lệch kết quả vật lý.
- Đơn vị SI chuẩn bên trong bộ giải.
- Bộ ghi thí nghiệm `ExperimentRecorder` hỗ trợ lưu snapshot, phát lại, so sánh hai kịch bản và xuất CSV/JSON.
- Tự động tạm dừng khi tab bị ẩn (`document.hidden`) và tôn trọng `prefers-reduced-motion`.

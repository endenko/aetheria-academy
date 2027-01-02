---
title: "Phase 14 — Xưởng Thực Hành STEM, Bề Mặt Cổ Điển & Minh Họa Cắt Lớp"
date: 2027-01-02
tags:
  - development-log
  - stem-workshop
  - ui-polish
  - physics-simulations
aliases:
  - Phase 14 STEM & Visual Upgrade
---

# Phase 14 — Xưởng Thực Hành STEM & Nâng Cấp Trực Quan Sâu

> [!success] Kết quả Kiểm thử Toàn diện
> Tất cả **37 bài test Vitest**, **5 bài test Pytest**, **235/235 trang Next.js Build**, **0 lỗi ESLint / TypeScript** và **20/20 bộ kiểm thử Playwright E2E** (bao gồm 52 route HTTP 200 và 7 kích thước màn hình `360x800` → `1920x1080`) đều đạt hoàn toàn.

## 1. Xưởng Thực Hành STEM Chế Tạo & Kiểm Thử (`/explore/stem-workshop`)

Tách toàn bộ mô hình toán học kỹ thuật thuần túy vào `packages/physics-engine/src/stem-kits.ts` theo đúng quy tắc kiến trúc trong `AGENTS.md`:

- **Kit 1 — Cầu Giàn Chịu Lực (`evaluateStemBridge`)**: Tính độ võng Euler-Bernoulli, mô-men uốn giảm chấn theo số nhịp giàn tam giác Warren, ứng suất uốn vs ngưỡng bền vật liệu (`Gỗ Balsa`, `Tre già`, `Thép hợp kim`), hiển thị vết gãy/võng thời gian thực và thông điệp kỹ sư.
- **Kit 2 — Tên Lửa Nước Áp Suất (`evaluateWaterRocket`)**: Mô hình hóa tối ưu tỉ lệ thể tích nước/khí nén (~33–40%), lực cản mũi chóp nhọn vs đầu phẳng ($C_d$), cùng hoạt ảnh phóng tên lửa trên nền lưới độ cao.
- **Kit 3 — Cột Lọc Nước 5 Tầng & Cân Bằng pH (`evaluateStemFiltration`)**: Sắp xếp động các tầng (`Sỏi`, `Cát to`, `Cát mịn`, `Than hoạt tính`, `Bông y tế`), tự động chẩn đoán lỗi tắc bùn nếu xếp tầng mịn lên trên và đo chỉ thị quỳ tím / độ đục NTU.
- **Kit 4 — Tuabin Gió Phát Điện (`evaluateSolarWindTurbine`)**: Quạt quay liên tục theo vận tốc góc thực tế `rotorRpm`, minh họa giới hạn Betz (59.3%), thất tốc góc pitch quá lớn, hộp số truyền động và thắp sáng trực tiếp dãy **12 đèn LED khu phố STEM**.

Liên kết trực tiếp vào [[Home]], thanh điều hướng `EXPLORE_LINKS`, trang `/laboratory` và điểm nhấn trang chủ `/`.

## 2. Minh Họa Cắt Lớp & Giải Thích "Tại Sao Lại Xảy Ra?"

Nâng cấp chi tiết các mô phỏng trọng tâm trong `apps/web/src/components/simulations/PhysicsSimulations.tsx`:

- **[[Định luật II Newton]] (`PHY02`)**: Bổ sung thước đo đường chạy chia mét `0m..35m`, mũi tên lực ma sát đối kháng $\vec{F}_{ms}$ và thanh so sánh trực quan tỉ lệ gia tốc $a_A / a_B$.
- **Rơi tự do (`PHY04`)**: Van hút chân không trạng thái động, đồng hồ bấm giờ kỹ thuật số trong ống kính, cặp vector trọng lực $P = mg$ và lực cản $F_{\text{cản}}$ trên cả hai vật, kèm hộp giải thích vì sao $a = mg/m = g$.
- **Con lắc đơn (`PHY05`)**: Thước đo góc bằng đồng $\pm \theta_0$, vector lực căng dây $\vec{T}$ và lực kéo về tiếp tuyến $\vec{F}_{kt}$, kèm giải thích khối lượng $m$ tự triệt tiêu.
- **Ném xiên (`PHY06`)**: Thước đo góc phóng $\alpha$, vạch trần $H_{\max}$, thang đo sân tập và **Tam giác phân tích vận tốc trực giao** $(v_x, v_y, \vec{v})$ di chuyển cùng quả bóng.
- **Định luật Ohm (`PHY35`)**: Ampe kế kim quay cơ học, 4 vòng màu điện trở, dây tóc Vonfram phát sáng và mô hình giải thích hạt tải điện trong mạch nối tiếp / song song.

## 3. Hoàn Thiện Thẩm Mỹ Cổ Điển (Academy Surface System)

Bổ sung lớp bề mặt xúc giác `.stem-workbench-surface`, `.stem-blueprint-grid`, `.academy-interactive-card` và tinh chỉnh `.academy-folio`, `.brass-frame` cùng `AcademyCard` để tạo chiều sâu giấy da cổ điển và đồng thau khắc nét mà vẫn bảo toàn toàn bộ độ tương phản văn bản và chế độ `reduced-motion`.

---
title: "Phase 15 — Mở rộng Xưởng STEM lên 8 Kit Chế tạo & Minh họa Sâu toàn Diện"
date: 2027-01-02
tags:
  - development-log
  - stem-workshop
  - optics
  - biology
  - electronics
  - verification
aliases:
  - Phase 15 8-Kit STEM Studio
---

# Phase 15 — Nâng cấp Toàn diện 8 Bộ Kit Thực Hành STEM & Cắt Lớp Trực Quan

> [!success] Chuỗi Kiểm thử Toàn Diện Đạt 100%
> - **Vitest (`npm test`)**: 37/37 PASSED
> - **Pytest (`pytest apps/scientific-api/tests -v`)**: 5/5 PASSED
> - **Next.js 15 Production Build**: 235/235 routes biên dịch thành công
> - **Playwright E2E (`npm run test:e2e`)**: 20/20 PASSED (bao gồm cả 8 bộ Kit STEM + các mô phỏng cắt lớp Vật lý/Hóa học)

## 1. Bổ sung 4 Bộ Kit STEM Mới (Tổng cộng 8 Bộ Kit trong `/explore/stem-workshop`)

1. **Kit 5 — Xe Thế Năng Dây Cót & Đường Dốc (`evaluateElasticRacer`)**: Tích hợp tỷ số truyền trục–bánh xe `7.5:1`, tính thế năng đàn hồi $E_{\text{el}} = \frac{1}{2}kx^2$, giới hạn ma sát bám mặt dốc $\mu N$ và cảnh báo hiện tượng *trượt bánh* khi lực kéo vượt ngưỡng bám.
2. **Kit 6 — Nhà Kính Thông Minh Quang Hợp (`evaluateSmartGreenhouse`)**: Mô phỏng phản ứng diệp lục trước phổ LED (Đỏ-Xanh hấp thụ mạnh vs ánh sáng Lục phản xạ), đường cong bão hòa $\text{CO}_2$ và hiệu ứng đóng khí khổng khi stress nhiệt $> 36^\circ\text{C}$.
3. **Kit 7 — Bàn Quang Học: Kính Thiên Văn & Tiềm Vọng (`evaluateOpticalInstrument`)**: Tia sáng khúc xạ hội tụ qua vật kính–thị kính Kepler ($G = f_1 / f_2$) và kiểm định định luật phản xạ $i = i'$ khi góc gương kính tiềm vọng lệch khỏi chuẩn $45^\circ$.
4. **Kit 8 — Mạch Báo Cháy Nhiệt Điện Trở NTC & Rơ-le (`evaluateThermistorAlarm`)**: Tính điện trở NTC theo phương trình Steinhart-Hart $R_{\text{NTC}}(T)$, cầu phân áp $V_{\text{out}}$ kích đóng cuộn rơ-le hú còi khi vượt ngưỡng $0.6 \cdot U$, hiệu chỉnh nhiệt độ kích hoạt trong dải $58\text{–}75^\circ\text{C}$.

## 2. Hoàn thiện Giải thích Cắt Lớp trên Vật lý, Hóa học & Dashboard

- **[[Định luật I Newton]] (`PHY01`) & [[Định luật III Newton]] (`PHY03`)**: Bổ sung cặp vector thẳng đứng $\vec{N}, \vec{P}$, thanh so sánh tỉ lệ gia tốc ngược khối lượng $|a_A|/|a_B| = m_B/m_A$ và giải thích vì sao lực trực đối đặt vào hai vật khác nhau nên không triệt tiêu.
- **Thang pH (`CHE14`) & Cân bằng Phương trình (`CHE08`)**: Thanh cân bằng logarit `[H⁺] vs [OH⁻]` và các quả cầu nguyên tử đếm trực quan theo từng nguyên tố hai vế.
- **Trang chủ học sinh (`/dashboard`)**: Tích hợp lối tắt trực tiếp tới **Xưởng Thực hành STEM (8 Bộ Kit Chế tạo)**.

---
title: Định luật II Newton
subject: Vật lý
grade: [8, 10]
tags:
  - physics
  - mechanics
  - newton
  - mvp
---

# Định luật II Newton

## Mục tiêu học tập
- Hiểu mối quan hệ định lượng giữa hợp lực tác dụng lên vật, khối lượng của vật và gia tốc thu được.
- Dự đoán được sự thay đổi của gia tốc khi tăng/giảm lực hoặc khối lượng.
- Vận dụng công thức $F_{\text{net}} = ma$ và các dạng biến đổi để giải bài tập thực tế.

## Kiến thức tiên quyết
- [[Định luật I Newton]]
- [[Lực]]
- [[Khối lượng]]
- [[Gia tốc]]

## Giải thích lý thuyết
Gia tốc của một vật cùng hướng với hợp lực tác dụng lên vật. Độ lớn của gia tốc tỉ lệ thuận với độ lớn của hợp lực và tỉ lệ nghịch với khối lượng của vật.

## Công thức
$$
\vec{a} = \frac{\sum \vec{F}}{m} \quad \Longleftrightarrow \quad F_{\text{net}} = m \cdot a
$$

## Ý nghĩa từng đại lượng
- $F_{\text{net}}$: Hợp lực tác dụng lên vật (N).
- $m$: Khối lượng quán tính của vật (kg), $m > 0$.
- $a$: Gia tốc của vật (m/s²).

## Đơn vị đo
- Lực: Newton ($\text{N} = \text{kg}\cdot\text{m/s}^2$).
- Khối lượng: kilôgam ($\text{kg}$), gam ($\text{g}$).
- Gia tốc: $\text{m/s}^2$.

## Điều kiện áp dụng
Áp dụng trong hệ quy chiếu quán tính, với vật có khối lượng không đổi và vận tốc nhỏ hơn rất nhiều so với tốc độ ánh sáng.

## Mô hình mô phỏng
- Mã mô phỏng: `PHY02` (`newton-second-law`).
- Hỗ trợ kéo thả hộp khối lượng lên xe gỗ, bật/tắt ma sát, so sánh song song 2 xe (xe A và xe B), hiển thị vector lực và đồ thị $v(t)$, $a(t)$, $x(t)$.

## Biến đầu vào
- Lực kéo $F \in [-100, 100]\,\text{N}$
- Khối lượng $m \in [0.5, 50]\,\text{kg}$
- Hệ số ma sát $\mu \in [0, 1]$

## Biến đầu ra
- Hợp lực $F_{\text{net}}$, lực ma sát $F_{\text{ms}}$, gia tốc $a$, vận tốc $v(t)$, quãng đường $x(t)$.

## Hoạt ảnh
Xe gỗ chuyển động trên sàn xưởng cơ khí cổ điển kèm mũi tên lực tỉ lệ theo độ lớn và quay bánh xe đồng bộ với quãng đường di chuyển.

## Câu hỏi dự đoán
> Nếu giữ nguyên hợp lực $20\,\text{N}$ nhưng tăng khối lượng xe từ $5\,\text{kg}$ lên $10\,\text{kg}$, gia tốc sẽ thay đổi như thế nào?

## Sai lầm thường gặp
- Nhầm lẫn giữa khối lượng và trọng lượng.
- Cho rằng có lực tác dụng thì vật luôn chuyển động với vận tốc không đổi (thực tế hợp lực khác 0 tạo ra gia tốc).

## Bài tập vận dụng
Một chiếc xe khối lượng $4\,\text{kg}$ đứng yên. Cần hợp lực bằng bao nhiêu để sau $5\,\text{s}$ xe đạt vận tốc $10\,\text{m/s}$? (Đáp án: $a = 2\,\text{m/s}^2 \Rightarrow F = 8\,\text{N}$).

## Kiểm thử tính đúng đắn
- $F = 20\,\text{N}, m = 5\,\text{kg} \Rightarrow a = 4\,\text{m/s}^2$.
- $F = 20\,\text{N}, m = 10\,\text{kg} \Rightarrow a = 2\,\text{m/s}^2$.

## Tài liệu tham khảo
- Sách giáo khoa Vật lý 10 — Chương trình GDPT 2018.
- Isaac Newton, *Philosophiæ Naturalis Principia Mathematica* (1687).

## Kiến thức liên quan
- [[Định luật I Newton]]
- [[Định luật III Newton]]
- [[Rơi tự do]]
- [[Con lắc đơn]]

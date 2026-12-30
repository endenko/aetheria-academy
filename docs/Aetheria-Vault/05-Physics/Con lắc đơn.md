---
title: Con lắc đơn
subject: Vật lý
grade: [11, 12]
tags:
  - physics
  - oscillation
  - pendulum
  - mvp
---

# Con lắc đơn

## Công thức (góc nhỏ $\theta_0 \le 10^\circ$)
$$
T = 2\pi\sqrt{\frac{l}{g}}, \qquad f = \frac{1}{T}
$$

## Phương trình phi tuyến cho góc lớn
$$
\frac{d^2\theta}{dt^2} + \frac{b}{m}\frac{d\theta}{dt} + \frac{g}{l}\sin\theta = 0
$$
Mô phỏng `PHY05` giải bằng Runge-Kutta bậc 4 (RK4) và so sánh trực tiếp chu kỳ thực tế với công thức gần đúng góc nhỏ.

## Kiểm thử tính đúng đắn
- $l = 1\,\text{m}, g = 9.8\,\text{m/s}^2 \implies T \approx 2.007\,\text{s}$.

## Kiến thức liên quan
- [[Định luật II Newton]]
- [[Rơi tự do]]

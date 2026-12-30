---
title: Testing & Scientific Validation
tags: [testing, qa, scientific-validation]
---

# Chiến lược Kiểm thử & Xác thực Khoa học

1. **Scientific Acceptance Tests (`tests/scientific/`)**: Kiểm định 12+ bài test chuẩn từ Mục 26 (Newton I/II/III, Rơi tự do, Ohm, Động năng, Thế năng, Con lắc đơn, Pythagoras, Hàm bậc hai, Thể tích lập phương, Khối lượng mol H₂O, Cân bằng phương trình, Thang pH).
2. **Unit & Integration Tests (`tests/unit/`, `tests/integration/`)**: Bộ giải công thức, chuyển đổi đơn vị, đánh giá trắc nghiệm, quản lý lớp học, chống farm XP.
3. **Python Scientific API Tests (`apps/scientific-api/tests/`)**: Kiểm thử FastAPI bằng Pytest.
4. **Playwright E2E & Responsive/Accessibility (`tests/e2e/`)**: Kiểm tra các màn hình từ `360x800` đến `1920x1080`, điều hướng bàn phím và tương tác mô phỏng thật.

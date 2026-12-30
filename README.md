# Aetheria Academy – Học viện Khoa học Kỳ diệu

> **Chạm vào kiến thức – Khám phá thế giới.**

Nền tảng học tập khoa học tương tác dành cho học sinh THCS và THPT Việt Nam (Lớp 6–12), kết hợp phòng thí nghiệm ảo, sách giáo khoa tương tác, công thức sống động và thế giới học viện khoa học châu Âu cổ điển.

## Điểm nhấn cốt lõi

- **Chu trình học tập 7 bước**: Quan sát → Dự đoán → Thí nghiệm → Phân tích → Giải thích → Vận dụng → Ôn tập.
- **Công cụ Công thức Tương tác & Formula to World**: Chạm vào từng đại lượng để thay đổi giá trị, biến đổi đại số hợp lệ, chuyển đổi đơn vị và biến công thức thành một thế giới mô phỏng sống động.
- **6 Chế độ Khám phá Đặc biệt**: *Formula to World*, *What If?*, *Cỗ máy Thời gian (Time Machine)*, *Đấu trường Công thức (Formula Battle)*, *Thám tử Khoa học (Science Detective)*, *Thí nghiệm Ngược (Reverse Simulation)*.
- **Hệ sinh thái 135 trải nghiệm tương tác**: Vật lý (45), Hóa học (30 + Bảng tuần hoàn 118 nguyên tố + Phòng thí nghiệm ảo + Xây dựng phân tử 3D), Toán học (35 + Máy vẽ đồ thị + Hình học 3D), Sinh học (15), Thiên văn học (10).
- **Trợ lý Lumi AI**: Hiểu ngữ cảnh bài học và thông số thí nghiệm đang chạy, lấy kết quả định lượng từ bộ giải xác định, hoạt động mượt cả khi không có khóa API ngoài.
- **Hệ thống Giáo viên & Quản trị**: Quản lý lớp học, mã mời, giao bài tập, trình chiếu toàn màn hình kèm bình chọn trực tiếp và bảng phân tích học tập.

## Chạy cục bộ

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Kiểm thử & Xác thực khoa học

```bash
npm test              # Vitest: unit + scientific acceptance + integration tests
npm run test:python   # Pytest: FastAPI scientific computing backend
npm run build         # Production Next.js build
npm run test:e2e      # Playwright E2E & responsive verification
```

## Cấu trúc Monorepo

- `apps/web`: Ứng dụng Next.js 15 (App Router, 45+ tuyến đường)
- `apps/scientific-api`: Dịch vụ tính toán khoa học FastAPI (Python + NumPy)
- `packages/*`: 14 gói chia sẻ (`shared-types`, `design-system`, `simulation-core`, `physics-engine`, `chemistry-engine`, `mathematics-engine`, `biology-engine`, `astronomy-engine`, `formula-engine`, `animation-engine`, `assessment-engine`, `educational-content`, `validation`, `ui`)
- `supabase/`: Di chuyển lược đồ PostgreSQL + Row Level Security (RLS) + dữ liệu mẫu
- `docs/Aetheria-Vault/`: Kho tri thức Obsidian đầy đủ với `[[Wikilinks]]`, sơ đồ Mermaid và Nhật ký 12 giai đoạn

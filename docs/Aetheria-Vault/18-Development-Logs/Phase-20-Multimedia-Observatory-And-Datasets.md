---
title: "Phase 20 — Kho Video Thí Nghiệm Thực Tế YouTube, Ảnh Tư Liệu & Dữ Liệu Thực Nghiệm Tải Về"
date: 2027-01-03
tags:
  - development-log
  - media-hub
  - youtube-experiments
  - datasets
  - verification
aliases:
  - Phase 20 Multimedia Observatory & Datasets
---

# Phase 20 — Kho Video Thực Tế YouTube, Ảnh Khoa Học NASA/Wikimedia & Dữ Liệu Tải Về

> [!success] Kiểm Chứng Toàn Hệ Thống Hoàn Hảo
> - **ESLint (`npm run lint`)**: 0 lỗi, 0 cảnh báo
> - **TypeScript (`npm run typecheck`)**: 0 lỗi
> - **Vitest (`npm test`)**: 42/42 PASSED (`tests/unit/media-assets.test.ts` + `acceptance` + `engines` + `comprehensive-science`)
> - **Pytest (`pytest apps/scientific-api/tests -v`)**: 5/5 PASSED
> - **Next.js 15 Production Build**: 236/236 routes thành công
> - **Playwright E2E (`npm run test:e2e`)**: 29/29 PASSED (`aetheria.spec.ts` + `explore-modes.spec.ts` + `media-hub.spec.ts`)
> - **Graphify (`graphify update .`)**: 1.525 nodes, 2.868 edges, 137 communities

## 1. Hệ Thống Kho Tư Liệu Đa Phương Tiện Xác Thực (`packages/educational-content/src/media.ts`)

- **18 Video Thí Nghiệm Thực Tế trên YouTube** (xác thực qua `youtube.com/oembed`, kèm thumbnail cục bộ `apps/web/public/media/yt-thumbs/`): Apollo 15 búa & lông chim (NASA Solar System), Định luật II Newton (PASCO, QuantumBoffin), Bắn mục tiêu rơi tự do (ĐH Harvard), Sóng con lắc (Physics Ninja), Giao thoa hai khe Young (Veritasium, Physics Demos), Cảm ứng điện từ Faraday & Định luật Lenz (Penn Online Learning), Định luật Ohm, Cầu vồng chất chỉ thị vạn năng, Thử màu ngọn lửa kim loại (ĐH Harvard), Chứng minh Pythagoras bằng bình nước quay, Tế bào Elodea & nguyên phân rễ hành dưới kính hiển vi, Hệ Mặt Trời 101 (National Geographic).
- **11 Tư Liệu Ảnh & Ảnh Động Thật** (`apps/web/public/media/real/`): Ảnh động NASA Apollo 15 GIF, Con lắc Newton GIF, Bản khắc Principia 1846, Hoa văn sóng dừng Chladni, Giấy chỉ thị vạn năng pH 1–14, Ảnh hiển vi lục lạp *Elodea canadensis*, Mô hình DNA xoắn kép, Nhật thực toàn phần 2024, Nguyệt thực toàn phần NASA, Sao Thổ Hubble, Tinh vân Carina James Webb.
- **7 Video `.mp4` Ngoại Tuyến (H.264 `yuv420p`)** (`apps/web/public/media/videos/`): Xem ngay trên HTML5 `<video controls>` không cần internet và tải trực tiếp về máy.
- **8 Bộ Dữ Liệu Thực Nghiệm `.CSV` & `.JSON`** (`apps/web/public/datasets/`): Số liệu rơi tự do Apollo 15, thử nghiệm Định luật II Newton, chu kỳ con lắc đa hành tinh, bảng phổ pH 0–14, dữ liệu hành tinh Kepler NASA, bảng đo Định luật Ohm, góc ném xiên và lực đẩy Archimedes.

## 2. Giao Diện Mới & Tích Hợp Sâu Toàn Học Viện

- **Route mới `/media-hub`** (`apps/web/src/app/media-hub/page.tsx`): Rạp chiếu YouTube chia cột kèm danh sách phát & mốc thời gian nhảy giây, trình phát `.mp4` ngoại tuyến, triển lãm ảnh với Hộp phóng to Lightbox, và bảng xem trước + tải về `.csv`/`.json`.
- **`ContextMediaShowcase` (`apps/web/src/components/media/MultimediaStudio.tsx`)**: Tích hợp trực tiếp vào tất cả 135 mô phỏng (`UniversalSimulationWorkspace`), các bài học (`LessonDetailPage`), 5 trang môn học (`SubjectCatalogView`), 31 hồ sơ nhà khoa học (`ScientistDetailPage`), trang `/history`, `/laboratory`, `/library` và Trang chủ `/` kèm nút **"Tải số liệu vừa đo (.CSV)"** xuất trực tiếp kết quả mô phỏng của học sinh.

## Liên Kết Liên Quan
- [[Home]]
- [[Phase-19-Interactive-Explore-Modes-Visual-Upgrade]]

-- Aetheria Academy Development Seed Data

INSERT INTO public.roles (code, name_vi) VALUES
  ('student', 'Học sinh'),
  ('teacher', 'Giáo viên'),
  ('admin', 'Quản trị viên'),
  ('guest', 'Khách khám phá')
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.grades (grade_number, level_group, approach_vi) VALUES
  (6, 'THCS', 'Trực quan, khám phá, thao tác đơn giản'),
  (7, 'THCS', 'Quan sát, phân loại, dự đoán'),
  (8, 'THCS', 'Thí nghiệm, công thức cơ bản'),
  (9, 'THCS', 'Phân tích, tính toán, vận dụng'),
  (10, 'THPT', 'Mô hình toán học và thực nghiệm'),
  (11, 'THPT', 'Phân tích nhiều biến, đồ thị'),
  (12, 'THPT', 'Tổng hợp kiến thức, luyện thi')
ON CONFLICT (grade_number) DO NOTHING;

INSERT INTO public.subjects (slug, name_vi, theme_vi, accent_hex) VALUES
  ('physics', 'Vật lý', 'Đài thiên văn và xưởng cơ khí', '#A9D9EE'),
  ('chemistry', 'Hóa học', 'Phòng thí nghiệm cổ điển', '#F3B8B8'),
  ('mathematics', 'Toán học', 'Thư viện hình học', '#F6CD91'),
  ('biology', 'Sinh học', 'Nhà kính thực vật', '#B8D8B2'),
  ('astronomy', 'Thiên văn học', 'Tháp quan sát bầu trời', '#C9B6E4'),
  ('natural-science', 'Khoa học tự nhiên', 'Bảo tàng khám phá', '#F4E4C1')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.academy_levels (level, title_vi, min_xp) VALUES
  (1, 'Học viên tập sự', 0),
  (2, 'Người khám phá', 100),
  (3, 'Trợ lý nghiên cứu', 250),
  (4, 'Học giả trẻ', 450),
  (5, 'Nhà thực nghiệm', 700),
  (6, 'Nhà nghiên cứu', 1050),
  (7, 'Nhà phát minh', 1500),
  (8, 'Học giả ưu tú', 2100),
  (9, 'Giáo sư danh dự', 2900),
  (10, 'Đại học giả Aetheria', 4000)
ON CONFLICT (level) DO NOTHING;

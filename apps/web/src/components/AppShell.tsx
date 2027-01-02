"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Compass,
  FlaskConical,
  Menu,
  X,
  Sparkles,
  BookOpen,
  User,
  LogOut,
  GraduationCap,
  ChevronDown,
  Search,
} from "lucide-react";
import type { UserProfile } from "@aetheria/shared-types";
import { QuickSearchModal } from "./QuickSearchModal";

const PRIMARY_NAV = [
  { href: "/", label: "Trang chủ" },
  { href: "/subjects", label: "Môn học" },
  { href: "/laboratory", label: "Phòng thí nghiệm" },
  { href: "/formulas", label: "Công thức" },
  { href: "/academy", label: "Bản đồ học viện" },
];

const EXPLORE_LINKS = [
  { href: "/media-hub", label: "Rạp Video & Dữ liệu Thực tế", badge: "Mới" },
  { href: "/explore/stem-workshop", label: "Xưởng Thực hành STEM", badge: "Mới" },
  { href: "/explore/formula-to-world", label: "Biến công thức thành thế giới", badge: "Nổi bật" },
  { href: "/explore/what-if", label: "What If? — Điều gì xảy ra nếu..." },
  { href: "/explore/time-machine", label: "Cỗ máy thời gian Khoa học" },
  { href: "/explore/formula-battle", label: "Đấu trường Công thức" },
  { href: "/explore/science-detective", label: "Thám tử Khoa học" },
  { href: "/explore/reverse-simulation", label: "Thí nghiệm Ngược" },
  { href: "/periodic-table", label: "Bảng tuần hoàn 118 nguyên tố" },
  { href: "/molecules", label: "Xây dựng phân tử 3D" },
  { href: "/graphing", label: "Máy vẽ đồ thị trực tiếp" },
  { href: "/geometry", label: "Hình học không gian 3D" },
  { href: "/history", label: "Hành trình Lịch sử Khoa học" },
  { href: "/knowledge-map", label: "Bản đồ Kiến thức Liên môn" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (active && d?.user) setUser(d.user);
      })
      .catch(() => {});
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        const p = d?.user?.preferences;
        if (active && p) {
          if (p.fontScale) document.documentElement.style.fontSize = `${Math.round(16 * Number(p.fontScale))}px`;
          if (p.reducedMotion) document.documentElement.setAttribute("data-reduced-motion", "true");
          else document.documentElement.removeAttribute("data-reduced-motion");
          if (p.highContrast) document.documentElement.setAttribute("data-high-contrast", "true");
          else document.documentElement.removeAttribute("data-high-contrast");
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "Escape") {
        setExploreOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  };

  // Presentation mode uses minimal chrome
  if (pathname === "/presentation") {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-[#243447] focus:px-4 focus:py-2 focus:text-[#FFF8E7]"
      >
        Bỏ qua đến nội dung chính
      </a>

      <header className="sticky top-0 z-40 bg-[#243447]/95 backdrop-blur-md text-[#FFF8E7] border-b border-[#C99A43]/65 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-3 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <span className="w-10 h-10 rounded-xl bg-[#FFF8E7] text-[#243447] border-2 border-[#C99A43] flex items-center justify-center shadow-sm">
              <Compass className="w-6 h-6 text-[#8C3B47] group-hover:rotate-45 transition-transform duration-300" />
            </span>
            <div className="leading-tight">
              <span className="font-serif font-bold text-lg tracking-tight block text-[#FFF8E7]">
                Aetheria Academy
              </span>
              <span className="text-[11px] text-[#F4E4C1]/85 block">
                Học viện Khoa học Kỳ diệu
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Điều hướng chính" className="hidden xl:flex items-center gap-0.5">
            {PRIMARY_NAV.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap px-2.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#C99A43] text-[#243447] font-semibold"
                      : "text-[#FFF8E7]/90 hover:bg-[#FFF8E7]/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Khám phá Dropdown */}
            <div className="relative" onMouseLeave={() => setExploreOpen(false)}>
              <button
                type="button"
                aria-expanded={exploreOpen}
                onClick={() => setExploreOpen((v) => !v)}
                className="whitespace-nowrap inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-sm font-medium text-[#FFF8E7]/90 hover:bg-[#FFF8E7]/10 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#F6CD91]" />
                Khám phá
                <ChevronDown className={`w-4 h-4 transition-transform ${exploreOpen ? "rotate-180" : ""}`} />
              </button>
              {exploreOpen && (
                <div className="absolute right-0 pt-2 w-[560px] z-50">
                  <div className="rounded-3xl bg-gradient-to-b from-[#FFFDF7] to-[#F7EED8] text-[#243447] border-2 border-[#C99A43] shadow-2xl p-4 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <div className="px-2.5 pb-1 text-[11px] font-mono font-bold text-[#8C3B47] border-b border-[#C99A43]/35">
                          THỬ NGHIỆM &amp; RẠP VIDEO
                        </div>
                        {EXPLORE_LINKS.slice(0, 8).map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setExploreOpen(false)}
                            className="flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium hover:bg-[#F4E4C1]/85 transition-colors"
                          >
                            <span className="truncate">{link.label}</span>
                            {link.badge && (
                              <span className="shrink-0 ml-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#C99A43]/30 text-[#8C3B47]">
                                {link.badge}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                      <div className="space-y-1 border-l border-[#C99A43]/30 pl-3">
                        <div className="px-2.5 pb-1 text-[11px] font-mono font-bold text-[#426B57] border-b border-[#C99A43]/35">
                          CÔNG CỤ LAB &amp; TRI THỨC
                        </div>
                        {EXPLORE_LINKS.slice(8).map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setExploreOpen(false)}
                            className="flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium hover:bg-[#F4E4C1]/85 transition-colors"
                          >
                            <span className="truncate">{link.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="pt-2 border-t border-[#C99A43]/35 flex items-center justify-between text-xs px-2">
                      <span className="text-[#74513C] font-serif italic">Chạm vào kiến thức — Khám phá thế giới</span>
                      <Link
                        href="/laboratory"
                        onClick={() => setExploreOpen(false)}
                        className="font-semibold text-[#426B57] underline"
                      >
                        135 Phòng Thí nghiệm →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Actions */}
          <div className="hidden xl:flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Mở hộp tra cứu nhanh (Ctrl+K)"
              title="Tra cứu nhanh (Ctrl+K)"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-sm font-medium bg-[#FFF8E7]/10 text-[#F4E4C1] border border-[#C99A43]/45 hover:bg-[#FFF8E7]/20 cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#F6CD91]" />
              <span className="hidden 2xl:inline font-mono text-xs opacity-85">Ctrl+K</span>
            </button>
            <Link
              href="/tutor"
              className="whitespace-nowrap px-2.5 py-2 rounded-xl text-sm font-medium bg-[#C9B6E4]/20 text-[#F4E4C1] border border-[#C9B6E4]/45 hover:bg-[#C9B6E4]/30"
            >
              Lumi AI
            </Link>
            {user && user.role !== "guest" ? (
              <div className="flex items-center gap-1.5">
                <Link
                  href={user.role === "teacher" ? "/teacher" : user.role === "admin" ? "/admin" : "/dashboard"}
                  className="whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#426B57] hover:bg-[#355847] text-sm font-semibold text-[#FFF8E7]"
                >
                  <User className="w-4 h-4" />
                  {user.displayName} · Cấp {user.level}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Đăng xuất"
                  className="p-2 rounded-xl bg-[#FFF8E7]/10 hover:bg-[#FFF8E7]/20 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="whitespace-nowrap px-3 py-2 rounded-xl text-sm font-medium text-[#FFF8E7] hover:bg-[#FFF8E7]/10"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/dashboard"
                  className="whitespace-nowrap px-3.5 py-2 rounded-xl bg-[#426B57] hover:bg-[#355847] border border-[#C99A43]/60 text-sm font-semibold text-[#FFF8E7]"
                >
                  Bắt đầu học
                </Link>
              </>
            )}
          </div>

          {/* Mobile Quick Search & Hamburger */}
          <div className="xl:hidden flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Tra cứu nhanh"
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-xl bg-[#FFF8E7]/10 hover:bg-[#FFF8E7]/20 text-[#F6CD91] cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
              onClick={() => setMobileOpen((v) => !v)}
              className="p-2.5 rounded-xl bg-[#FFF8E7]/10 hover:bg-[#FFF8E7]/20 text-[#FFF8E7] cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <QuickSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[#C99A43]/40 bg-[#1D2B3B] px-4 py-4 space-y-3 max-h-[82vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              {PRIMARY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFF8E7]/10 text-sm font-semibold text-[#FFF8E7]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-[#426B57] text-sm font-semibold text-[#FFF8E7]"
              >
                Trang học sinh
              </Link>
              <Link
                href="/tutor"
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-[#C9B6E4]/25 text-sm font-semibold text-[#FFF8E7]"
              >
                Trợ lý Lumi AI
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-[#C99A43] text-[#243447] text-sm font-bold"
              >
                Đăng nhập / Đăng ký
              </Link>
            </div>
            <div className="pt-2 border-t border-[#C99A43]/30">
              <p className="text-xs font-semibold text-[#F4E4C1]/80 mb-2">Chế độ Khám phá & Công cụ</p>
              <div className="grid grid-cols-1 gap-1">
                {EXPLORE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm text-[#FFF8E7]/90 hover:bg-[#FFF8E7]/10"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="mt-16 bg-[#243447] text-[#F4E4C1] border-t-2 border-[#C99A43]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Compass className="w-6 h-6 text-[#C99A43]" />
              <span className="font-serif text-lg font-bold text-[#FFF8E7]">Aetheria Academy</span>
            </div>
            <p className="text-sm text-[#F4E4C1]/85 leading-relaxed">
              Học viện Khoa học Kỳ diệu — Chạm vào kiến thức, khám phá thế giới. Nền tảng học khoa học tương tác Lớp 6–12.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-bold text-[#FFF8E7] mb-3 flex items-center gap-1.5">
              <FlaskConical className="w-4 h-4 text-[#C99A43]" /> Phòng Thí nghiệm
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li><Link href="/physics" className="hover:text-[#FFF8E7]">Vật lý (45 mô phỏng)</Link></li>
              <li><Link href="/chemistry" className="hover:text-[#FFF8E7]">Hóa học & 118 Nguyên tố</Link></li>
              <li><Link href="/mathematics" className="hover:text-[#FFF8E7]">Toán học, Đồ thị & 3D</Link></li>
              <li><Link href="/biology" className="hover:text-[#FFF8E7]">Sinh học trực quan</Link></li>
              <li><Link href="/astronomy" className="hover:text-[#FFF8E7]">Đài Thiên văn</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-[#FFF8E7] mb-3 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#C99A43]" /> Học tập & Khám phá
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li><Link href="/explore/formula-to-world" className="hover:text-[#FFF8E7]">Biến công thức thành thế giới</Link></li>
              <li><Link href="/media-hub" className="hover:text-[#FFF8E7]">Rạp Video &amp; Dữ liệu Thực tế</Link></li>
              <li><Link href="/library" className="hover:text-[#FFF8E7]">Thư viện bài học</Link></li>
              <li><Link href="/practice" className="hover:text-[#FFF8E7]">Bài tập & Luyện thi</Link></li>
              <li><Link href="/notebook" className="hover:text-[#FFF8E7]">Sổ tay & Thí nghiệm đã lưu</Link></li>
              <li><Link href="/achievements" className="hover:text-[#FFF8E7]">Thành tích & Phòng học cá nhân</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-[#FFF8E7] mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#C99A43]" /> Giáo viên & Quản trị
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li><Link href="/classrooms" className="hover:text-[#FFF8E7]">Lớp học tương tác</Link></li>
              <li><Link href="/teacher" className="hover:text-[#FFF8E7]">Bảng điều khiển Giáo viên</Link></li>
              <li><Link href="/presentation" className="hover:text-[#FFF8E7]">Chế độ Trình chiếu Lớp học</Link></li>
              <li><Link href="/admin" className="hover:text-[#FFF8E7]">Quản trị Nội dung & Mô phỏng</Link></li>
              <li><Link href="/settings" className="hover:text-[#FFF8E7]">Cài đặt & Trợ năng</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#C99A43]/30 py-4 text-center text-xs text-[#F4E4C1]/70">
          © 2026 Aetheria Academy – Học viện Khoa học Kỳ diệu · Xây dựng với chuẩn khoa học SI và tôn trọng quyền riêng tư học sinh.
        </div>
      </footer>
    </div>
  );
}

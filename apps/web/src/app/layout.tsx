import type { Metadata } from "next";
import { Noto_Serif, Be_Vietnam_Pro, IBM_Plex_Mono, Patrick_Hand } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

const notoSerif = Noto_Serif({
  subsets: ["vietnamese", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

const patrickHand = Patrick_Hand({
  subsets: ["vietnamese", "latin"],
  weight: ["400"],
  variable: "--font-patrick-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aetheria Academy – Học viện Khoa học Kỳ diệu",
  description:
    "Chạm vào kiến thức – Khám phá thế giới. Nền tảng học tập khoa học tương tác, phòng thí nghiệm ảo và công thức sống động dành cho học sinh THCS & THPT (Lớp 6–12).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${notoSerif.variable} ${beVietnam.variable} ${ibmMono.variable} ${patrickHand.variable}`}
    >
      <body className="antialiased selection:bg-[#F6CD91] selection:text-[#243447]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

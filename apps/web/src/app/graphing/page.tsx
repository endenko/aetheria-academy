import React from "react";
import { QuadraticGraphSim } from "@/components/simulations/MathBioAstroSimulations";
import { CharacterDialogue } from "@aetheria/ui";
import { ContextMediaShowcase } from "@/components/media/MultimediaStudio";

export default function GraphingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#243447]">Máy Vẽ Đồ Thị Tương Tác Trực Tiếp</h1>
        <p className="text-[#5A4636] mt-1">Khảo sát Parabol y = ax² + bx + c (kể cả trường hợp suy biến a = 0) hoặc nhập biểu thức toán học tự do với đạo hàm và tích phân.</p>
      </div>
      <CharacterDialogue character="fibonaccius" state="Pointing" message="Thay đổi từng hệ số a, b, c để thấy trục đối xứng, đỉnh và nghiệm thực chuyển động sống động ngay trước mắt em!" />
      <QuadraticGraphSim />
      <ContextMediaShowcase simSlug="pythagorean-theorem" subject="mathematics" />
    </div>
  );
}

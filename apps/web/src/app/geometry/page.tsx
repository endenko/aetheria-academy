import React from "react";
import { Geometry3DSim } from "@/components/simulations/MathBioAstroSimulations";
import { CharacterDialogue } from "@aetheria/ui";

export default function GeometryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#243447]">Phòng Hình Học Không Gian 3D</h1>
        <p className="text-[#5A4636] mt-1">Xoay, ẩn/hiện nét khuất, cắt bằng mặt phẳng ảo, trải lưới phẳng và tính thể tích – diện tích toàn phần cho 8 khối cơ bản.</p>
      </div>
      <CharacterDialogue character="fibonaccius" state="Discovering" message="Hãy thử bấm Trải hình phẳng hoặc kéo mặt phẳng cắt qua Hình chóp và Hình cầu để thấy thiết diện biến đổi ra sao!" />
      <Geometry3DSim />
    </div>
  );
}

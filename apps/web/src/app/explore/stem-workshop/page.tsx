import React from "react";
import { StemWorkshopStudio } from "@/components/StemWorkshopStudio";

export default function StemWorkshopPage() {
  return (
    <div className="space-y-6 pb-12">
      <div className="observatory-night border-b border-[#C99A43]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="text-xs font-mono text-[#F6CD91]">XƯỞNG KỸ THUẬT THỰC HÀNH STEM · CHẾ TẠO &amp; KIỂM THỬ</div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#FFF8E7] mt-1">
            Xưởng Thực hành STEM — 8 Bộ Kit Chế Tạo &amp; Kiểm Thử
          </h1>
          <p className="text-[#F4E4C1]/90 mt-2 max-w-3xl text-sm sm:text-base">
            Chế tạo cầu giàn chịu lực, tên lửa nước khí động, cột lọc nước 5 tầng pH, tuabin gió, xe dây cót, nhà kính quang hợp, kính tiềm vọng và mạch báo cháy NTC — khám phá nguyên lý kỹ thuật chuẩn xác qua thao tác trực tiếp.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <StemWorkshopStudio />
      </div>
    </div>
  );
}

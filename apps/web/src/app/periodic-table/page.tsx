import React from "react";
import { PeriodicTableSim } from "@/components/simulations/ChemistrySimulations";
import { CharacterDialogue } from "@aetheria/ui";
import { ContextMediaShowcase } from "@/components/media/MultimediaStudio";

export default function PeriodicTablePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#243447]">Bảng Tuần Hoàn 118 Nguyên Tố Hóa Học</h1>
        <p className="text-[#5A4636] mt-1">Tra cứu đủ 118 nguyên tố chuẩn IUPAC với 7 chế độ trực quan, cấu hình electron và mô hình nguyên tử.</p>
      </div>
      <CharacterDialogue character="rosalie" state="Discovering" message="Di chuột qua bất kỳ ô nguyên tố nào để làm nổi bật nhóm và chu kỳ; nhấp vào ô để khám phá lớp vỏ electron và lịch sử phát hiện!" />
      <PeriodicTableSim />
      <ContextMediaShowcase simSlug="periodic-table" subject="chemistry" />
    </div>
  );
}

import React from "react";
import { MolecularBuilderSim } from "@/components/simulations/ChemistrySimulations";
import { CharacterDialogue } from "@aetheria/ui";
import { ContextMediaShowcase } from "@/components/media/MultimediaStudio";

export default function MoleculesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#243447]">Xưởng Xây dựng Mô hình Phân tử 3D</h1>
        <p className="text-[#5A4636] mt-1">Xoay phân tử 3D (H₂, O₂, H₂O, CO₂, N₂, CH₄, NH₃), kiểm tra liên kết cộng hóa trị và tính khối lượng mol tức thì.</p>
      </div>
      <CharacterDialogue character="rosalie" state="Explaining" message="Hãy so sánh góc liên kết 180° thẳng hàng của CO₂ với góc 104.5° hình chữ V của phân tử nước H₂O nhé!" />
      <MolecularBuilderSim />
      <ContextMediaShowcase simSlug="molecular-builder-3d" subject="chemistry" />
    </div>
  );
}

"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getSimulationBySlug } from "@aetheria/simulation-core";
import { AcademyButton, AcademyCard } from "@aetheria/ui";
import { Download, Trash2 } from "lucide-react";

interface SavedExp {
  id: string;
  name: string;
  simulationId: string;
  subject: string;
  hypothesis: string;
  studentExplanation: string;
  conclusion: string;
  finalParameters: Record<string, number | string | boolean>;
  results: Record<string, number | string | boolean>;
  createdAt: string;
}

export default function ExperimentsPage() {
  const [list, setList] = useState<SavedExp[]>([]);

  const load = () => {
    fetch("/api/experiments")
      .then((r) => r.json())
      .then((d) => setList(d.experiments ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id: string) => {
    await fetch(`/api/experiments?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    load();
  };

  const exportCsv = () => {
    const rows = [
      ["TenThiNghiem", "MoPhong", "ThongSo", "KetQua", "Ngay"].join(","),
      ...list.map((e) =>
        [e.name, e.simulationId, JSON.stringify(e.finalParameters), JSON.stringify(e.results), e.createdAt].map((x) => `"${x.replace(/"/g, "'")}"`).join(",")
      ),
    ].join("\n");
    const blob = new Blob([rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aetheria-experiments.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Kho Thí Nghiệm Đã Lưu</h1>
          <p className="text-[#5A4636] mt-1">Lưu lại thông số, kết quả đo và so sánh các phiên thực nghiệm của em.</p>
        </div>
        <div className="flex gap-2">
          <AcademyButton variant="secondary" onClick={exportCsv}><Download className="w-4 h-4" /> Xuất báo cáo CSV</AcademyButton>
          <Link href="/laboratory"><AcademyButton variant="primary">+ Làm thí nghiệm mới</AcademyButton></Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.map((exp) => (
          <AcademyCard key={exp.id} className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#243447] text-[#FFF8E7]">{exp.simulationId}</span>
                <h2 className="font-serif text-lg font-bold text-[#243447] mt-1">{exp.name}</h2>
              </div>
              <button type="button" onClick={() => remove(exp.id)} aria-label="Xóa thí nghiệm" className="p-2 text-[#8C3B47] cursor-pointer">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            {exp.hypothesis && <p className="text-xs text-[#5A4636]"><strong>Giả thuyết:</strong> {exp.hypothesis}</p>}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="rounded-xl bg-[#FFF8E7] p-2.5 border border-[#C99A43]/35">
                <div className="font-bold text-[#74513C] mb-1">Thông số</div>
                {Object.entries(exp.finalParameters).slice(0, 4).map(([k, v]) => (
                  <div key={k}>{k}: <strong>{String(v)}</strong></div>
                ))}
              </div>
              <div className="rounded-xl bg-[#426B57]/10 p-2.5 border border-[#426B57]/35">
                <div className="font-bold text-[#2E5240] mb-1">Kết quả đo</div>
                {Object.entries(exp.results).slice(0, 4).map(([k, v]) => (
                  <div key={k}>{k}: <strong>{String(v)}</strong></div>
                ))}
              </div>
            </div>
            <Link
              href={
                getSimulationBySlug(exp.simulationId)
                  ? `/simulations/${exp.simulationId}`
                  : `/formulas/${exp.simulationId}`
              }
              className="block"
            >
              <AcademyButton variant="secondary" className="w-full">
                {getSimulationBySlug(exp.simulationId) ? "Mở lại trong Phòng thí nghiệm" : "Mở lại trong Sân chơi Công thức"}
              </AcademyButton>
            </Link>
          </AcademyCard>
        ))}
      </div>
    </div>
  );
}

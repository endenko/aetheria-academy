import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSimulationBySlug, SIMULATION_CATALOG } from "@aetheria/simulation-core";
import { UniversalSimulationWorkspace } from "@/components/simulations/UniversalSimulationWorkspace";

export function generateStaticParams() {
  return SIMULATION_CATALOG.map((s) => ({ slug: s.slug }));
}

export default async function SimulationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getSimulationBySlug(slug);
  if (!entry) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-4">
      <Link href="/laboratory" className="text-sm font-semibold text-[#426B57] underline">
        ← Quay lại Phòng Thí nghiệm ({SIMULATION_CATALOG.length} mô phỏng)
      </Link>
      <UniversalSimulationWorkspace entry={entry} />
    </div>
  );
}

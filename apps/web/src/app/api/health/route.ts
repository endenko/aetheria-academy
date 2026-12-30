import { NextResponse } from "next/server";
import { isSupabaseConfigured, readDb } from "@/lib/db";
import { getCatalogStats } from "@aetheria/simulation-core";
import { FORMULA_LIBRARY } from "@aetheria/formula-engine";

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    status: "ok",
    service: "aetheria-academy-web",
    persistenceMode: isSupabaseConfigured() ? "supabase" : "local-persistent-store",
    counts: {
      simulations: getCatalogStats().total,
      formulas: FORMULA_LIBRARY.length,
      users: db.users.length,
      experiments: db.experiments.length,
      classrooms: db.classrooms.length,
    },
    timestamp: new Date().toISOString(),
  });
}

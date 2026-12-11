import { NextResponse } from "next/server";
import { createPublicClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await createPublicClient().from("site_settings").select("id", { head: true, count: "exact" });
  return NextResponse.json({ ok: !error }, { status: error ? 503 : 200 });
}

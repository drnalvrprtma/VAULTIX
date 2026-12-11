import type { SupabaseClient } from "@supabase/supabase-js";
import type { Download } from "@/types/downloads";

export async function getDownload(db: SupabaseClient): Promise<Download | null> {
  const { data } = await db
    .from("downloads")
    .select("*")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return (data as Download | null) ?? null;
}

export type DownloadInput = Pick<Download, "version" | "download_url" | "platform" | "file_size" | "status">;

export async function saveDownload(db: SupabaseClient, id: string | null, input: DownloadInput) {
  const { error } = id
    ? await db.from("downloads").update(input).eq("id", id)
    : await db.from("downloads").insert(input);
  return error?.message ?? null;
}

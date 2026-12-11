import type { SupabaseClient } from "@supabase/supabase-js";
import type { SiteSettings } from "@/types/settings";

export async function getSettings(db: SupabaseClient): Promise<SiteSettings | null> {
  const { data } = await db.from("site_settings").select("*").limit(1).maybeSingle();
  return (data as SiteSettings | null) ?? null;
}

export type SettingsInput = Pick<
  SiteSettings,
  "app_name" | "tagline" | "description" | "version" | "release_date" | "hero_image_url" | "developer_name" | "developer_url"
>;

export async function updateSettings(db: SupabaseClient, id: string, input: Partial<SettingsInput>) {
  const { error } = await db.from("site_settings").update(input).eq("id", id);
  return error?.message ?? null;
}

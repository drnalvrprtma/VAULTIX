import type { SupabaseClient } from "@supabase/supabase-js";
import type { Feature } from "@/types/database.types";

/** Public pages see only active features (enforced by RLS); admins see all. */
export async function getFeatures(db: SupabaseClient): Promise<Feature[]> {
  const { data } = await db.from("features").select("*").order("display_order", { ascending: true });
  return (data as Feature[] | null) ?? [];
}

export type FeatureInput = Pick<Feature, "title" | "description" | "icon" | "display_order" | "is_active">;

export async function createFeature(db: SupabaseClient, input: FeatureInput) {
  const { error } = await db.from("features").insert(input);
  return error?.message ?? null;
}
export async function updateFeature(db: SupabaseClient, id: string, input: FeatureInput) {
  const { error } = await db.from("features").update(input).eq("id", id);
  return error?.message ?? null;
}
export async function deleteFeature(db: SupabaseClient, id: string) {
  const { error } = await db.from("features").delete().eq("id", id);
  return error?.message ?? null;
}

import type { SupabaseClient } from "@supabase/supabase-js";
import type { Changelog } from "@/types/changelogs";

export async function getChangelogs(db: SupabaseClient): Promise<Changelog[]> {
  const { data } = await db
    .from("changelogs")
    .select("*")
    .order("release_date", { ascending: false })
    .order("created_at", { ascending: false });
  return (data as Changelog[] | null) ?? [];
}

export type ChangelogInput = Pick<Changelog, "version" | "title" | "category" | "description" | "release_date">;

export async function createChangelog(db: SupabaseClient, input: ChangelogInput) {
  const { error } = await db.from("changelogs").insert(input);
  return error?.message ?? null;
}
export async function updateChangelog(db: SupabaseClient, id: string, input: ChangelogInput) {
  const { error } = await db.from("changelogs").update(input).eq("id", id);
  return error?.message ?? null;
}
export async function deleteChangelog(db: SupabaseClient, id: string) {
  const { error } = await db.from("changelogs").delete().eq("id", id);
  return error?.message ?? null;
}

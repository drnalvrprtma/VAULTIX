"use server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import { isHttpUrl } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { updateSettings } from "@/services/settings.service";
import { saveDownload } from "@/services/downloads.service";
import { createChangelog, updateChangelog, deleteChangelog } from "@/services/changelogs.service";
import { createFeature, updateFeature, deleteFeature } from "@/services/features.service";
import { iconNames } from "@/components/ui/icons";
import type { ChangelogCategory, DownloadStatus } from "@/types/database.types";

export type ActionResult = { ok: boolean; error?: string };

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const fail = (error: string): ActionResult => ({ ok: false, error });

function done(error: string | null): ActionResult {
  if (error) return fail(error);
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function saveSettingsAction(formData: FormData): Promise<ActionResult> {
  await requireAdmin();
  const id = str(formData, "id");
  const hero = str(formData, "hero_image_url");
  const dev = str(formData, "developer_url");
  if (!str(formData, "app_name") || !str(formData, "tagline") || !str(formData, "version")) return fail("Nama, tagline, dan versi wajib diisi.");
  if (!isHttpUrl(hero)) return fail("Hero image URL harus diawali http:// atau https://");
  if (!isHttpUrl(dev)) return fail("Developer URL harus diawali http:// atau https://");
  const db = await createClient();
  return done(
    await updateSettings(db, id, {
      app_name: str(formData, "app_name"),
      tagline: str(formData, "tagline"),
      description: str(formData, "description"),
      version: str(formData, "version"),
      release_date: str(formData, "release_date") || null,
      hero_image_url: hero,
      developer_name: str(formData, "developer_name"),
      developer_url: dev,
    }),
  );
}

export async function saveDownloadAction(formData: FormData): Promise<ActionResult> {
  await requireAdmin();
  const status = str(formData, "status") as DownloadStatus;
  const url = str(formData, "download_url");
  if (!siteConfig.downloadStatuses.some((s) => s.value === status)) return fail("Status tidak valid.");
  if (url && !isHttpUrl(url)) return fail("Download URL harus diawali http:// atau https://");
  if (status === "available" && !url) return fail("Status Available membutuhkan download URL.");
  const db = await createClient();
  return done(
    await saveDownload(db, str(formData, "id") || null, {
      version: str(formData, "version"),
      download_url: url || null,
      platform: str(formData, "platform") || "To be announced",
      file_size: str(formData, "file_size") || null,
      status,
    }),
  );
}

function parseChangelog(f: FormData) {
  const category = str(f, "category") as ChangelogCategory;
  if (!siteConfig.changelogCategories.includes(category)) return { ok: false, error: "Kategori tidak valid." } as const;
  if (!str(f, "version") || !str(f, "title")) return { ok: false, error: "Versi dan judul wajib diisi." } as const;
  return {
    ok: true,
    value: {
      version: str(f, "version"),
      title: str(f, "title"),
      category,
      description: str(f, "description"),
      release_date: str(f, "release_date") || new Date().toISOString().slice(0, 10),
    },
  } as const;
}

export async function saveChangelogAction(formData: FormData): Promise<ActionResult> {
  await requireAdmin();
  const parsed = parseChangelog(formData);
  if (!parsed.ok) return fail(parsed.error);
  const db = await createClient();
  const id = str(formData, "id");
  return done(id ? await updateChangelog(db, id, parsed.value) : await createChangelog(db, parsed.value));
}

export async function deleteChangelogAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  return done(await deleteChangelog(await createClient(), id));
}

function parseFeature(f: FormData) {
  const icon = str(f, "icon");
  const order = Number(str(f, "display_order") || 0);
  if (!str(f, "title")) return { ok: false, error: "Judul fitur wajib diisi." } as const;
  if (!iconNames.includes(icon)) return { ok: false, error: "Icon tidak valid." } as const;
  if (!Number.isInteger(order)) return { ok: false, error: "Urutan harus berupa bilangan bulat." } as const;
  return {
    ok: true,
    value: { title: str(f, "title"), description: str(f, "description"), icon, display_order: order, is_active: f.get("is_active") === "on" },
  } as const;
}

export async function saveFeatureAction(formData: FormData): Promise<ActionResult> {
  await requireAdmin();
  const parsed = parseFeature(formData);
  if (!parsed.ok) return fail(parsed.error);
  const db = await createClient();
  const id = str(formData, "id");
  return done(id ? await updateFeature(db, id, parsed.value) : await createFeature(db, parsed.value));
}

export async function deleteFeatureAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  return done(await deleteFeature(await createClient(), id));
}

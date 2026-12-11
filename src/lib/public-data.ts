import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/server";
import { getSettings } from "@/services/settings.service";
import { getDownload } from "@/services/downloads.service";
import { getChangelogs } from "@/services/changelogs.service";
import { getFeatures } from "@/services/features.service";
import { siteConfig } from "@/config/site";
import type { SiteSettings } from "@/types/settings";

export const fallbackSettings: SiteSettings = {
  id: "fallback",
  app_name: siteConfig.fallbackName,
  tagline: siteConfig.fallbackTagline,
  description: "Secure your digital world. Simpan informasi penting dalam satu tempat yang aman, privat, dan tetap berada dalam kendali kamu.",
  version: "-",
  release_date: null,
  hero_image_url: "https://files.catbox.moe/56fjg1.png",
  developer_name: "Fitrah Akbar Maulana",
  developer_url: "https://arvo.web.id",
  updated_at: new Date(0).toISOString(),
};

export const getPublicData = cache(async () => {
  const db = createPublicClient();
  const [settings, download, changelogs, features] = await Promise.all([
    getSettings(db), getDownload(db), getChangelogs(db), getFeatures(db),
  ]);
  return { settings: settings ?? fallbackSettings, download, changelogs, features };
});

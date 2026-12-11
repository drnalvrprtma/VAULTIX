export type DownloadStatus = "coming_soon" | "available" | "maintenance";
export type ChangelogCategory = "NEW FEATURE" | "IMPROVEMENT" | "BUG FIX" | "SECURITY";

export interface SiteSettings {
  id: string;
  app_name: string;
  tagline: string;
  description: string;
  version: string;
  release_date: string | null;
  hero_image_url: string;
  developer_name: string;
  developer_url: string;
  updated_at: string;
}

export interface Download {
  id: string;
  version: string;
  download_url: string | null;
  platform: string;
  file_size: string | null;
  status: DownloadStatus;
  updated_at: string;
}

export interface Changelog {
  id: string;
  version: string;
  title: string;
  category: ChangelogCategory;
  description: string;
  release_date: string;
  created_at: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

import { CircleCheck, Download, History, Sparkles, Tag } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import StatsCard from "@/components/admin/StatsCard";
import Card from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";
import { getSettings } from "@/services/settings.service";
import { getDownload } from "@/services/downloads.service";
import { getChangelogs } from "@/services/changelogs.service";
import { getFeatures } from "@/services/features.service";
import { formatDate } from "@/lib/utils";

const statusLabel = { available: "Available", coming_soon: "Coming Soon", maintenance: "Maintenance" } as const;

export default async function DashboardPage() {
  const db = await createClient();
  const [settings, download, changelogs, features] = await Promise.all([getSettings(db), getDownload(db), getChangelogs(db), getFeatures(db)]);
  const lastUpdated = [settings?.updated_at, download?.updated_at].filter(Boolean).sort().at(-1);

  return (
    <AdminShell title="Overview">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard label="Current version" value={settings?.version ?? "-"} icon={Tag} />
        <StatsCard label="Download status" value={download ? statusLabel[download.status] : "Not set"} icon={Download} />
        <StatsCard label="Total features" value={features.length} icon={Sparkles} />
        <StatsCard label="Changelog entries" value={changelogs.length} icon={History} />
        <StatsCard label="Last updated" value={lastUpdated ? formatDate(lastUpdated) : "-"} icon={CircleCheck} />
      </div>
      <Card className="p-6 text-sm leading-relaxed text-white">
        Semua perubahan yang disimpan di dashboard langsung tampil di website publik.
      </Card>
    </AdminShell>
  );
}

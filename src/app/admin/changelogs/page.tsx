import AdminShell from "@/components/admin/AdminShell";
import ChangelogManager from "@/components/admin/ChangelogManager";
import { createClient } from "@/lib/supabase/server";
import { getChangelogs } from "@/services/changelogs.service";
import { getSettings } from "@/services/settings.service";

export default async function ChangelogsPage() {
  const db = await createClient();
  const [items, settings] = await Promise.all([getChangelogs(db), getSettings(db)]);
  return (
    <AdminShell title="Changelog management">
      <ChangelogManager items={items} currentVersion={settings?.version ?? ""} />
    </AdminShell>
  );
}

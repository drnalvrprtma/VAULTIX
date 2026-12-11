import AdminShell from "@/components/admin/AdminShell";
import SettingsForm from "@/components/admin/SettingsForm";
import Card from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";
import { getSettings } from "@/services/settings.service";

export default async function SettingsPage() {
  const settings = await getSettings(await createClient());
  return (
    <AdminShell title="General settings & image">
      {settings ? <SettingsForm settings={settings} /> : <Card className="p-8 text-sm text-white">Data pengaturan belum tersedia. Jalankan seed database.</Card>}
    </AdminShell>
  );
}

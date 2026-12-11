import AdminShell from "@/components/admin/AdminShell";
import DownloadForm from "@/components/admin/DownloadForm";
import { createClient } from "@/lib/supabase/server";
import { getDownload } from "@/services/downloads.service";

export default async function DownloadsPage() {
  const download = await getDownload(await createClient());
  return (
    <AdminShell title="Download management">
      <DownloadForm download={download} />
    </AdminShell>
  );
}

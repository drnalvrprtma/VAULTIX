"use client";
import ActionForm from "./ActionForm";
import Card from "@/components/ui/Card";
import { Input, Select } from "@/components/ui/Input";
import { saveDownloadAction } from "@/app/admin/_actions/content";
import { siteConfig } from "@/config/site";
import type { Download } from "@/types/downloads";

export default function DownloadForm({ download }: { download: Download | null }) {
  return (
    <ActionForm action={saveDownloadAction}>
      <input type="hidden" name="id" value={download?.id ?? ""} />
      <Card className="space-y-4 p-6">
        <Input label="Download URL" name="download_url" type="url" defaultValue={download?.download_url ?? ""} placeholder="https://" hint="Kosongkan jika belum tersedia. Website akan menampilkan Coming Soon." />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Version" name="version" defaultValue={download?.version ?? ""} required />
          <Input label="Platform" name="platform" defaultValue={download?.platform ?? ""} />
          <Input label="File size" name="file_size" defaultValue={download?.file_size ?? ""} placeholder="contoh: 24 MB" />
          <Select label="Status" name="status" defaultValue={download?.status ?? "coming_soon"}>
            {siteConfig.downloadStatuses.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </Select>
        </div>
      </Card>
    </ActionForm>
  );
}

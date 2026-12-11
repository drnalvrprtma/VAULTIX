import { Download as DownloadIcon, Clock, Wrench } from "lucide-react";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import type { Download } from "@/types/downloads";
import type { SiteSettings } from "@/types/settings";

const statusLabel = { available: "Available", coming_soon: "Coming Soon", maintenance: "Maintenance" } as const;

export default function DownloadSection({ settings, download }: { settings: SiteSettings; download: Download | null }) {
  const ready = download?.status === "available" && Boolean(download.download_url);
  const status = download ? statusLabel[download.status] : "Coming Soon";
  const rows = [
    { label: "Application", value: settings.app_name },
    { label: "Version", value: download?.version ?? settings.version },
    { label: "Platform", value: download?.platform ?? "TBA" },
    { label: "File Size", value: download?.file_size || "TBA" },
    { label: "Release Date", value: formatDate(settings.release_date) },
    { label: "Status", value: status },
  ];

  return (
    <section id="download" className="py-24">
      <Container>
        <Reveal>
          <Card className="relative overflow-hidden p-8 sm:p-12">
            <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-3/4 -translate-x-1/2 rounded-full bg-primary/25 blur-[80px]" aria-hidden="true" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div className="space-y-5">
                <p className="font-tech text-[10px] uppercase text-white">Download</p>
                <h2 className="text-3xl font-semibold sm:text-4xl">Get {settings.app_name}.</h2>
                <p className="max-w-md text-sm leading-relaxed text-white">
                  {ready ? "Unduh versi terbaru dan simpan informasi pentingmu dengan aman." : "Unduhan belum tersedia. Pantau halaman ini untuk pembaruan berikutnya."}
                </p>
                {ready ? (
                  <ButtonLink href={download!.download_url!} external variant="light"><DownloadIcon className="size-4" aria-hidden="true" />Download Now</ButtonLink>
                ) : (
                  <span className="font-tech inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-6 py-3 text-xs uppercase text-white" role="status">
                    {download?.status === "maintenance" ? <Wrench className="size-4 text-white" aria-hidden="true" /> : <Clock className="size-4 text-white" aria-hidden="true" />}
                    {status}
                  </span>
                )}
              </div>
              <dl className="divide-y divide-line rounded-2xl border border-line bg-black/20">
                {rows.map((r) => (
                  <div key={r.label} className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <dt className="font-tech text-[10px] uppercase text-white">{r.label}</dt>
                    <dd className="text-right text-sm">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}

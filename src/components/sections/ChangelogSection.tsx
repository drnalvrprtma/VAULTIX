import { Bug, ShieldCheck, Sparkles, TrendingUp, type LucideIcon } from "lucide-react";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import { cn, formatDate } from "@/lib/utils";
import type { Changelog, ChangelogCategory } from "@/types/changelogs";

export const categoryStyle: Record<ChangelogCategory, { icon: LucideIcon; cls: string }> = {
  "NEW FEATURE": { icon: Sparkles, cls: "border-primary/50 text-white" },
  IMPROVEMENT: { icon: TrendingUp, cls: "border-white/25 text-white" },
  "BUG FIX": { icon: Bug, cls: "border-accent/50 text-white" },
  SECURITY: { icon: ShieldCheck, cls: "border-primary bg-primary/15 text-white" },
};

export default function ChangelogSection({ changelogs }: { changelogs: Changelog[] }) {
  return (
    <section id="whats-new" className="py-24">
      <Container>
        <Reveal className="mb-12 max-w-2xl space-y-3">
          <p className="font-tech text-[10px] uppercase text-white">What&apos;s New</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Riwayat pembaruan.</h2>
        </Reveal>

        {changelogs.length === 0 ? (
          <Card className="p-10 text-center text-sm text-white">Belum ada riwayat pembaruan.</Card>
        ) : (
          <ol className="relative space-y-4 border-l border-line pl-6 sm:pl-8">
            {changelogs.map((c) => {
              const { icon: Ico, cls } = categoryStyle[c.category];
              return (
                <li key={c.id} className="relative">
                  <span className="absolute -left-[1.85rem] top-6 size-2.5 rounded-full bg-accent ring-4 ring-bg sm:-left-[2.35rem]" aria-hidden="true" />
                  <Reveal>
                    <Card className="p-6 transition-colors hover:border-white">
                      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="font-tech text-xs text-white">v{c.version}</span>
                        <span className="text-xs text-white">{formatDate(c.release_date)}</span>
                        <span className={cn("font-tech inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] uppercase", cls)}>
                          <Ico className="size-3" aria-hidden="true" />
                          {c.category}
                        </span>
                      </div>
                      <h3 className="mb-1.5 text-lg font-semibold">{c.title}</h3>
                      {c.description && <p className="whitespace-pre-line text-sm leading-relaxed text-white">{c.description}</p>}
                    </Card>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        )}
      </Container>
    </section>
  );
}

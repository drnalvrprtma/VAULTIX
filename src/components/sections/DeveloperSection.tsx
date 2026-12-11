import { ArrowUpRight, Code } from "lucide-react";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import type { SiteSettings } from "@/types/settings";

export default function DeveloperSection({ settings }: { settings: SiteSettings }) {
  const host = settings.developer_url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <section id="developer" className="py-24">
      <Container>
        <Reveal className="mx-auto flex max-w-xl flex-col items-center space-y-5 text-center">
          <span className="grid size-12 place-items-center rounded-full border border-line text-white"><Code className="size-5" aria-hidden="true" /></span>
          <p className="font-tech text-[10px] uppercase text-white">About Developer</p>
          <h2 className="text-2xl font-semibold sm:text-3xl">{settings.developer_name}</h2>
          <p className="text-sm leading-relaxed text-white">
            Designed and developed with a focus on privacy, simplicity, and a better digital experience.
          </p>
          <a href={settings.developer_url} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-white transition-colors hover:text-white">
            {host}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </Reveal>
      </Container>
    </section>
  );
}

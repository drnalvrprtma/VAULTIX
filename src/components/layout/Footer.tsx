import { Vault } from "lucide-react";
import { siteConfig } from "@/config/site";
import Container from "./Container";

export default function Footer({ appName, developerName, developerUrl }: { appName: string; developerName: string; developerUrl: string }) {
  return (
    <footer className="border-t border-line bg-bg/60">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Vault className="size-5 text-white" aria-hidden="true" />
            <span className="font-tech text-sm tracking-[0.18em]">{appName}</span>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white">
            Digital vault dengan pendekatan privacy-first, encrypted storage, dan offline-first.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-white">
          {siteConfig.nav.map((n) => (
            <a key={n.href} href={n.href} className="transition-colors hover:text-white">{n.label}</a>
          ))}
        </nav>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-xs text-white sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {appName}. All rights reserved.</p>
          <p>
            Designed &amp; Developed by{" "}
            <a href={developerUrl} target="_blank" rel="noopener noreferrer" className="text-white underline-offset-4 hover:text-white hover:underline">
              {developerName}
            </a>
            .
          </p>
        </Container>
      </div>
    </footer>
  );
}

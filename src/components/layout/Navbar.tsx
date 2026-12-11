"use client";
import { useEffect, useState } from "react";
import { Menu, Vault, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import Container from "./Container";
import { ButtonLink } from "@/components/ui/Button";

export default function Navbar({ appName }: { appName: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["overview", ...siteConfig.nav.map((n) => n.href.slice(1))];
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300", scrolled || open ? "glass border-line" : "border-transparent")}>
      <Container className="flex h-16 items-center justify-between">
        <a href="#overview" className="flex items-center gap-2.5" aria-label={`${appName} home`}>
          <Vault className="size-5 text-white" aria-hidden="true" />
          <span className="font-tech text-sm tracking-[0.18em]">{appName}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {siteConfig.nav.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={cn("group relative px-3.5 py-2 text-sm transition-colors", isActive ? "text-white" : "text-white hover:text-white")}
              >
                {item.label}
                <span className={cn("absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300", isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
              </a>
            );
          })}
        </nav>

        <ButtonLink href="#download" variant="light" className="hidden !min-h-10 !px-5 !py-2 md:inline-flex">Download</ButtonLink>

        <button className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10 md:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open && (
        <nav className="border-t border-line md:hidden" aria-label="Mobile">
          <Container className="flex flex-col py-3">
            {siteConfig.nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className={cn("flex min-h-12 items-center border-b border-line/60 text-base last:border-0", active === item.href.slice(1) ? "text-white" : "text-white")}>
                {item.label}
              </a>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}

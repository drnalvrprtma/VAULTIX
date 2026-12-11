"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, History, LayoutDashboard, Settings, Sparkles, Vault } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/downloads", label: "Downloads", icon: Download },
  { href: "/admin/changelogs", label: "Changelogs", icon: History },
  { href: "/admin/features", label: "Features", icon: Sparkles },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="border-b border-line lg:sticky lg:top-0 lg:h-dvh lg:w-60 lg:shrink-0 lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-2.5 px-5 py-4 lg:py-6">
        <Vault className="size-5 text-white" aria-hidden="true" />
        <span className="font-tech text-sm tracking-[0.18em]">VAULTIX</span>
      </div>
      <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:pb-0">
        {items.map(({ href, label, icon: Ico }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined}
              className={cn("flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3.5 text-sm transition-colors", active ? "bg-primary/15 text-white" : "text-white hover:bg-white/5 hover:text-white")}>
              <Ico className={cn("size-4", active ? "text-white" : "")} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

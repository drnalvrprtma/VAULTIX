import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { logoutAction } from "@/app/admin/_actions/auth";

export default function AdminHeader({ title, email }: { title: string; email: string | null }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-8">
      <h1 className="font-tech text-xs uppercase tracking-[0.14em]">{title}</h1>
      <div className="flex items-center gap-2">
        {email && <span className="hidden text-xs text-white sm:inline">{email}</span>}
        <Link href="/" target="_blank" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-xs text-white hover:bg-white/5 hover:text-white">
          <ExternalLink className="size-3.5" aria-hidden="true" />View site
        </Link>
        <form action={logoutAction}>
          <button className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-xs text-white hover:bg-white/5 hover:text-white">
            <LogOut className="size-3.5" aria-hidden="true" />Logout
          </button>
        </form>
      </div>
    </header>
  );
}

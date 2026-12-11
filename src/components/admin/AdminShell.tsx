import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth/admin";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

/** Server-side gate + chrome. Every admin page renders inside this. */
export default async function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminHeader title={title} email={admin.email} />
        <div className="mx-auto max-w-5xl space-y-6 p-5 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

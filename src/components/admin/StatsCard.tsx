import type { LucideIcon } from "lucide-react";
import Card from "@/components/ui/Card";

export default function StatsCard({ label, value, icon: Ico }: { label: string; value: string | number; icon: LucideIcon }) {
  return (
    <Card className="flex items-center gap-4 p-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line text-white"><Ico className="size-5" aria-hidden="true" /></span>
      <div className="min-w-0">
        <p className="font-tech text-[9px] uppercase text-white">{label}</p>
        <p className="truncate text-xl font-semibold">{value}</p>
      </div>
    </Card>
  );
}

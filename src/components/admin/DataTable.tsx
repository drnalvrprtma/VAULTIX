import type { ReactNode } from "react";
import Card from "@/components/ui/Card";

export interface Column<T> { header: string; cell: (row: T) => ReactNode; className?: string }

export default function DataTable<T extends { id: string }>({ rows, columns, empty }: { rows: T[]; columns: Column<T>[]; empty: string }) {
  if (rows.length === 0) return <Card className="p-10 text-center text-sm text-white">{empty}</Card>;
  return (
    <Card className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-line">
            {columns.map((c) => <th key={c.header} className={`font-tech px-4 py-3 text-[9px] font-normal uppercase text-white ${c.className ?? ""}`}>{c.header}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-line/60 last:border-0 hover:bg-white/3">
              {columns.map((c) => <td key={c.header} className={`px-4 py-3 align-middle ${c.className ?? ""}`}>{c.cell(r)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

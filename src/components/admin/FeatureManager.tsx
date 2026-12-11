"use client";
import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import DataTable from "./DataTable";
import ActionForm from "./ActionForm";
import ConfirmDelete from "./ConfirmDelete";
import Modal from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Icon, iconNames } from "@/components/ui/icons";
import { deleteFeatureAction, saveFeatureAction } from "@/app/admin/_actions/content";
import type { Feature } from "@/types/database.types";

export default function FeatureManager({ items }: { items: Feature[] }) {
  const [editing, setEditing] = useState<Feature | "new" | null>(null);
  const [icon, setIcon] = useState("sparkles");
  const close = () => setEditing(null);
  const row = editing && editing !== "new" ? editing : null;
  const nextOrder = items.reduce((m, f) => Math.max(m, f.display_order), 0) + 1;

  const open = (v: Feature | "new") => { setIcon(v === "new" ? "sparkles" : v.icon); setEditing(v); };

  return (
    <>
      <div className="flex justify-end">
        <Button onClick={() => open("new")}><Plus className="size-4" aria-hidden="true" />Add feature</Button>
      </div>
      <DataTable
        rows={items}
        empty="Belum ada fitur."
        columns={[
          { header: "Order", className: "w-16", cell: (r) => <span className="font-tech text-xs">{r.display_order}</span> },
          { header: "Icon", className: "w-16", cell: (r) => <Icon name={r.icon} className="size-5 text-white" /> },
          { header: "Title", cell: (r) => <div><p>{r.title}</p><p className="line-clamp-1 text-xs text-white">{r.description}</p></div> },
          { header: "Status", className: "w-28", cell: (r) => <span className={`font-tech text-[9px] uppercase ${r.is_active ? "text-white" : "text-white"}`}>{r.is_active ? "Active" : "Hidden"}</span> },
          {
            header: "", className: "w-28 text-right",
            cell: (r) => (
              <div className="flex justify-end">
                <button onClick={() => open(r)} aria-label={`Edit ${r.title}`} className="grid size-10 place-items-center rounded-full text-white hover:bg-white/10 hover:text-white"><Pencil className="size-4" aria-hidden="true" /></button>
                <ConfirmDelete label={r.title} onConfirm={() => deleteFeatureAction(r.id)} />
              </div>
            ),
          },
        ]}
      />
      <Modal open={editing !== null} title={row ? "Edit feature" : "New feature"} onClose={close}>
        <ActionForm action={saveFeatureAction} onSuccess={close} submitLabel={row ? "Save changes" : "Create"}>
          <input type="hidden" name="id" value={row?.id ?? ""} />
          <Input label="Title" name="title" defaultValue={row?.title ?? ""} required />
          <Textarea label="Description" name="description" defaultValue={row?.description ?? ""} />
          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <Select label="Icon" name="icon" value={icon} onChange={(e) => setIcon(e.target.value)}>
              {iconNames.map((n) => <option key={n} value={n}>{n}</option>)}
            </Select>
            <span className="grid size-11 place-items-center self-end rounded-xl border border-line text-white"><Icon name={icon} className="size-5" /></span>
          </div>
          <Input label="Display order" name="display_order" type="number" step={1} defaultValue={row?.display_order ?? nextOrder} />
          <label className="flex min-h-11 items-center gap-3 text-sm text-white">
            <input type="checkbox" name="is_active" defaultChecked={row?.is_active ?? true} className="size-4 accent-[#0294DA]" />
            Active (tampil di website)
          </label>
        </ActionForm>
      </Modal>
    </>
  );
}

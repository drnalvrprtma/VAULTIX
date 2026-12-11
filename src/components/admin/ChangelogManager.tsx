"use client";
import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import DataTable from "./DataTable";
import ActionForm from "./ActionForm";
import ConfirmDelete from "./ConfirmDelete";
import Modal from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { deleteChangelogAction, saveChangelogAction } from "@/app/admin/_actions/content";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/utils";
import type { Changelog } from "@/types/changelogs";

export default function ChangelogManager({ items, currentVersion }: { items: Changelog[]; currentVersion: string }) {
  const [editing, setEditing] = useState<Changelog | "new" | null>(null);
  const close = () => setEditing(null);
  const row = editing && editing !== "new" ? editing : null;

  return (
    <>
      <div className="flex justify-end">
        <Button onClick={() => setEditing("new")}><Plus className="size-4" aria-hidden="true" />Add changelog</Button>
      </div>
      <DataTable
        rows={items}
        empty="Belum ada changelog."
        columns={[
          { header: "Version", cell: (r) => <span className="font-tech text-xs">v{r.version}</span> },
          { header: "Title", cell: (r) => r.title },
          { header: "Category", cell: (r) => <span className="font-tech text-[9px] uppercase text-white">{r.category}</span> },
          { header: "Date", cell: (r) => formatDate(r.release_date) },
          {
            header: "", className: "w-28 text-right",
            cell: (r) => (
              <div className="flex justify-end">
                <button onClick={() => setEditing(r)} aria-label={`Edit ${r.title}`} className="grid size-10 place-items-center rounded-full text-white hover:bg-white/10 hover:text-white"><Pencil className="size-4" aria-hidden="true" /></button>
                <ConfirmDelete label={r.title} onConfirm={() => deleteChangelogAction(r.id)} />
              </div>
            ),
          },
        ]}
      />
      <Modal open={editing !== null} title={row ? "Edit changelog" : "New changelog"} onClose={close}>
        <ActionForm action={saveChangelogAction} onSuccess={close} submitLabel={row ? "Save changes" : "Create"}>
          <input type="hidden" name="id" value={row?.id ?? ""} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Version" name="version" defaultValue={row?.version ?? currentVersion} required />
            <Input label="Release date" name="release_date" type="date" defaultValue={row?.release_date ?? new Date().toISOString().slice(0, 10)} />
          </div>
          <Input label="Title" name="title" defaultValue={row?.title ?? ""} required />
          <Select label="Category" name="category" defaultValue={row?.category ?? "NEW FEATURE"}>
            {siteConfig.changelogCategories.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
          <Textarea label="Description" name="description" defaultValue={row?.description ?? ""} />
        </ActionForm>
      </Modal>
    </>
  );
}

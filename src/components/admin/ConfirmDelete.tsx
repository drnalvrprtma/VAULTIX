"use client";
import { useState, useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import type { ActionResult } from "@/app/admin/_actions/content";

export default function ConfirmDelete({ label, onConfirm }: { label: string; onConfirm: () => Promise<ActionResult> }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  return (
    <>
      <button onClick={() => setOpen(true)} aria-label={`Delete ${label}`} className="grid size-10 place-items-center rounded-full text-white hover:bg-accent/15 hover:text-white">
        <Trash2 className="size-4" aria-hidden="true" />
      </button>
      <Modal open={open} title="Delete item" onClose={() => setOpen(false)}>
        <p className="mb-5 text-sm text-white">Hapus <span className="text-white">{label}</span>? Tindakan ini tidak dapat dibatalkan.</p>
        {error && <p role="alert" className="mb-4 text-xs text-white">{error}</p>}
        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="danger" disabled={pending} onClick={() => start(async () => {
            const r = await onConfirm();
            if (r.ok) setOpen(false); else setError(r.error ?? "Gagal menghapus.");
          })}>
            {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}Delete
          </Button>
        </div>
      </Modal>
    </>
  );
}

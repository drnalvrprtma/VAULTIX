"use client";
import { useState, useTransition, type ReactNode } from "react";
import { CircleCheck, Loader2, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ActionResult } from "@/app/admin/_actions/content";

export default function ActionForm({
  action, onSuccess, submitLabel = "Save changes", children,
}: {
  action: (fd: FormData) => Promise<ActionResult>;
  onSuccess?: () => void;
  submitLabel?: string;
  children: ReactNode;
}) {
  const [pending, start] = useTransition();
  const [result, setResult] = useState<ActionResult | null>(null);

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        start(async () => {
          const r = await action(fd);
          setResult(r);
          if (r.ok) onSuccess?.();
        });
      }}
    >
      {children}
      {result && !result.ok && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-accent/40 bg-accent/10 p-3 text-xs text-white">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{result.error}
        </p>
      )}
      {result?.ok && !onSuccess && (
        <p role="status" className="flex items-center gap-2 text-xs text-white"><CircleCheck className="size-4" aria-hidden="true" />Perubahan tersimpan.</p>
      )}
      <Button type="submit" disabled={pending}>
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {submitLabel}
      </Button>
    </form>
  );
}

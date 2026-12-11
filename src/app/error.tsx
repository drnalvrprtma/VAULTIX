"use client";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="space-y-5">
        <TriangleAlert className="mx-auto size-8 text-white" aria-hidden="true" />
        <h1 className="text-xl font-semibold">Terjadi kesalahan.</h1>
        <p className="text-sm text-white">Coba muat ulang halaman ini.</p>
        <Button onClick={reset}>Try again</Button>
      </div>
    </div>
  );
}

import { Loader2 } from "lucide-react";

export default function Loading({ label = "Loading" }: { label?: string }) {
  return (
    <div className="grid min-h-[40dvh] place-items-center text-white" role="status">
      <div className="flex items-center gap-3 font-tech text-[10px] uppercase">
        <Loader2 className="size-4 animate-spin text-white" aria-hidden="true" />
        {label}
      </div>
    </div>
  );
}

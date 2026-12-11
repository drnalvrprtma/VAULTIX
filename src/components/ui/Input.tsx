import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-xl border border-white/12 bg-white/4 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-primary focus:bg-white/6 min-h-11";

function Label({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="font-tech text-[10px] uppercase text-white">{label}</span>
      {children}
      {hint && <span className="block text-xs text-white">{hint}</span>}
    </label>
  );
}

export function Input({ label, hint, className, ...rest }: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return <Label label={label} hint={hint}><input className={cn(field, className)} {...rest} /></Label>;
}
export function Textarea({ label, hint, className, ...rest }: { label: string; hint?: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <Label label={label} hint={hint}><textarea rows={4} className={cn(field, "resize-y", className)} {...rest} /></Label>;
}
export function Select({ label, hint, className, children, ...rest }: { label: string; hint?: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  return <Label label={label} hint={hint}><select className={cn(field, "bg-[#0b0d14]", className)} {...rest}>{children}</select></Label>;
}

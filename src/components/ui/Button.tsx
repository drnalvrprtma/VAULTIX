import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "light" | "primary" | "outline" | "ghost" | "danger";
const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-tech uppercase transition duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none min-h-11";
const variants: Record<Variant, string> = {
  light: "bg-white text-[#05060b] hover:bg-white/90 hover:shadow-[0_8px_30px_-8px_rgba(255,255,255,0.5)]",
  primary: "bg-primary text-white hover:bg-[#12a6ee] hover:shadow-[0_8px_30px_-8px_rgba(2,148,218,0.7)]",
  outline: "border border-white/20 text-white hover:border-accent hover:text-white",
  ghost: "text-white hover:text-white hover:bg-white/5",
  danger: "border border-accent/50 text-white hover:bg-accent hover:text-white",
};

interface Common { variant?: Variant; className?: string; children: ReactNode }

export function Button({ variant = "primary", className, children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn(base, variants[variant], className)} {...rest}>{children}</button>;
}

export function ButtonLink({ variant = "primary", className, children, href, external }: Common & { href: string; external?: boolean }) {
  const cls = cn(base, variants[variant], className);
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}

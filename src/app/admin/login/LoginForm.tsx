"use client";
import { useActionState } from "react";
import { Loader2, ShieldCheck, TriangleAlert } from "lucide-react";
import { loginAction } from "../_actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Card from "@/components/ui/Card";

export default function LoginForm({ initialError }: { initialError?: string }) {
  const [state, action, pending] = useActionState(loginAction, undefined);
  const error = state?.error ?? initialError;
  return (
    <div className="grid min-h-dvh place-items-center px-5">
      <Card className="glass w-full max-w-sm space-y-6 p-8">
        <div className="space-y-2 text-center">
          <ShieldCheck className="mx-auto size-8 text-white" aria-hidden="true" />
          <h1 className="font-tech text-sm uppercase tracking-[0.18em]">VAULTIX Admin</h1>
          <p className="text-xs text-white">Masuk dengan akun administrator.</p>
        </div>
        <form action={action} className="space-y-4">
          <Input label="Email" name="email" type="email" autoComplete="email" required />
          <Input label="Password" name="password" type="password" autoComplete="current-password" required />
          {error && (
            <p role="alert" className="flex items-start gap-2 rounded-xl border border-accent/40 bg-accent/10 p-3 text-xs text-white">
              <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {error}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={pending}>
            {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            Sign in
          </Button>
        </form>
      </Card>
    </div>
  );
}

import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth/admin";
import LoginForm from "./LoginForm";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await getAdmin()) redirect("/admin/dashboard");
  const { error } = await searchParams;
  return <LoginForm initialError={error === "forbidden" ? "Sesi tidak memiliki akses administrator. Silakan login dengan akun admin." : undefined} />;
}

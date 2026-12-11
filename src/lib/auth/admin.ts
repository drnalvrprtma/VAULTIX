import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export interface AdminContext {
  userId: string;
  email: string | null;
}

/** Returns the admin context, or null if signed out / not an admin. Verified against admin_users. */
export async function getAdmin(): Promise<AdminContext | null> {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) return null;

  const { data: row } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!row) return null;
  return { userId: user.id, email: user.email ?? null };
}

/** Use at the top of every admin page and server action. */
export async function requireAdmin(): Promise<AdminContext> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login?error=forbidden");
  return admin;
}

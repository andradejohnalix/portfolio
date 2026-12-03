import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!user || !user.email_confirmed_at || !adminEmail || user.email?.toLowerCase() !== adminEmail) redirect("/login");
  return { supabase, user };
}

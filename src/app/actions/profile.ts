"use server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { getPrisma, getPrismaSetupError } from "@/lib/prisma";
import { databaseErrorMessage } from "@/lib/database-error";

function validateUrl(value: FormDataEntryValue | null, field: string) {
  const url = String(value ?? "").trim();
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if ((parsed.protocol === "http:" || parsed.protocol === "https:") && parsed.hostname) return parsed.toString();
  } catch { /* Report the same validation message for malformed URLs. */ }
  throw new Error(`${field} must be a valid http(s) URL.`);
}

export async function saveProfile(form: FormData) {
  const { supabase } = await requireAdmin();
  const prisma = getPrisma();
  if (!prisma) throw new Error(getPrismaSetupError() ?? "Database is not ready. Configure Supabase and run npm run db:sync.");
  const full_name = String(form.get("full_name") ?? "").trim();
  const role_title = String(form.get("role_title") ?? "").trim();
  const hero_headline_prefix = String(form.get("hero_headline_prefix") ?? "").trim() || "Building Practical Systems That";
  const hero_headline_highlight = String(form.get("hero_headline_highlight") ?? "").trim() || "Scale & Perform.";
  const hero_bio = String(form.get("hero_bio") ?? "").trim();
  const avatar_badge_text = String(form.get("avatar_badge_text") ?? "").trim() || "Available for Projects";
  const location = String(form.get("location") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  if (!full_name || !role_title || !hero_bio || !location) throw new Error("Name, role, bio, and location are required.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid contact email.");

  const avatar_url = validateUrl(form.get("avatar_url"), "Avatar URL");
  const profile = {
    id: 1,
    full_name,
    role_title,
    hero_headline_prefix,
    hero_headline_highlight,
    hero_bio,
    avatar_badge_text,
    location,
    available_for_work: form.get("available_for_work") === "on",
    avatar_url,
    github_url: validateUrl(form.get("github_url"), "GitHub URL"),
    linkedin_url: validateUrl(form.get("linkedin_url"), "LinkedIn URL"),
    email: email || null,
    updated_at: new Date().toISOString(),
  };
  let previous: { avatar_url: string | null } | null;
  try {
    previous = await prisma.profile.findUnique({ where: { id: 1 }, select: { avatar_url: true } });
    await prisma.profile.upsert({
      where: { id: 1 },
      create: profile,
      update: {
        full_name,
        role_title,
        hero_headline_prefix,
        hero_headline_highlight,
        hero_bio,
        avatar_badge_text,
        location,
        available_for_work: profile.available_for_work,
        avatar_url,
        github_url: profile.github_url,
        linkedin_url: profile.linkedin_url,
        email: profile.email,
        updated_at: profile.updated_at,
      },
    });
  } catch (error) {
    return { success: false, error: databaseErrorMessage(error) };
  }

  if (previous?.avatar_url && previous.avatar_url !== avatar_url) {
    try {
      const pathname = new URL(previous.avatar_url).pathname;
      const marker = "/storage/v1/object/public/avatars/";
      const index = pathname.indexOf(marker);
      if (index >= 0) await supabase.storage.from("avatars").remove([decodeURIComponent(pathname.slice(index + marker.length))]);
    } catch { /* A stale public URL should not block saving the profile. */ }
  }

  revalidateTag("portfolio", "max");
  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}

"use server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { getPrisma, getPrismaSetupError } from "@/lib/prisma";
import { databaseErrorMessage } from "@/lib/database-error";
import type { Project } from "@/lib/projects";

const projectIdPattern = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;

function requireDatabase() {
  const prisma = getPrisma();
  if (!prisma) throw new Error(getPrismaSetupError() ?? "Database is not ready. Configure Supabase and run npm run db:sync.");
  return prisma;
}

function validHttpUrl(value: string, field: string) {
  try {
    const url = new URL(value);
    if ((url.protocol === "https:" || url.protocol === "http:") && url.hostname) return url.toString();
  } catch { /* Handled by the validation error below. */ }
  throw new Error(`${field} must be a valid http(s) URL.`);
}

function parseProject(form: FormData) {
  const title = String(form.get("title") ?? "").trim();
  const category = String(form.get("category") ?? "").trim();
  const summary = String(form.get("summary") ?? "").trim();
  const stack = String(form.get("tech_stack") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!title || !category || !summary || !stack.length) throw new Error("Title, category, summary, and at least one technology are required.");
  if (title.length > 160 || category.length > 80 || summary.length > 2000) throw new Error("Title, category, or summary is too long.");
  if (stack.length > 30 || stack.some((item) => item.length > 60)) throw new Error("Use up to 30 technologies, each no longer than 60 characters.");
  const optionalUrl = (name: string) => {
    const value = String(form.get(name) ?? "").trim();
    return value ? validHttpUrl(value, name) : null;
  };
  const imageUrls = String(form.get("image_urls") ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
  if (imageUrls.length > 20) throw new Error("A project can have up to 20 images.");
  const validatedImages = imageUrls.map((value) => {
    if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
    return validHttpUrl(value, "Project image URL");
  });
  const architectureNotes = String(form.get("architecture_notes") ?? "").trim();
  if (architectureNotes.length > 10000) throw new Error("Architecture notes are too long.");
  return {
    title, category, summary,
    architecture_notes: architectureNotes || null,
    tech_stack: stack,
    live_url: optionalUrl("live_url"),
    github_url: optionalUrl("github_url"),
    image_urls: validatedImages,
    is_featured: form.get("is_featured") === "on",
  };
}

export async function saveProject(form: FormData) {
  await requireAdmin();
  const project = parseProject(form);
  const id = String(form.get("id") ?? "").trim();
  if (id && !projectIdPattern.test(id)) throw new Error("Invalid project ID.");
  try {
    const prisma = requireDatabase();
    if (id) await prisma.project.update({ where: { id }, data: project });
    else await prisma.project.create({ data: project });
  } catch (error) {
    if (error instanceof Error && (error.message.includes("DATABASE_URL") || error.message.includes("CA certificate") || error.message.includes("Database is not ready"))) throw error;
    throw new Error(databaseErrorMessage(error));
  }
  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}

export async function deleteProject(id: string) {
  const { supabase } = await requireAdmin();
  if (!projectIdPattern.test(id)) throw new Error("Invalid project ID.");
  const prisma = requireDatabase();
  let project: { image_urls: string[] } | null;
  try {
    project = await prisma.project.findUnique({ where: { id }, select: { image_urls: true } });
    if (!project) throw new Error("Project not found.");
    // Delete the database row first. A DB failure must never strand the record without its images.
    await prisma.project.delete({ where: { id } });
  } catch (error) {
    if (error instanceof Error && error.message === "Project not found.") throw error;
    throw new Error(databaseErrorMessage(error));
  }
  const paths = project.image_urls.flatMap((value) => {
    try {
      const pathname = new URL(value).pathname;
      const marker = "/storage/v1/object/public/project-screenshots/";
      const index = pathname.indexOf(marker);
      return index >= 0 ? [decodeURIComponent(pathname.slice(index + marker.length))] : [];
    } catch { return []; }
  });
  if (paths.length) {
    const { error } = await supabase.storage.from("project-screenshots").remove(paths);
    if (error) console.error("Project image cleanup failed after project deletion.", error.message);
  }
  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}

export async function toggleFeatured(id: string, featured: boolean) {
  await requireAdmin();
  if (!projectIdPattern.test(id)) throw new Error("Invalid project ID.");
  if (typeof featured !== "boolean") throw new Error("Featured state must be true or false.");
  try {
    const prisma = requireDatabase();
    await prisma.project.update({ where: { id }, data: { is_featured: featured } });
  } catch (error) {
    if (error instanceof Error && (error.message.includes("DATABASE_URL") || error.message.includes("CA certificate") || error.message.includes("Database is not ready"))) throw error;
    throw new Error(databaseErrorMessage(error));
  }
  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}

export async function listAdminProjects(): Promise<Project[]> {
  await requireAdmin();
  const prisma = requireDatabase();
  const projects = await prisma.project.findMany({ orderBy: [{ is_featured: "desc" }, { created_at: "desc" }] });
  return projects.map((project) => ({ ...project, created_at: project.created_at.toISOString() }));
}

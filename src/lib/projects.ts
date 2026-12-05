import "server-only";
import { unstable_cache } from "next/cache";
import { getPrisma } from "@/lib/prisma";
import { logDatabaseFallback } from "@/lib/database-error";

export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  architecture_notes: string | null;
  tech_stack: string[];
  live_url: string | null;
  github_url: string | null;
  image_urls: string[];
  is_featured: boolean;
  created_at: string;
};

export const demoProjects: Project[] = [{
  id: "qtrack", title: "ACES QTrack", category: "Full-Stack System",
  summary: "A campus service queue management application. A team capstone that I independently designed and developed across the frontend, backend, database, and UI/UX.",
  architecture_notes: "A full-stack queue management application built with Next.js, TypeScript, Prisma, and a relational database. The platform supports student-facing kiosk flows, staff queue operations, enrollment routing, document requests, and service status tracking.",
  tech_stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "MySQL"],
  live_url: "https://qtrack-one.vercel.app", github_url: "https://github.com/andradejohnalix",
  image_urls: ["/projects/qtrack/qtrack-portfolio-1.png", "/projects/qtrack/qtrack-portfolio-2.png", "/projects/qtrack/qtrack-portfolio-3.png"],
  is_featured: true, created_at: "2025-01-01T00:00:00.000Z",
}];

export const getProjects = unstable_cache(
  async (): Promise<Project[]> => {
    const prisma = getPrisma();
    if (!prisma) return demoProjects;
    try {
      const projects = await prisma.project.findMany({
        orderBy: [{ is_featured: "desc" }, { created_at: "desc" }],
      });
    // Keep the original portfolio work visible if a fresh/empty database is
    // connected before its seed migration has been applied.
    return projects.length
      ? projects.map((project) => ({ ...project, created_at: project.created_at.toISOString() }))
      : demoProjects;
  } catch (error) {
    logDatabaseFallback("Could not load portfolio projects from the database", error);
    return demoProjects;
  }
  },
  ["portfolio-projects"],
  { revalidate: 60, tags: ["portfolio", "projects"] }
);

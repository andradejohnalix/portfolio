import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight, LogOut } from "lucide-react";
import { signOut } from "@/app/actions/auth";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { requireAdmin } from "@/lib/auth";
import { demoProjects, type Project } from "@/lib/projects";
import { defaultProfile, type Profile } from "@/lib/profile";
import { getPrisma, getPrismaSetupError } from "@/lib/prisma";
import { databaseErrorMessage } from "@/lib/database-error";

export const instant = false;

async function AdminContent() {
  await connection();
  const { user } = await requireAdmin();
  let projects: Project[] = demoProjects;
  let profile: Profile = { ...defaultProfile, email: defaultProfile.email };
  const prisma = getPrisma();
  let dataError: string | null = prisma ? null : getPrismaSetupError();
  if (prisma) {
    try {
      const [projectRows, profileRow] = await Promise.all([
        prisma.project.findMany({ orderBy: [{ is_featured: "desc" }, { created_at: "desc" }] }),
        prisma.profile.findUnique({ where: { id: 1 } }),
      ]);
      projects = projectRows.length
        ? projectRows.map((project) => ({ ...project, created_at: project.created_at.toISOString() }))
        : demoProjects;
      if (profileRow) profile = { ...defaultProfile, ...profileRow, updated_at: profileRow.updated_at.toISOString() };
    } catch (error) {
      dataError = databaseErrorMessage(error);
    }
  }
  return <main className="admin-page"><header className="admin-topbar"><Link className="wordmark" href="/"><span className="wordmark-icon">JA</span><span>JOHN ALIX <b>ANDRADE</b></span></Link><div className="admin-user"><span><i/> OWNER WORKSPACE</span><span>{user.email}</span><Link href="/" target="_blank">View site <ArrowUpRight size={13}/></Link><form action={signOut}><button><LogOut size={14}/> Sign out</button></form></div></header><div className="admin-shell"><div className="admin-page-title"><div><span className="micro-label">CONTENT MANAGEMENT / 01</span><h1>Project <em>studio.</em></h1><p>Manage portfolio projects and profile details from one workspace.</p></div><span className="admin-secure">ENCRYPTED SESSION · VERIFIED OWNER</span></div>{dataError && <p className="admin-message" role="alert">Database setup is required before CMS changes can be saved: {dataError} Run <code>npm run db:sync</code> after configuring the connection.</p>}<AdminDashboard initialProjects={projects} profile={profile}/></div></main>;
}

export default function AdminPage() {
  return <Suspense fallback={<main className="admin-page admin-loading" aria-busy="true">Loading owner workspace…</main>}><AdminContent/></Suspense>;
}

import { Suspense } from "react";
import { connection } from "next/server";
import { PortfolioHome } from "@/components/portfolio/portfolio-home";
import { getProjects } from "@/lib/projects";
import { getProfile } from "@/lib/profile";

async function PortfolioContent() {
  await connection();
  const [projects, profile] = await Promise.all([getProjects(), getProfile()]);
  return <PortfolioHome projects={projects} profile={profile}/>;
}

export default function HomePage() {
  return <Suspense fallback={<main className="page-shell portfolio-loading" aria-busy="true">Loading portfolio…</main>}><PortfolioContent/></Suspense>;
}

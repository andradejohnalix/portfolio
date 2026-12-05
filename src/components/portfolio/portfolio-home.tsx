"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, LayoutGrid, LockKeyhole } from "lucide-react";
import { CommandPalette } from "@/components/portfolio/command-palette";
import { ContactSection } from "@/components/portfolio/contact-section";
import { CurvedArrowDoodle } from "@/components/portfolio/doodles";
import { EndorsementsSection } from "@/components/portfolio/endorsements-section";
import { HeroPortrait } from "@/components/portfolio/hero-portrait";
import { MockupRibbon } from "@/components/portfolio/mockup-ribbon";
import { ProcessGrid } from "@/components/portfolio/process-grid";
import { ProjectCard } from "@/components/portfolio/project-card";
import { ServicesSection } from "@/components/portfolio/services-section";
import type { Profile } from "@/lib/profile";
import type { Project } from "@/lib/projects";

const TECH_FILTERS = ["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL", "Prisma", "Supabase"];

export function PortfolioHome({ projects, profile }: { projects: Project[]; profile: Profile }) {
  const [filter, setFilter] = useState("");
  const [showAll, setShowAll] = useState(false);

  const visible = useMemo(
    () =>
      filter
        ? projects.filter((project) =>
            project.tech_stack.some((tag) => tag.toLowerCase() === filter.toLowerCase())
          )
        : projects,
    [filter, projects]
  );

  const displayedProjects = showAll || filter ? visible : visible.slice(0, 4);

  const initials = profile.full_name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <main>
      <header className="topbar">
        <Link className="wordmark" href="#home">
          <span className="wordmark-icon">
            {profile.avatar_url ? <img src={profile.avatar_url} alt="" /> : initials || "JA"}
          </span>
          <span>{profile.full_name.toUpperCase()}</span>
        </Link>

        <nav className="main-nav">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <CommandPalette email={profile.email ?? ""} github={profile.github_url ?? ""} />
          <Link className="admin-link" href="/admin" aria-label="Owner admin">
            <LockKeyhole size={15} />
          </Link>
          <div className="relative hidden items-center sm:flex">
            <CurvedArrowDoodle className="-mr-1 h-7 w-10 rotate-6 opacity-80" />
            <a
              href="#contact"
              className="rounded-full border border-[#A78BFA]/45 bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_6px_20px_-4px_rgba(124,58,237,0.6)] transition hover:brightness-110"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </header>

      <div className="page-shell">
        {/* 1. Split Personal-Brand Hero */}
        <section className="hero-grid items-stretch" id="home">
          <article className="hero-panel panel">
            <div className="hero-topline">
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(167,139,250,0.3)] bg-[#13112B] px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#C4B5FD]">
                {profile.role_title} &amp; IS Specialist
              </span>
              {profile.available_for_work && (
                <span className="availability">
                  <i /> {profile.avatar_badge_text.toUpperCase()}
                </span>
              )}
            </div>

            <div className="hero-content">
              <h1>
                {profile.hero_headline_prefix}{" "}
                <em>{profile.hero_headline_highlight}</em>
              </h1>
              <p>{profile.hero_bio}</p>
              <div className="hero-ctas">
                <a className="gold-button" href="#contact">
                  Hire Me <ArrowRight size={15} />
                </a>
                <a className="quiet-link" href="#portfolio">
                  <LayoutGrid size={15} /> Latest Work
                </a>
              </div>
            </div>

            <div className="hero-bottomline">
              <span>BASED IN {profile.location.toUpperCase()}</span>
              <span>
                SCROLL TO EXPLORE <ArrowDown size={12} />
              </span>
            </div>
          </article>

          <HeroPortrait
            avatarUrl={profile.avatar_url}
            fullName={profile.full_name}
            roleTitle={profile.role_title}
            location={profile.location}
          />
        </section>

        {/* 2. Double-Row Horizontal UI Mockup Showcase Ribbon */}
        <MockupRibbon projects={projects} />

        {/* 3. "WHAT I DO" Interactive Service Accordion */}
        <ServicesSection />

        {/* 4. Selected Projects Showcase Grid */}
        <section className="section-block projects-section" id="portfolio">
          <div className="section-overline">
            <span>02 / SELECTED WORK</span>
            <span>
              {String(visible.length).padStart(2, "0")} PROJECT{visible.length === 1 ? "" : "S"}
            </span>
          </div>

          <div className="section-title-row">
            <h2>
              Selected <em>Projects.</em>
            </h2>
            <p>
              Thoughtful products for real
              <br />
              people and real workflows.
            </p>
          </div>

          {/* Tech-stack filter pills */}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilter("")}
              className={`rounded-full border px-3 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs transition ${
                filter === ""
                  ? "border-[#A78BFA] bg-[#7C3AED]/25 text-white shadow-[0_0_16px_rgba(124,58,237,0.35)]"
                  : "border-[rgba(139,92,246,0.2)] bg-[#13112B] text-[#9CA3AF] hover:border-[#A78BFA]/50 hover:text-white"
              }`}
            >
              All
            </button>
            {TECH_FILTERS.map((tech) => {
              const active = filter === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setFilter(active ? "" : tech)}
                  className={`rounded-full border px-3 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs transition ${
                    active
                      ? "border-[#A78BFA] bg-[#7C3AED]/25 text-white shadow-[0_0_16px_rgba(124,58,237,0.35)]"
                      : "border-[rgba(139,92,246,0.2)] bg-[#13112B] text-[#9CA3AF] hover:border-[#A78BFA]/50 hover:text-white"
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>

          <div className="projects-grid">
            {displayedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          {visible.length === 0 && (
            <div className="empty-projects">No projects use {filter} yet.</div>
          )}

          {!filter && visible.length > 4 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="quiet-link"
              >
                {showAll ? "Show Fewer Projects" : "Explore All Projects"} <ArrowRight size={14} />
              </button>
            </div>
          )}
        </section>

        {/* 5. Numbered 6-Step Workflow Grid */}
        <ProcessGrid />

        {/* 6. Social Proof / Endorsements */}
        <EndorsementsSection />

        {/* 7. Interactive Multi-Chip Project Inquiry Footer */}
        <ContactSection profile={profile} />

        <footer className="site-footer">
          <Link className="wordmark" href="#home">
            <span className="wordmark-icon">{initials || "JA"}</span>
            <span>{profile.full_name.toUpperCase()}</span>
          </Link>
          <span>DESIGNED WITH INTENTION. BUILT WITH NEXT.JS.</span>
          <span>© 2026 {profile.full_name.toUpperCase()}</span>
        </footer>
      </div>
    </main>
  );
}

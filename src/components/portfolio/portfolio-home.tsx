"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, LockKeyhole } from "lucide-react";
import { CommandPalette } from "@/components/portfolio/command-palette";
import { ContactSection } from "@/components/portfolio/contact-section";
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

  const visible = useMemo(
    () =>
      filter
        ? projects.filter((project) =>
            project.tech_stack.some((tag) => tag.toLowerCase() === filter.toLowerCase())
          )
        : projects,
    [filter, projects]
  );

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
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <CommandPalette email={profile.email ?? ""} github={profile.github_url ?? ""} />
          <Link className="admin-link" href="/admin" aria-label="Owner admin">
            <LockKeyhole size={15} />
          </Link>
        </div>
      </header>

      <div className="page-shell">
        {/* 1. Split Personal-Brand Hero */}
        <section className="hero-grid items-stretch" id="home">
          <article className="hero-panel panel">
            <div className="hero-topline">
              <span className="micro-label">{profile.role_title.toUpperCase()} • INFORMATION SYSTEMS</span>
              {profile.available_for_work && (
                <span className="availability">
                  <i /> {profile.avatar_badge_text.toUpperCase()}
                </span>
              )}
            </div>

            <div className="hero-content">
              <div className="hero-index">PORTFOLIO / 2026</div>
              <h1>
                {profile.hero_headline_prefix}{" "}
                <em>{profile.hero_headline_highlight}</em>
              </h1>
              <p>{profile.hero_bio}</p>
              <div className="hero-ctas">
                <a className="gold-button" href="#contact">
                  Hire Me <ArrowRight size={15} />
                </a>
                <a className="quiet-link" href="#projects">
                  Latest Work <ArrowDown size={14} />
                </a>
              </div>
            </div>

            <div className="hero-bottomline">
              <span>BASED IN {profile.location.toUpperCase()}</span>
              <span>
                SCROLL TO EXPLORE <ArrowDown size={12} />
              </span>
            </div>
            <div className="hero-watermark">01</div>
          </article>

          <HeroPortrait
            avatarUrl={profile.avatar_url}
            fullName={profile.full_name}
            roleTitle={profile.role_title}
            location={profile.location}
          />
        </section>

        {/* 2. Horizontal Project Mockup Ribbon */}
        <MockupRibbon projects={projects} />

        {/* 3. "What I Do" Interactive Service Selector */}
        <ServicesSection />

        {/* 4. Featured Projects Bento Grid + Case Study Modal */}
        <section className="section-block projects-section" id="projects">
          <div className="section-overline">
            <span>02 / SELECTED WORK</span>
            <span>
              {String(visible.length).padStart(2, "0")} PROJECT{visible.length === 1 ? "" : "S"}
            </span>
          </div>

          <div className="section-title-row">
            <h2>
              Built with <em>purpose.</em>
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
                  ? "border-[#E5C07B] bg-[#E5C07B]/15 text-[#E5C07B]"
                  : "border-[#27272A] bg-[#141417] text-[#A1A1AA] hover:border-[#E5C07B]/40 hover:text-[#FAFAF9]"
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
                      ? "border-[#E5C07B] bg-[#E5C07B]/15 text-[#E5C07B]"
                      : "border-[#27272A] bg-[#141417] text-[#A1A1AA] hover:border-[#E5C07B]/40 hover:text-[#FAFAF9]"
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>

          <div className="projects-grid">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          {visible.length === 0 && (
            <div className="empty-projects">No projects use {filter} yet.</div>
          )}
        </section>

        {/* 5. Numbered Process Grid (01–06) */}
        <ProcessGrid />

        {/* 6. Interactive Inquiry Contact Footer */}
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

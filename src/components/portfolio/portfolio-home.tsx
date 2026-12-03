"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronRight, Code2, Copy, LockKeyhole, Mail, Terminal } from "lucide-react";
import { CommandPalette } from "@/components/portfolio/command-palette";
import { ProjectCard } from "@/components/portfolio/project-card";
import type { Project } from "@/lib/projects";
import type { Profile } from "@/lib/profile";

const skills = ["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL", "Prisma", "Supabase", "Docker"];
const snippets = {
  "stack.ts": `const engineer = {\n  name: "John Alix Andrade",\n  focus: "Full-stack systems",\n  tools: ["Next.js", "TypeScript",\n    "PostgreSQL", "Prisma"],\n  status: "available"\n};`,
  "schema.sql": `create table projects (\n  id uuid primary key,\n  title text not null,\n  tech_stack text[] not null,\n  is_featured boolean default false\n);`,
  "deploy.sh": `#!/usr/bin/env bash\nnpm run build\nvercel --prod`,
};

export function PortfolioHome({ projects, profile }: { projects: Project[]; profile: Profile }) {
  const [filter, setFilter] = useState(""); const [tab, setTab] = useState<keyof typeof snippets>("stack.ts"); const [copied, setCopied] = useState(false); const [emailCopied, setEmailCopied] = useState(false);
  const visible = useMemo(() => filter ? projects.filter((project) => project.tech_stack.some((tag) => tag.toLowerCase() === filter.toLowerCase())) : projects, [filter, projects]);
  async function copySnippet() { await navigator.clipboard.writeText(snippets[tab]); setCopied(true); window.setTimeout(() => setCopied(false), 1600); }
  async function copyEmail() {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email.trim());
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.prompt("Copy this email address", profile.email.trim());
    }
  }
  const emailHref = profile.email
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email.trim())}&su=${encodeURIComponent("Hello, John")}&body=${encodeURIComponent("Hi John,\n\nI saw your portfolio and would like to get in touch.\n\n")}`
    : undefined;
  return <main>
    <header className="topbar"><Link className="wordmark" href="#home"><span className="wordmark-icon">{profile.avatar_url ? <img src={profile.avatar_url} alt=""/> : profile.full_name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2)}</span><span>{profile.full_name.toUpperCase()}</span></Link><nav className="main-nav"><a href="#projects">Projects</a><a href="#stack">Stack</a><a href="#about">About</a><a href="#contact">Contact</a></nav><div className="nav-actions"><CommandPalette email={profile.email ?? ""} github={profile.github_url ?? ""}/><Link className="admin-link" href="/admin" aria-label="Owner admin"><LockKeyhole size={15}/></Link></div></header>
    <div className="page-shell">
      <section className="hero-grid" id="home"><article className="hero-panel panel"><div className="hero-topline"><span className="micro-label">{profile.role_title.toUpperCase()} / PORTFOLIO</span>{profile.available_for_work && <span className="availability"><i/> AVAILABLE FOR OPPORTUNITIES</span>}</div><div className="hero-content"><div className="hero-index">PORTFOLIO / 2026</div><h1>Building systems.<br/><em>Solving problems.</em><br/>Creating impact.</h1><p>{profile.hero_bio}</p><div className="hero-ctas"><a className="gold-button" href="#projects">Explore work <ArrowRight size={15}/></a><a className="quiet-link" href="#about">A little about me <ArrowDown size={14}/></a></div></div><div className="hero-bottomline"><span>BASED IN {profile.location.toUpperCase()}</span><span>SCROLL TO EXPLORE <ArrowDown size={12}/></span></div><div className="hero-watermark">01</div></article>
        <article className="terminal-panel panel"><div className="terminal-head"><div className="window-dots"><i/><i/><i/></div><div className="terminal-title"><Terminal size={13}/> ~/john-alix/portfolio</div><span className="terminal-live">● LIVE</span></div><div className="terminal-tabs">{(Object.keys(snippets) as (keyof typeof snippets)[]).map((name) => <button key={name} className={tab === name ? "active" : ""} onClick={() => setTab(name)}>{name}</button>)}<button className="copy-code" onClick={copySnippet} aria-label="Copy code"><Copy size={14}/>{copied && <span>Copied</span>}</button></div><pre className="terminal-code"><span className="line-numbers">{snippets[tab].split("\n").map((_, i) => `${String(i + 1).padStart(2, "0")}\n`)}</span><code>{snippets[tab]}</code></pre><div className="terminal-status"><span><i/> TypeScript</span><span>UTF-8</span><span>Ln 08, Col 24</span></div></article></section>
      <section className="section-block stack-section" id="stack"><div className="section-overline"><span>01 / TOOLKIT</span><span>SELECT A TECHNOLOGY TO FILTER PROJECTS</span></div><div className="section-title-row"><h2>My <em>stack.</em></h2><p>The tools I use to take ideas<br/>from first sketch to production.</p></div><div className="stack-matrix">{skills.map((skill, i) => <button key={skill} className={filter === skill ? "stack-chip selected" : "stack-chip"} onClick={() => setFilter(filter === skill ? "" : skill)}><span className="stack-number">0{i + 1}</span><span>{skill}</span><ChevronRight size={15}/></button>)}</div></section>
      <section className="section-block projects-section" id="projects"><div className="section-overline"><span>02 / SELECTED WORK</span><span>{String(visible.length).padStart(2, "0")} PROJECT{visible.length === 1 ? "" : "S"}</span></div><div className="section-title-row"><h2>Built with <em>purpose.</em></h2><p>Thoughtful products for real<br/>people and real workflows.</p></div>{filter && <div className="filter-note">FILTERED BY <strong>{filter}</strong><button onClick={() => setFilter("")}>Clear filter ×</button></div>}<div className="projects-grid">{visible.map((project) => <ProjectCard key={project.id} project={project}/>)}</div>{visible.length === 0 && <div className="empty-projects">No projects use {filter} yet.</div>}</section>
      <section className="section-block about-section" id="about"><div className="section-overline"><span>03 / A LITTLE ABOUT ME</span><span>{profile.location.toUpperCase()}</span></div><div className="about-grid"><h2>Alix by nature.<br/><em>Driven to build.</em></h2><div className="about-copy"><p>{profile.hero_bio}</p><p>{profile.role_title} based in {profile.location}. I care about the entire experience: how a system works, how it feels, and how it helps the people who rely on it.</p>{profile.github_url && <a className="inline-link" href={profile.github_url} target="_blank" rel="noreferrer">More about my work <ArrowUpRight size={15}/></a>}</div></div><div className="about-stats"><div><span>01</span><strong>Full-stack<br/>development</strong></div><div><span>02</span><strong>Product &<br/>interface thinking</strong></div><div><span>03</span><strong>Always<br/>learning</strong></div></div></section>
      <section className="contact-panel" id="contact"><div className="contact-decoration">LET’S BUILD<br/>SOMETHING<br/>USEFUL.</div><div className="contact-content"><span className="micro-label">04 / {profile.available_for_work ? "OPEN TO OPPORTUNITIES" : "GET IN TOUCH"}</span><h2>Have a good<br/><em>problem to solve?</em></h2><p>For interesting projects, collaborations, or opportunities, I’d be glad to hear from you.</p>{profile.email && <a className="gold-button" href={emailHref} target="_blank" rel="noreferrer" aria-label={`Compose an email to ${profile.email.trim()}`}><Mail size={15}/> Say hello <ArrowUpRight size={15}/></a>}<div className="contact-links">{profile.github_url && <a href={profile.github_url} target="_blank" rel="noreferrer"><Code2 size={15}/> GitHub</a>}{profile.linkedin_url && <a href={profile.linkedin_url} target="_blank" rel="noreferrer"><Code2 size={15}/> LinkedIn</a>}{profile.email && <><a href={emailHref} target="_blank" rel="noreferrer"><Mail size={15}/> Email</a><button className="contact-email-copy" type="button" onClick={copyEmail} aria-label="Copy email address">{emailCopied ? "Copied!" : profile.email.trim()}</button></>}</div></div></section>
      <footer className="site-footer"><Link className="wordmark" href="#home"><span className="wordmark-icon">JA</span><span>{profile.full_name.toUpperCase()}</span></Link><span>DESIGNED WITH INTENTION. BUILT WITH NEXT.JS.</span><span>© {2026} {profile.full_name.toUpperCase()}</span></footer>
    </div>
  </main>;
}

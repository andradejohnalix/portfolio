"use client";
import { useState } from "react";
import { Check, ChevronRight, Cpu, Database, Layout, Terminal } from "lucide-react";

type ServiceItem = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  deliverables: string[];
  icon: typeof Layout;
};

const SERVICES: ServiceItem[] = [
  {
    id: "fullstack",
    number: "01",
    title: "Full-Stack Web Applications",
    tagline: "End-to-end Next.js, React & TypeScript systems built for real-world operations.",
    deliverables: [
      "Next.js App Router, tRPC & Server Actions",
      "Role-based authentication & admin CMS dashboards",
      "Responsive Tailwind CSS interfaces & Vercel CI/CD",
    ],
    icon: Terminal,
  },
  {
    id: "pos-queueing",
    number: "02",
    title: "Queueing, POS & Workflow Systems",
    tagline: "Digital service management, kiosk interfaces, and inventory tracking.",
    deliverables: [
      "Multi-desk queueing & priority routing logic (like ACES QTrack)",
      "Real-time stock movement, SKU & sales tracking",
      "Analytics dashboards & printable/exportable reports",
    ],
    icon: Cpu,
  },
  {
    id: "database",
    number: "03",
    title: "Database & Backend Architecture",
    tagline: "Normalized PostgreSQL schemas, Prisma ORM, and secure Supabase APIs.",
    deliverables: [
      "Relational database modeling (ERD, indexing & atomic transactions)",
      "Supabase Auth, Storage buckets & Row-Level Security (RLS)",
      "Type-safe APIs with Prisma, tRPC & REST",
    ],
    icon: Database,
  },
  {
    id: "uiux",
    number: "04",
    title: "UI/UX & System Redesign",
    tagline: "Transforming cluttered legacy interfaces into clean, intuitive user experiences.",
    deliverables: [
      "Interactive dashboards, tablet kiosks & display monitors",
      "Component systems with deliberate typography & dark/light themes",
      "Performance optimization & mobile-first responsiveness",
    ],
    icon: Layout,
  },
];

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);

  return (
    <section className="section-block" id="services">
      <div className="section-overline">
        <span>01 / WHAT I DO</span>
        <span>CLICK A SERVICE TO INSPECT DELIVERABLES</span>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div className="min-w-0 lg:sticky lg:top-24">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-[#FAFAF9] sm:text-4xl">
            Engineering that turns{" "}
            <span className="text-[#E5C07B]">ideas into systems.</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#A1A1AA]">
            I partner with founders, teams, and local businesses to design and ship
            practical full-stack software—combining clean UI with solid backend
            architecture.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-[6px] border border-[#E5C07B]/50 bg-[#E5C07B]/10 px-4 py-2.5 font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#E5C07B] transition hover:bg-[#E5C07B] hover:text-[#0C0C0E]"
          >
            Discuss a project <ChevronRight size={14} />
          </a>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          {SERVICES.map((service) => {
            const isActive = service.id === activeId;
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                className={`w-full min-w-0 overflow-hidden rounded-[10px] border p-5 text-left transition ${
                  isActive
                    ? "border-[#E5C07B] bg-[#191714] shadow-[0_12px_32px_rgba(229,192,123,0.08)]"
                    : "border-[#27272A] bg-[#141417] hover:border-[#E5C07B]/40"
                }`}
              >
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <span
                      className={`mt-1 shrink-0 font-[family-name:var(--font-jetbrains-mono)] text-xs ${
                        isActive ? "text-[#E5C07B]" : "text-[#A1A1AA]"
                      }`}
                    >
                      {service.number}
                    </span>
                    <Icon
                      size={18}
                      className={`mt-1 shrink-0 ${isActive ? "text-[#E5C07B]" : "text-[#A1A1AA]"}`}
                    />
                    <h3 className="min-w-0 flex-1 whitespace-normal break-words font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#FAFAF9]">
                      {service.title}
                    </h3>
                  </div>
                  <ChevronRight
                    size={16}
                    className={`mt-1 shrink-0 transition-transform ${
                      isActive ? "rotate-90 text-[#E5C07B]" : "text-[#A1A1AA]"
                    }`}
                  />
                </div>

                <p className="mt-2 whitespace-normal break-words text-sm text-[#A1A1AA]">
                  {service.tagline}
                </p>

                {isActive && (
                  <div className="mt-4 border-t border-[#27272A] pt-4">
                    <ul className="grid gap-2 sm:grid-cols-1">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#E5C07B]"
                        >
                          <Check size={13} className="mt-0.5 shrink-0 text-[#98C379]" />
                          <span className="whitespace-normal break-words text-[#FAFAF9]/85">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

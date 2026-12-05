"use client";
import { useState } from "react";
import { Check, ChevronRight, Cpu, Database, Layout, Terminal } from "lucide-react";

type ServiceItem = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  icon: typeof Layout;
};

const SERVICES: ServiceItem[] = [
  {
    id: "fullstack",
    number: "01",
    title: "Full-Stack Web Systems",
    tagline: "End-to-end Next.js & TypeScript applications built for production.",
    description:
      "From authentication and role-based dashboards to real-time data pipelines, I architect complete web platforms that are fast, maintainable, and ready to scale.",
    deliverables: [
      "Next.js App Router & Server Actions",
      "Supabase / PostgreSQL data modeling",
      "Role-based auth & protected admin CMS",
    ],
    icon: Terminal,
  },
  {
    id: "uiux",
    number: "02",
    title: "UI/UX & Frontend Architecture",
    tagline: "High-converting interfaces with deliberate typography and motion.",
    description:
      "Clean, accessible, responsive component systems designed to make complex workflows feel effortless on desktop and mobile.",
    deliverables: [
      "Tailwind CSS design systems",
      "Interactive dashboards & data tables",
      "WCAG-conscious keyboard & focus states",
    ],
    icon: Layout,
  },
  {
    id: "database",
    number: "03",
    title: "Database & API Engineering",
    tagline: "Reliable schemas, row-level security, and clean API contracts.",
    description:
      "Structured relational databases with Prisma and PostgreSQL, automated migrations, and secure storage buckets for media-heavy apps.",
    deliverables: [
      "PostgreSQL schema & RLS policies",
      "Prisma ORM & type-safe queries",
      "REST / Server Action endpoints",
    ],
    icon: Database,
  },
  {
    id: "pos",
    number: "04",
    title: "POS & Business Automation",
    tagline: "Custom operational tools tailored to real-world workflows.",
    description:
      "Point-of-sale, inventory tracking, queueing, and reporting tools that replace manual spreadsheets and save hours every week.",
    deliverables: [
      "Inventory & order management",
      "Receipt & report generation",
      "Offline-resilient local-first patterns",
    ],
    icon: Cpu,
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
        <div className="lg:sticky lg:top-24">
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

        <div className="flex flex-col gap-3">
          {SERVICES.map((service) => {
            const isActive = service.id === activeId;
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                className={`w-full rounded-[10px] border p-5 text-left transition ${
                  isActive
                    ? "border-[#E5C07B] bg-[#191714] shadow-[0_12px_32px_rgba(229,192,123,0.08)]"
                    : "border-[#27272A] bg-[#141417] hover:border-[#E5C07B]/40"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-[family-name:var(--font-jetbrains-mono)] text-xs ${
                        isActive ? "text-[#E5C07B]" : "text-[#A1A1AA]"
                      }`}
                    >
                      {service.number}
                    </span>
                    <Icon
                      size={18}
                      className={isActive ? "text-[#E5C07B]" : "text-[#A1A1AA]"}
                    />
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#FAFAF9]">
                      {service.title}
                    </h3>
                  </div>
                  <ChevronRight
                    size={16}
                    className={`shrink-0 transition-transform ${
                      isActive ? "rotate-90 text-[#E5C07B]" : "text-[#A1A1AA]"
                    }`}
                  />
                </div>

                <p className="mt-2 text-sm text-[#A1A1AA]">{service.tagline}</p>

                {isActive && (
                  <div className="mt-4 border-t border-[#27272A] pt-4">
                    <p className="text-sm leading-relaxed text-[#FAFAF9]/90">
                      {service.description}
                    </p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#E5C07B]"
                        >
                          <Check size={13} className="shrink-0 text-[#98C379]" />
                          <span className="text-[#FAFAF9]/85">{item}</span>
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

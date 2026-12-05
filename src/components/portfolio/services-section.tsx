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
    title: "Full-Stack Web Development",
    tagline: "End-to-end Next.js, React & TypeScript applications built for production.",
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
    tagline: "Multi-desk service management, kiosk interfaces, and real-time inventory tracking.",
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
    tagline: "Normalized PostgreSQL schemas, Prisma ORM, Supabase Auth & Row-Level Security.",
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
    tagline: "Clean, high-converting dashboards, responsive interfaces, and interactive prototypes.",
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
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.14em] text-[#A78BFA]">
            WHAT I DO
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Engineering Solutions to{" "}
            <span className="bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#7C3AED] bg-clip-text text-transparent">
              Scale
            </span>{" "}
            Your Operations.
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#9CA3AF]">
            I turn manual workflows, spreadsheets, and fragmented tools into fast,
            automated full-stack web platforms built for daily reliability.
          </p>
          <a href="#contact" className="gold-button mt-6">
            Discuss a Project <ChevronRight size={15} />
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
                className={`w-full min-w-0 overflow-hidden rounded-[16px] border p-5 text-left transition ${
                  isActive
                    ? "border-[#A78BFA]/60 bg-gradient-to-br from-[#7C3AED] to-[#4F46E5] shadow-[0_14px_34px_-10px_rgba(124,58,237,0.6)]"
                    : "border-[rgba(139,92,246,0.18)] bg-[#13112B] hover:border-[#A78BFA]/45"
                }`}
              >
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <span
                      className={`mt-1 shrink-0 font-[family-name:var(--font-jetbrains-mono)] text-xs ${
                        isActive ? "text-[#C4B5FD]" : "text-[#A78BFA]"
                      }`}
                    >
                      {service.number}
                    </span>
                    <Icon
                      size={18}
                      className={`mt-1 shrink-0 ${isActive ? "text-white" : "text-[#A78BFA]"}`}
                    />
                    <h3 className="min-w-0 flex-1 whitespace-normal break-words font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                      {service.title}
                    </h3>
                  </div>
                  <ChevronRight
                    size={16}
                    className={`mt-1 shrink-0 transition-transform ${
                      isActive ? "rotate-90 text-white" : "text-[#9CA3AF]"
                    }`}
                  />
                </div>

                <p
                  className={`mt-2 whitespace-normal break-words text-sm ${
                    isActive ? "text-white/90" : "text-[#9CA3AF]"
                  }`}
                >
                  {service.tagline}
                </p>

                {isActive && (
                  <div className="mt-4 border-t border-white/20 pt-4">
                    <ul className="grid gap-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs text-white"
                        >
                          <Check size={13} className="mt-0.5 shrink-0 text-[#C4B5FD]" />
                          <span className="whitespace-normal break-words">{item}</span>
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

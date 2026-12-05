import { SparkleDoodle } from "@/components/portfolio/doodles";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand",
    description:
      "Analyze business workflows, user roles, and operational goals before writing code.",
  },
  {
    step: "02",
    title: "Architect",
    description:
      "Design relational PostgreSQL schemas, API routes, and system flows for data integrity.",
  },
  {
    step: "03",
    title: "Wireframe",
    description:
      "Map responsive screens, kiosk layouts, and user journeys so every flow feels intuitive.",
  },
  {
    step: "04",
    title: "UI Design",
    description:
      "Craft clean, accessible interfaces with modern typography and clear visual hierarchy.",
  },
  {
    step: "05",
    title: "Full-Stack Build",
    description:
      "Develop type-safe frontend and backend features with Next.js, TypeScript & Prisma.",
  },
  {
    step: "06",
    title: "Deploy & Support",
    description:
      "Launch on Vercel/cloud with CI/CD, security policies, and ongoing iteration.",
  },
];

export function ProcessGrid() {
  return (
    <section className="section-block" id="process">
      <div className="section-overline">
        <span>03 / ENGINEERING WORKFLOW</span>
        <span>FROM IDEA TO INTERFACE &amp; PRODUCTION</span>
      </div>

      <div className="section-title-row">
        <div className="flex items-center gap-3">
          <h2>
            From Idea to <em>Production.</em>
          </h2>
          <SparkleDoodle className="h-7 w-7 shrink-0" />
        </div>
        <p>
          A structured, transparent process
          <br />
          built for speed and reliability.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROCESS_STEPS.map((item) => (
          <article
            key={item.step}
            className="group relative overflow-hidden rounded-[16px] border border-[rgba(139,92,246,0.18)] bg-[rgba(22,19,54,0.72)] p-6 backdrop-blur-md transition hover:border-[#A78BFA]/60"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-2 font-[family-name:var(--font-jakarta)] text-5xl font-extrabold text-white/[0.06] transition group-hover:text-[#A78BFA]/20"
            >
              {item.step}
            </span>
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-medium tracking-widest text-[#A78BFA]">
              STEP {item.step}
            </span>
            <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

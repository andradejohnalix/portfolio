const PROCESS_STEPS = [
  {
    step: "01",
    title: "Requirements & Workflow Mapping",
    description:
      "Analyze operational bottlenecks, user roles, and edge cases using structured process flows before writing code.",
  },
  {
    step: "02",
    title: "Relational Schema & Architecture",
    description:
      "Model normalized PostgreSQL tables, entity relationships, RLS policies, and API contracts for data integrity.",
  },
  {
    step: "03",
    title: "Interface & Kiosk Prototyping",
    description:
      "Design high-contrast, intuitive layouts for admin dashboards, public portals, and self-service screens.",
  },
  {
    step: "04",
    title: "Full-Stack Type-Safe Build",
    description:
      "Develop modular components and server logic using Next.js, TypeScript, Prisma/Supabase, and Tailwind CSS.",
  },
  {
    step: "05",
    title: "Validation & Edge-Case Testing",
    description:
      "Test role permissions, concurrent data updates, responsive breakpoints, and zero-error TypeScript builds.",
  },
  {
    step: "06",
    title: "Production Deployment & Handover",
    description:
      "Deploy to Vercel with environment hardening, live cache revalidation, and documentation for smooth daily use.",
  },
];

export function ProcessGrid() {
  return (
    <section className="section-block" id="process">
      <div className="section-overline">
        <span>03 / ENGINEERING WORKFLOW</span>
        <span>FROM IDEA TO PRODUCTION</span>
      </div>

      <div className="section-title-row">
        <h2>
          From Idea to <em>Production.</em>
        </h2>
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
            className="group rounded-[10px] border border-[#27272A] bg-[#141417] p-6 transition hover:border-[#E5C07B]/60"
          >
            <div className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold tracking-widest text-[#E5C07B]">
                {item.step}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#27272A] transition group-hover:bg-[#98C379]" />
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#FAFAF9]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Scope",
    description:
      "Align on business goals, user workflows, constraints, and measurable outcomes before writing code.",
  },
  {
    step: "02",
    title: "System Architecture",
    description:
      "Design the relational database schema, auth boundaries, and API contracts for long-term maintainability.",
  },
  {
    step: "03",
    title: "UI/UX Wireframing",
    description:
      "Map key screens, responsive layouts, and interactive states so every flow feels clear and intentional.",
  },
  {
    step: "04",
    title: "Full-Stack Development",
    description:
      "Build modular frontend components and type-safe server actions with Next.js, TypeScript, and PostgreSQL.",
  },
  {
    step: "05",
    title: "Testing & Optimization",
    description:
      "Verify edge cases, accessibility, Core Web Vitals, and zero-error TypeScript & production builds.",
  },
  {
    step: "06",
    title: "Deployment & Support",
    description:
      "Ship to production with CI/CD, environment hardening, and ongoing iteration as your product grows.",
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

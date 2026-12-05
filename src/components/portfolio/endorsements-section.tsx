import { Quote } from "lucide-react";
import { SparkleDoodle } from "@/components/portfolio/doodles";

const ENDORSEMENTS = [
  {
    name: "Capstone Panel",
    role: "Information Systems Evaluation",
    quote:
      "ACES QTrack demonstrated strong relational database design, clear multi-desk routing logic, and an intuitive kiosk interface.",
    initials: "CP",
  },
  {
    name: "Operations Lead",
    role: "Local Retail & Inventory Client",
    quote:
      "Replaced our manual stock spreadsheets with a fast, reliable web dashboard that our staff learned in minutes.",
    initials: "OL",
  },
  {
    name: "Academic Mentor",
    role: "Full-Stack Systems Advising",
    quote:
      "Consistently delivers clean TypeScript architecture, thoughtful UI hierarchy, and production-ready deployments.",
    initials: "AM",
  },
];

export function EndorsementsSection() {
  return (
    <section className="section-block" id="endorsements">
      <div className="section-overline">
        <span>04 / SOCIAL PROOF</span>
        <span>WHAT MENTORS &amp; CLIENTS SAY</span>
      </div>

      <div className="section-title-row">
        <div className="flex items-center gap-3">
          <h2>
            What Mentors &amp; <em>Clients Say.</em>
          </h2>
          <SparkleDoodle className="h-7 w-7 shrink-0" />
        </div>
        <p>
          Feedback from capstone panelists,
          <br />
          mentors, and real-world collaborators.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {ENDORSEMENTS.map((item) => (
          <article
            key={item.name}
            className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-[rgba(139,92,246,0.18)] bg-gradient-to-b from-[rgba(22,19,54,0.78)] to-[#0B0A1F] p-6 backdrop-blur-md"
          >
            <div>
              <Quote size={20} className="text-[#A78BFA]/70" />
              <p className="mt-4 text-sm leading-relaxed text-[#E5E7EB]">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-[rgba(139,92,246,0.16)] pt-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#A78BFA]/45 bg-[#7C3AED]/25 font-[family-name:var(--font-jakarta)] text-xs font-bold text-[#C4B5FD]">
                {item.initials}
              </div>
              <div>
                <p className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-white">
                  {item.name}
                </p>
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#A5B4FC]">
                  {item.role}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

"use client";
import { Code2, Database, Layers } from "lucide-react";

type HeroPortraitProps = {
  avatarUrl: string | null;
  fullName: string;
  roleTitle: string;
  location: string;
};

export function HeroPortrait({ avatarUrl, fullName, roleTitle, location }: HeroPortraitProps) {
  const initials = fullName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative flex min-h-[460px] items-center justify-center overflow-hidden rounded-[12px] border border-[#27272A] bg-[#141417] p-6 sm:p-8">
      {/* Subtle Champagne Gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5C07B]/12 blur-[90px]"
      />
      {/* Architectural corner ticks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 rounded-[8px] border border-[#27272A]/70" />

      {/* Main portrait frame */}
      <div className="relative z-10 w-full max-w-[330px]">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[10px] border border-[#E5C07B]/35 bg-[#0C0C0E] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={`${fullName} — ${roleTitle}`}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#19191D] to-[#0C0C0E] p-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#E5C07B]/50 bg-[#E5C07B]/10 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#E5C07B]">
                {initials || "JA"}
              </div>
              <div>
                <p className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#FAFAF9]">
                  {fullName}
                </p>
                <p className="mt-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  {roleTitle}
                </p>
              </div>
            </div>
          )}

          {/* Bottom gradient caption */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C0C0E] via-[#0C0C0E]/75 to-transparent p-4 pt-10">
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.12em] text-[#E5C07B]">
              {roleTitle}
            </p>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">{location}</p>
          </div>
        </div>

        {/* Floating glass tech-stack badges */}
        <div className="absolute -left-3 top-6 hidden items-center gap-2 rounded-full border border-[#27272A] bg-[#141417]/85 px-3 py-1.5 text-xs text-[#FAFAF9] shadow-lg backdrop-blur-md sm:flex">
          <Layers size={13} className="text-[#E5C07B]" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px]">Next.js</span>
        </div>

        <div className="absolute -right-3 top-1/3 hidden items-center gap-2 rounded-full border border-[#27272A] bg-[#141417]/85 px-3 py-1.5 text-xs text-[#FAFAF9] shadow-lg backdrop-blur-md sm:flex">
          <Code2 size={13} className="text-[#E5C07B]" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px]">TypeScript</span>
        </div>

        <div className="absolute -left-2 bottom-16 hidden items-center gap-2 rounded-full border border-[#27272A] bg-[#141417]/85 px-3 py-1.5 text-xs text-[#FAFAF9] shadow-lg backdrop-blur-md sm:flex">
          <Database size={13} className="text-[#98C379]" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px]">PostgreSQL</span>
        </div>

        <div className="absolute -right-2 bottom-24 hidden items-center gap-2 rounded-full border border-[#27272A] bg-[#141417]/85 px-3 py-1.5 text-xs text-[#FAFAF9] shadow-lg backdrop-blur-md sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E5C07B]" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px]">Prisma</span>
        </div>
      </div>
    </div>
  );
}

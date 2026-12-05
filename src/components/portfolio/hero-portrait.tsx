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
    <div className="relative flex min-h-[460px] items-center justify-center overflow-hidden rounded-[20px] border border-[rgba(139,92,246,0.22)] bg-[rgba(22,19,54,0.72)] p-6 backdrop-blur-md sm:p-8">
      {/* Subtle radial purple ambient light orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C3AED]/25 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[14px] border border-[rgba(139,92,246,0.14)]"
      />

      {/* Main portrait frame */}
      <div className="relative z-10 w-full max-w-[330px]">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] border border-[rgba(167,139,250,0.35)] bg-[#0B0A1F] shadow-[0_24px_60px_rgba(11,10,31,0.85)]">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={`${fullName} — ${roleTitle}`}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#191442] to-[#0B0A1F] p-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#A78BFA]/50 bg-[#7C3AED]/20 font-[family-name:var(--font-jakarta)] text-2xl font-extrabold text-[#C4B5FD] shadow-[0_0_30px_rgba(124,58,237,0.4)]">
                {initials || "JA"}
              </div>
              <div>
                <p className="font-[family-name:var(--font-jakarta)] text-base font-bold text-white">
                  {fullName}
                </p>
                <p className="mt-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-wider text-[#A5B4FC]">
                  {roleTitle}
                </p>
              </div>
            </div>
          )}

          {/* Bottom gradient fade mask blending into #0B0A1F */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0A1F] via-[#0B0A1F]/80 to-transparent p-4 pt-14">
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.12em] text-[#A78BFA]">
              {roleTitle}
            </p>
            <p className="mt-0.5 text-xs text-[#9CA3AF]">{location}</p>
          </div>
        </div>

        {/* Floating glassmorphic tech badges */}
        <div className="absolute -left-3 top-6 hidden items-center gap-2 rounded-full border border-[rgba(167,139,250,0.35)] bg-[rgba(22,19,54,0.82)] px-3.5 py-1.5 text-xs text-white shadow-[0_8px_24px_rgba(124,58,237,0.28)] backdrop-blur-md sm:flex">
          <Layers size={13} className="text-[#A78BFA]" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px]">Next.js</span>
        </div>

        <div className="absolute -right-3 top-1/3 hidden items-center gap-2 rounded-full border border-[rgba(167,139,250,0.35)] bg-[rgba(22,19,54,0.82)] px-3.5 py-1.5 text-xs text-white shadow-[0_8px_24px_rgba(124,58,237,0.28)] backdrop-blur-md sm:flex">
          <Code2 size={13} className="text-[#C4B5FD]" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px]">TypeScript</span>
        </div>

        <div className="absolute -left-2 bottom-16 hidden items-center gap-2 rounded-full border border-[rgba(167,139,250,0.35)] bg-[rgba(22,19,54,0.82)] px-3.5 py-1.5 text-xs text-white shadow-[0_8px_24px_rgba(124,58,237,0.28)] backdrop-blur-md sm:flex">
          <Database size={13} className="text-[#98C379]" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px]">PostgreSQL</span>
        </div>

        <div className="absolute -right-2 bottom-24 hidden items-center gap-2 rounded-full border border-[rgba(167,139,250,0.35)] bg-[rgba(22,19,54,0.82)] px-3.5 py-1.5 text-xs text-white shadow-[0_8px_24px_rgba(124,58,237,0.28)] backdrop-blur-md sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px]">Prisma</span>
        </div>
      </div>
    </div>
  );
}

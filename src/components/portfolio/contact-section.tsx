"use client";
import { useState } from "react";
import { ArrowUpRight, Check, Code2, Copy, Mail, MapPin, Send } from "lucide-react";
import type { Profile } from "@/lib/profile";

const INQUIRY_SERVICES = [
  "Full-Stack Web App",
  "Queueing / POS System",
  "UI/UX Design",
  "Database & API",
  "System Redesign",
];

export function ContactSection({ profile }: { profile: Profile }) {
  const [selectedServices, setSelectedServices] = useState<string[]>([INQUIRY_SERVICES[0]]);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [emailCopied, setEmailCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const targetEmail = profile.email?.trim() || "";
  const initials = profile.full_name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  function toggleService(service: string) {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.length > 1
          ? prev.filter((item) => item !== service)
          : prev
        : [...prev, service]
    );
  }

  async function copyEmail() {
    if (!targetEmail) return;
    try {
      await navigator.clipboard.writeText(targetEmail);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.prompt("Copy this email address", targetEmail);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!targetEmail) return;
    const servicesLabel = selectedServices.join(", ");
    const subject = `[Portfolio Inquiry] ${servicesLabel}${name ? ` — ${name}` : ""}`;
    const body = [
      `Services: ${servicesLabel}`,
      name ? `Name: ${name}` : null,
      senderEmail ? `Reply-To: ${senderEmail}` : null,
      timeline ? `Timeline / Budget: ${timeline}` : null,
      "",
      message || "Hi! I'd like to discuss a project.",
    ]
      .filter(Boolean)
      .join("\n");

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      targetEmail
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <section className="section-block pb-16" id="contact">
      <div className="section-overline">
        <span>05 / {profile.available_for_work ? "OPEN TO OPPORTUNITIES" : "GET IN TOUCH"}</span>
        <span>{profile.location.toUpperCase()}</span>
      </div>

      <div className="mt-8 grid gap-6 rounded-[20px] border border-[rgba(139,92,246,0.2)] bg-[rgba(22,19,54,0.72)] p-6 backdrop-blur-md sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: Dynamic contact info */}
        <div className="flex flex-col justify-between gap-6">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-full border border-[#A78BFA]/50 bg-[#13112B]">
                {profile.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={profile.full_name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-[family-name:var(--font-jakarta)] text-sm font-bold text-[#C4B5FD]">
                    {initials || "JA"}
                  </div>
                )}
              </div>
              <div>
                <p className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-white">
                  {profile.full_name}
                </p>
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#A5B4FC]">
                  {profile.role_title}
                </p>
              </div>
            </div>

            <h2 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Let&apos;s Build Something{" "}
              <span className="bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#7C3AED] bg-clip-text text-transparent">
                Impactful
              </span>{" "}
              Together
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9CA3AF]">
              Tell me about what you&apos;re building. Whether it&apos;s a full-stack web
              application, a custom queueing/POS system, or a UI/UX overhaul, I&apos;d
              gladly help.
            </p>
          </div>

          <div className="space-y-3 font-[family-name:var(--font-jetbrains-mono)] text-xs">
            <div className="flex items-center gap-2.5 text-[#9CA3AF]">
              <MapPin size={14} className="text-[#A78BFA]" />
              <span>{profile.location}</span>
            </div>

            {targetEmail && (
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${targetEmail}`}
                  className="inline-flex items-center gap-2 text-white transition hover:text-[#C4B5FD]"
                >
                  <Mail size={14} className="text-[#A78BFA]" />
                  <span>{targetEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-full border border-[rgba(139,92,246,0.28)] bg-[#0B0A1F] px-2.5 py-1 text-[11px] text-[#A5B4FC] transition hover:border-[#A78BFA] hover:text-white"
                >
                  {emailCopied ? <Check size={12} className="text-[#98C379]" /> : <Copy size={12} />}
                  {emailCopied ? "Copied" : "Copy"}
                </button>
              </div>
            )}

            <div className="flex flex-wrap gap-4 pt-2">
              {profile.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#9CA3AF] transition hover:text-[#C4B5FD]"
                >
                  <Code2 size={14} /> GitHub <ArrowUpRight size={12} />
                </a>
              )}
              {profile.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#9CA3AF] transition hover:text-[#C4B5FD]"
                >
                  <Code2 size={14} /> LinkedIn <ArrowUpRight size={12} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Interactive multi-chip inquiry form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-[16px] border border-[rgba(139,92,246,0.2)] bg-[#0B0A1F]/85 p-5"
        >
          <div>
            <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-wider text-[#A5B4FC]">
              Select services (toggleable)
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {INQUIRY_SERVICES.map((service) => {
                const active = selectedServices.includes(service);
                return (
                  <button
                    key={service}
                    type="button"
                    onClick={() => toggleService(service)}
                    className={`rounded-full border px-3 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs transition ${
                      active
                        ? "border-[#A78BFA] bg-[#7C3AED]/25 text-white shadow-[0_0_16px_rgba(124,58,237,0.35)]"
                        : "border-[rgba(139,92,246,0.2)] bg-[#13112B] text-[#9CA3AF] hover:border-[#A78BFA]/50 hover:text-white"
                    }`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full rounded-[10px] border border-[rgba(139,92,246,0.2)] bg-[#13112B] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#A78BFA] focus:outline-none"
            />
            <input
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-[10px] border border-[rgba(139,92,246,0.2)] bg-[#13112B] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#A78BFA] focus:outline-none"
            />
          </div>

          <input
            type="text"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            placeholder="Project Timeline / Budget (optional)"
            className="w-full rounded-[10px] border border-[rgba(139,92,246,0.2)] bg-[#13112B] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#A78BFA] focus:outline-none"
          />

          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Project Details — goals, features, or questions..."
            className="w-full rounded-[10px] border border-[rgba(139,92,246,0.2)] bg-[#13112B] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#A78BFA] focus:outline-none"
          />

          <button
            type="submit"
            disabled={!targetEmail}
            className="gold-button w-full justify-center"
          >
            <Send size={14} />
            {submitted ? "Opening email composer..." : "Send Inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";
import { ArrowUpRight, Check, Code2, Copy, Mail, MapPin, Send } from "lucide-react";
import type { Profile } from "@/lib/profile";

const INQUIRY_SERVICES = [
  "Full-Stack Web App",
  "Custom System / POS",
  "UI/UX Redesign",
  "Freelance Consultation",
];

export function ContactSection({ profile }: { profile: Profile }) {
  const [selectedService, setSelectedService] = useState<string>(INQUIRY_SERVICES[0]);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [emailCopied, setEmailCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const targetEmail = profile.email?.trim() || "";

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
    const subject = `[Portfolio Inquiry] ${selectedService}${name ? ` — ${name}` : ""}`;
    const body = [
      `Service: ${selectedService}`,
      name ? `Name: ${name}` : null,
      senderEmail ? `Reply-To: ${senderEmail}` : null,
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
        <span>04 / {profile.available_for_work ? "OPEN TO OPPORTUNITIES" : "GET IN TOUCH"}</span>
        <span>{profile.location.toUpperCase()}</span>
      </div>

      <div className="mt-8 grid gap-8 rounded-[12px] border border-[#27272A] bg-gradient-to-br from-[#171612] via-[#141417] to-[#111114] p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: Dynamic contact info */}
        <div className="flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-[#FAFAF9] sm:text-4xl">
              Have a project <em className="not-italic text-[#E5C07B]">in mind?</em>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              Tell me about what you&apos;re building. Whether it&apos;s a full-stack web
              application, a custom POS/operations system, or a UI/UX overhaul, I&apos;d
              gladly help.
            </p>
          </div>

          <div className="space-y-3 font-[family-name:var(--font-jetbrains-mono)] text-xs">
            <div className="flex items-center gap-2.5 text-[#A1A1AA]">
              <MapPin size={14} className="text-[#E5C07B]" />
              <span>{profile.location}</span>
            </div>

            {targetEmail && (
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${targetEmail}`}
                  className="inline-flex items-center gap-2 text-[#FAFAF9] transition hover:text-[#E5C07B]"
                >
                  <Mail size={14} className="text-[#E5C07B]" />
                  <span>{targetEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded border border-[#27272A] bg-[#0C0C0E] px-2 py-1 text-[11px] text-[#A1A1AA] transition hover:border-[#E5C07B] hover:text-[#E5C07B]"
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
                  className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition hover:text-[#E5C07B]"
                >
                  <Code2 size={14} /> GitHub <ArrowUpRight size={12} />
                </a>
              )}
              {profile.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition hover:text-[#E5C07B]"
                >
                  <Code2 size={14} /> LinkedIn <ArrowUpRight size={12} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Interactive inquiry form */}
        <form onSubmit={handleSubmit} className="space-y-4 rounded-[10px] border border-[#27272A] bg-[#0C0C0E]/80 p-5">
          <div>
            <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-wider text-[#A1A1AA]">
              Select a service
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {INQUIRY_SERVICES.map((service) => {
                const active = selectedService === service;
                return (
                  <button
                    key={service}
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className={`rounded-full border px-3 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs transition ${
                      active
                        ? "border-[#E5C07B] bg-[#E5C07B]/15 text-[#E5C07B]"
                        : "border-[#27272A] bg-[#141417] text-[#A1A1AA] hover:border-[#E5C07B]/40 hover:text-[#FAFAF9]"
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
              placeholder="Your name"
              className="w-full rounded-[6px] border border-[#27272A] bg-[#141417] px-3 py-2.5 text-sm text-[#FAFAF9] placeholder-[#68686F] focus:border-[#E5C07B] focus:outline-none"
            />
            <input
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="Your email"
              className="w-full rounded-[6px] border border-[#27272A] bg-[#141417] px-3 py-2.5 text-sm text-[#FAFAF9] placeholder-[#68686F] focus:border-[#E5C07B] focus:outline-none"
            />
          </div>

          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Briefly describe your project, timeline, or goals..."
            className="w-full rounded-[6px] border border-[#27272A] bg-[#141417] px-3 py-2.5 text-sm text-[#FAFAF9] placeholder-[#68686F] focus:border-[#E5C07B] focus:outline-none"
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

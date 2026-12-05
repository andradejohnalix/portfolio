import "server-only";
import { unstable_cache } from "next/cache";
import { getPrisma } from "@/lib/prisma";
import { logDatabaseFallback } from "@/lib/database-error";

export type Profile = {
  id: number;
  full_name: string;
  role_title: string;
  hero_headline_prefix: string;
  hero_headline_highlight: string;
  hero_bio: string;
  avatar_badge_text: string;
  location: string;
  available_for_work: boolean;
  avatar_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  email: string | null;
  updated_at: string;
};

export const defaultProfile: Profile = {
  id: 1,
  full_name: "John Alix Andrade",
  role_title: "Full-Stack Web Developer",
  hero_headline_prefix: "Building Practical Systems That",
  hero_headline_highlight: "Scale & Perform.",
  hero_bio:
    "I'm John Alix Andrade, a Full-Stack Web Developer and Information Systems student based in the Davao Region. I architect end-to-end web applications—from relational PostgreSQL databases and role-based workflows to clean, responsive interfaces.",
  avatar_badge_text: "Available for Projects",
  location: "Davao Region, Philippines",
  available_for_work: true,
  avatar_url: null,
  github_url: "https://github.com/andradejohnalix",
  linkedin_url: null,
  email: "andradejohnalix@gmail.com",
  updated_at: "2026-01-01T00:00:00.000Z",
};

export const getProfile = unstable_cache(
  async (): Promise<Profile> => {
    const prisma = getPrisma();
    if (!prisma) return defaultProfile;
    try {
      const profile = await prisma.profile.findUnique({ where: { id: 1 } });
      return profile ? { ...defaultProfile, ...profile, updated_at: profile.updated_at.toISOString() } : defaultProfile;
    } catch (error) {
      logDatabaseFallback("Could not load the portfolio profile from the database", error);
      return defaultProfile;
    }
  },
  ["portfolio-profile"],
  { revalidate: 60, tags: ["portfolio", "profile"] }
);

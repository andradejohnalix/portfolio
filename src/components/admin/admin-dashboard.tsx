"use client";
import { useState } from "react";
import { AdminWorkspace } from "@/components/admin/admin-workspace";
import { ProfileIdentity } from "@/components/admin/profile-identity";
import type { Project } from "@/lib/projects";
import type { Profile } from "@/lib/profile";

export function AdminDashboard({ initialProjects, profile }: { initialProjects: Project[]; profile: Profile }) {
  const [tab, setTab] = useState<"projects" | "profile">("projects");
  return <>
    <div className="admin-tabs" role="tablist" aria-label="Admin workspace">
      <button role="tab" aria-selected={tab === "projects"} className={tab === "projects" ? "active" : ""} onClick={() => setTab("projects")}>01 / Projects studio</button>
      <button role="tab" aria-selected={tab === "profile"} className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}>02 / Profile & identity</button>
    </div>
    {tab === "projects" ? <AdminWorkspace initialProjects={initialProjects}/> : <ProfileIdentity initialProfile={profile}/>}
  </>;
}

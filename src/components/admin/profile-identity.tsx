"use client";
import { useRef, useState, useTransition } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { Check, ImagePlus, LoaderCircle, Save, UploadCloud } from "lucide-react";
import { saveProfile } from "@/app/actions/profile";
import type { Profile } from "@/lib/profile";
import { OperationOverlay } from "@/components/admin/operation-overlay";

export function ProfileIdentity({ initialProfile }: { initialProfile: Profile }) {
  const [profile, setProfile] = useState(initialProfile);
  const [busy, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [operation, setOperation] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function upload(file: File | undefined) {
    if (!file) return;
    if (!file.type.match(/^image\/(png|jpeg|webp)$/) || file.size > 5 * 1024 * 1024) {
      setMessage("Choose a PNG, JPG, or WebP image up to 5 MB.");
      return;
    }
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      setMessage("Configure Supabase before uploading an avatar.");
      return;
    }
    setUploading(true);
    setOperation(true);
    setMessage("");
    try {
      const supabase = createBrowserClient(url, key);
      const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
      const { error } = await supabase.storage.from("avatars").upload(path, file, {
        cacheControl: "3600", upsert: false, contentType: file.type,
      });
      if (error) throw error;
      const publicUrl = supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl;
      setProfile((current) => ({ ...current, avatar_url: `${publicUrl}?v=${encodeURIComponent(path)}` }));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Avatar upload failed.");
    } finally {
      setUploading(false);
      setOperation(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    form.set("avatar_url", profile.avatar_url ?? "");
    form.set("available_for_work", profile.available_for_work ? "on" : "");
    setOperation(true);
    startTransition(async () => {
      try {
        const result = await saveProfile(form);
        if (result.success === false) {
          setMessage(result.error ?? "Could not save profile.");
          setOperation(false);
          return;
        }
        setMessage("Profile saved and public portfolio refreshed.");
      } catch (error) {
        setMessage(error instanceof Error ? error.message : "Could not save profile.");
      } finally {
        setOperation(false);
      }
    });
  }

  return <><form className="profile-editor panel" onSubmit={submit}>
    <div className="admin-form-title">
      <div><span className="micro-label">PROFILE & IDENTITY</span><h2>Make it yours</h2></div>
      <span className="admin-online"><i/> PUBLIC PROFILE</span>
    </div>
    <div className="identity-avatar-row">
      <div className="identity-avatar">{profile.avatar_url ? <img src={profile.avatar_url} alt="Profile avatar preview"/> : <ImagePlus size={24}/>}</div>
      <div><strong>Profile photo</strong><span>Shown beside your name and role. PNG, JPG, or WebP · 5 MB max.</span><button type="button" className="avatar-upload-button" onClick={() => fileRef.current?.click()}>{uploading ? <LoaderCircle className="spin" size={14}/> : <UploadCloud size={14}/>} {uploading ? "Uploading…" : "Upload avatar"}</button><input ref={fileRef} hidden type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => void upload(event.target.files?.[0])}/></div>
    </div>
    <div className="admin-fields profile-fields">
      <label>FULL NAME<input name="full_name" required value={profile.full_name} onChange={(event) => setProfile({ ...profile, full_name: event.target.value })}/></label>
      <label>ROLE TITLE<input name="role_title" required value={profile.role_title} onChange={(event) => setProfile({ ...profile, role_title: event.target.value })}/></label>
      <label className="field-full">HERO BIO<textarea name="hero_bio" required rows={4} value={profile.hero_bio} onChange={(event) => setProfile({ ...profile, hero_bio: event.target.value })}/></label>
      <label>LOCATION<input name="location" required value={profile.location} onChange={(event) => setProfile({ ...profile, location: event.target.value })}/></label>
      <label>CONTACT EMAIL<input name="email" type="email" value={profile.email ?? ""} placeholder="hello@example.com" onChange={(event) => setProfile({ ...profile, email: event.target.value || null })}/></label>
      <label>GITHUB URL<input name="github_url" type="url" value={profile.github_url ?? ""} placeholder="https://github.com/…" onChange={(event) => setProfile({ ...profile, github_url: event.target.value || null })}/></label>
      <label>LINKEDIN URL<input name="linkedin_url" type="url" value={profile.linkedin_url ?? ""} placeholder="https://linkedin.com/in/…" onChange={(event) => setProfile({ ...profile, linkedin_url: event.target.value || null })}/></label>
    </div>
    <label className="featured-toggle identity-availability"><input type="checkbox" checked={profile.available_for_work} onChange={(event) => setProfile({ ...profile, available_for_work: event.target.checked })}/><span><strong>Available for work</strong><small>Show the availability indicator on the public portfolio.</small></span></label>
    {message && <p className="admin-message" role="status">{message}</p>}
    <div className="admin-form-actions"><button className="gold-button" disabled={busy || uploading}><Save size={15}/>{busy ? "Saving…" : "Save profile"}</button><span className="preview-footnote"><Check size={14}/> Changes revalidate the homepage immediately.</span></div>
  </form>{operation && <OperationOverlay label={uploading ? "Uploading profile photo…" : "Saving profile changes…"}/>}</>;
}

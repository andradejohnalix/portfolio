"use client";
import { useRef, useState, useTransition } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { Check, LoaderCircle, Save, UploadCloud } from "lucide-react";
import { saveProfile } from "@/app/actions/profile";
import { OperationOverlay } from "@/components/admin/operation-overlay";
import { HeroPortrait } from "@/components/portfolio/hero-portrait";
import type { Profile } from "@/lib/profile";

export function ProfileIdentity({ initialProfile }: { initialProfile: Profile }) {
  const [profile, setProfile] = useState(initialProfile);
  const [busy, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [message, setMessage] = useState("");
  const [operation, setOperation] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function upload(file: File | undefined) {
    if (!file) return;
    if (!file.type.match(/^image\/(png|jpeg|webp)$/) || file.size > 3 * 1024 * 1024) {
      setMessage("Choose a PNG, JPG, or WebP image up to 3 MB.");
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
      const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
      const path = `hero-portrait.${ext}`;
      const { error } = await supabase.storage.from("avatars").upload(path, file, {
        cacheControl: "3600",
        upsert: true,
        contentType: file.type,
      });
      if (error) throw error;
      const publicUrl = supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl;
      setProfile((current) => ({ ...current, avatar_url: `${publicUrl}?v=${Date.now()}` }));
      setMessage("Portrait uploaded. Click Save profile to publish it.");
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

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <form className="profile-editor panel" onSubmit={submit}>
          <div className="admin-form-title">
            <div>
              <span className="micro-label">HERO & PROFILE CUSTOMIZER</span>
              <h2>Make it yours</h2>
            </div>
            <span className="admin-online">
              <i /> PUBLIC PROFILE
            </span>
          </div>

          {/* Drag-and-drop portrait uploader */}
          <div className="mt-5">
            <span className="field-label">HERO PORTRAIT PICTURE</span>
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                void upload(e.dataTransfer.files?.[0]);
              }}
              className={`upload-zone ${dragActive ? "border-[#E5C07B] bg-[#1c1913]" : ""}`}
            >
              {uploading ? <LoaderCircle className="spin" size={20} /> : <UploadCloud size={20} />}
              <strong>{uploading ? "Uploading portrait…" : "Drag & drop or click to upload portrait"}</strong>
              <small>PNG, JPG, or WEBP · Up to 3 MB · Saved to avatars/hero-portrait</small>
            </div>
            <input
              ref={fileRef}
              hidden
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => void upload(event.target.files?.[0])}
            />
          </div>

          <div className="admin-fields profile-fields">
            <label>
              FULL NAME
              <input
                name="full_name"
                required
                value={profile.full_name}
                onChange={(event) => setProfile({ ...profile, full_name: event.target.value })}
              />
            </label>
            <label>
              ROLE TITLE
              <input
                name="role_title"
                required
                value={profile.role_title}
                onChange={(event) => setProfile({ ...profile, role_title: event.target.value })}
              />
            </label>
            <label>
              HERO HEADLINE PREFIX
              <input
                name="hero_headline_prefix"
                required
                value={profile.hero_headline_prefix}
                onChange={(event) =>
                  setProfile({ ...profile, hero_headline_prefix: event.target.value })
                }
              />
            </label>
            <label>
              HERO HEADLINE HIGHLIGHT (GOLD)
              <input
                name="hero_headline_highlight"
                required
                value={profile.hero_headline_highlight}
                onChange={(event) =>
                  setProfile({ ...profile, hero_headline_highlight: event.target.value })
                }
              />
            </label>
            <label className="field-full">
              HERO BIO
              <textarea
                name="hero_bio"
                required
                rows={3}
                value={profile.hero_bio}
                onChange={(event) => setProfile({ ...profile, hero_bio: event.target.value })}
              />
            </label>
            <label>
              AVAILABILITY BADGE TEXT
              <input
                name="avatar_badge_text"
                required
                value={profile.avatar_badge_text}
                onChange={(event) =>
                  setProfile({ ...profile, avatar_badge_text: event.target.value })
                }
              />
            </label>
            <label>
              LOCATION
              <input
                name="location"
                required
                value={profile.location}
                onChange={(event) => setProfile({ ...profile, location: event.target.value })}
              />
            </label>
            <label>
              CONTACT EMAIL
              <input
                name="email"
                type="email"
                value={profile.email ?? ""}
                placeholder="hello@example.com"
                onChange={(event) =>
                  setProfile({ ...profile, email: event.target.value || null })
                }
              />
            </label>
            <label>
              GITHUB URL
              <input
                name="github_url"
                type="url"
                value={profile.github_url ?? ""}
                placeholder="https://github.com/…"
                onChange={(event) =>
                  setProfile({ ...profile, github_url: event.target.value || null })
                }
              />
            </label>
            <label className="field-full">
              LINKEDIN URL
              <input
                name="linkedin_url"
                type="url"
                value={profile.linkedin_url ?? ""}
                placeholder="https://linkedin.com/in/…"
                onChange={(event) =>
                  setProfile({ ...profile, linkedin_url: event.target.value || null })
                }
              />
            </label>
          </div>

          <label className="featured-toggle identity-availability">
            <input
              type="checkbox"
              checked={profile.available_for_work}
              onChange={(event) =>
                setProfile({ ...profile, available_for_work: event.target.checked })
              }
            />
            <span>
              <strong>Available for projects</strong>
              <small>Show the live Sage Green availability indicator on the public portfolio.</small>
            </span>
          </label>

          {message && (
            <p className="admin-message" role="status">
              {message}
            </p>
          )}

          <div className="admin-form-actions">
            <button className="gold-button" disabled={busy || uploading}>
              <Save size={15} />
              {busy ? "Saving…" : "Save profile"}
            </button>
            <span className="preview-footnote">
              <Check size={14} /> Changes revalidate the homepage immediately.
            </span>
          </div>
        </form>

        {/* Live Hero Portrait Frame Preview */}
        <div className="admin-preview">
          <div className="preview-heading">
            <span>HERO FRAME LIVE PREVIEW</span>
            <span>
              <i /> {profile.available_for_work ? profile.avatar_badge_text.toUpperCase() : "HIDDEN"}
            </span>
          </div>
          <HeroPortrait
            avatarUrl={profile.avatar_url}
            fullName={profile.full_name}
            roleTitle={profile.role_title}
            location={profile.location}
          />
        </div>
      </div>

      {operation && (
        <OperationOverlay
          label={uploading ? "Uploading hero portrait…" : "Saving profile changes…"}
        />
      )}
    </>
  );
}

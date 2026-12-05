"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { LoaderCircle } from "lucide-react";

export function GoogleLoginButton() {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleGoogleLogin() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;

    setLoading(true);
    setErrorMsg("");
    const supabase = createBrowserClient(url, key);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        queryParams: {
          prompt: "select_account",
        },
      },
    });

    if (error) {
      setLoading(false);
      setErrorMsg(
        error.message.includes("not enabled")
          ? "Google login is not enabled in Supabase yet. Enable it in Supabase Dashboard → Authentication → Providers → Google, or sign in with email & password below."
          : error.message
      );
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={loading}
        className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[rgba(167,139,250,0.35)] bg-[#13112B] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#A78BFA] hover:bg-[#1E1B4B] disabled:opacity-60"
      >
        {loading ? (
          <LoaderCircle size={16} className="spin" />
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
            <path
              fill="#EA4335"
              d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
            />
          </svg>
        )}
        {loading ? "Connecting to Google…" : "Continue with Google (Gmail)"}
      </button>
      {errorMsg && (
        <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed text-amber-200">
          {errorMsg}
        </p>
      )}
    </div>
  );
}

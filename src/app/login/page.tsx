import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { signIn } from "@/app/actions/auth";
import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { LoginSubmit } from "@/components/auth/login-submit";

export const instant = false;

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams; const error = params.error;
  const message = error === "unauthorized" ? "This account is not authorized for the owner workspace." : error === "invalid" ? "Email or password did not match." : error === "unverified" ? "Verify your email address before signing in." : error === "setup" ? "Add the Supabase settings in .env.local and run the SQL setup before signing in." : "Sign in with your verified Gmail or owner account.";
  return <main className="login-page"><Link className="login-back" href="/"><ArrowLeft size={15}/> Back to portfolio</Link><section className="login-card panel"><div className="login-icon"><LockKeyhole size={20}/></div><span className="micro-label">OWNER ACCESS / PRIVATE</span><h1>Welcome<br/><em>back.</em></h1><p>{message}</p><div className="mb-4"><GoogleLoginButton/></div><div className="my-4 flex items-center gap-3 text-[11px] font-[family-name:var(--font-jetbrains-mono)] text-[#6B7280]"><span className="h-px flex-1 bg-[rgba(139,92,246,0.2)]"/>OR<span className="h-px flex-1 bg-[rgba(139,92,246,0.2)]"/></div><form action={signIn}><label>OWNER EMAIL<input type="email" name="email" autoComplete="email" required placeholder="andradejohnalix@gmail.com"/></label><label>PASSWORD<input type="password" name="password" autoComplete="current-password" required placeholder="Your password"/></label><LoginSubmit/></form><div className="login-footnote">ACCESS RESTRICTED TO THE VERIFIED OWNER EMAIL</div></section><span className="login-copyright">© {2026} JOHN ALIX ANDRADE</span></main>;
}

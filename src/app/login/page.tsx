import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { signIn } from "@/app/actions/auth";

export const instant = false;

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams; const error = params.error;
  const message = error === "unauthorized" ? "This account is not authorized for the owner workspace." : error === "invalid" ? "Email or password did not match." : error === "unverified" ? "Verify your email address before signing in." : error === "setup" ? "Add the Supabase settings in .env.local and run the SQL setup before signing in." : "Sign in with your verified owner account.";
  return <main className="login-page"><Link className="login-back" href="/"><ArrowLeft size={15}/> Back to portfolio</Link><section className="login-card panel"><div className="login-icon"><LockKeyhole size={20}/></div><span className="micro-label">OWNER ACCESS / PRIVATE</span><h1>Welcome<br/><em>back.</em></h1><p>{message}</p><form action={signIn}><label>OWNER EMAIL<input type="email" name="email" autoComplete="email" required placeholder="you@example.com"/></label><label>PASSWORD<input type="password" name="password" autoComplete="current-password" required placeholder="Your password"/></label><button className="gold-button">Sign in <ArrowLeft className="arrow-login" size={15}/></button></form><div className="login-footnote">ACCESS RESTRICTED TO THE VERIFIED OWNER EMAIL</div></section><span className="login-copyright">© {2026} JOHN ALIX ANDRADE</span></main>;
}

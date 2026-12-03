"use client";
import { useFormStatus } from "react-dom";
import { ArrowLeft, LoaderCircle } from "lucide-react";

export function LoginSubmit() {
  const { pending } = useFormStatus();
  return (
    <button className="gold-button" disabled={pending}>
      {pending ? <LoaderCircle className="spin" size={16}/> : null}
      {pending ? "Signing in…" : "Sign in"}
      {!pending && <ArrowLeft className="arrow-login" size={15}/>}
    </button>
  );
}

"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Command, Copy, Search, X } from "lucide-react";

export function CommandPalette({ email, github }: { email: string; github: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false); const [query, setQuery] = useState(""); const [selected, setSelected] = useState(0);
  const actions = [
    { label: "Jump to projects", hint: "Section", run: () => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to stack", hint: "Section", run: () => document.querySelector("#stack")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to about", hint: "Section", run: () => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to contact", hint: "Section", run: () => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }) },
    ...(email ? [{ label: "Copy email address", hint: "Copy", run: () => navigator.clipboard.writeText(email) }] : []),
    ...(github ? [{ label: "Open GitHub profile", hint: "External", run: () => window.open(github, "_blank", "noopener,noreferrer") }] : []),
    { label: "Open owner admin", hint: "Private", run: () => router.push("/admin") },
  ];
  const filtered = actions.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setOpen((v) => !v); } if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { if (!open) return; const onKey = (event: KeyboardEvent) => { if (event.key === "ArrowDown") { event.preventDefault(); setSelected((v) => (v + 1) % Math.max(filtered.length, 1)); } if (event.key === "ArrowUp") { event.preventDefault(); setSelected((v) => (v - 1 + filtered.length) % Math.max(filtered.length, 1)); } if (event.key === "Enter" && filtered[selected]) { event.preventDefault(); filtered[selected].run(); setOpen(false); } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [open, filtered, selected]);
  return <>
    <button className="palette-trigger" onClick={() => setOpen(true)} aria-label="Open command palette"><Command size={14}/><span>Quick actions</span><kbd>⌘ K</kbd></button>
    {open && <div className="palette-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><section className="palette" role="dialog" aria-modal="true" aria-label="Command palette"><div className="palette-search"><Search size={17}/><input autoFocus placeholder="Search sections and actions…" value={query} onChange={(event) => { setQuery(event.target.value); setSelected(0); }}/><button onClick={() => setOpen(false)} aria-label="Close"><X size={17}/></button></div><div className="palette-caption">SUGGESTED ACTIONS</div><div className="palette-results">{filtered.map((item, index) => <button key={item.label} className={index === selected ? "palette-item selected" : "palette-item"} onMouseEnter={() => setSelected(index)} onClick={() => { item.run(); setOpen(false); }}>{item.hint === "Copy" ? <Copy size={15}/> : <ArrowUpRight size={15}/>}<span>{item.label}</span><small>{item.hint}</small></button>)}{filtered.length === 0 && <p className="palette-empty">No matching actions.</p>}</div><div className="palette-footer"><span>↑↓ to navigate</span><span>↵ to select</span><span>esc to close</span></div></section></div>}
  </>;
}

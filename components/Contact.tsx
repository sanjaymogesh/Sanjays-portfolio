"use client";
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { person } from "@/lib/data";
import { Head, Reveal } from "./Sections";
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT; // e.g. a Formspree URL
const CONTACT_EMAIL = "sanjaymogesh@gmail.com";
export default function Contact() {
  const [err, setErr] = useState<Record<string,string>>({}); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget); const v = Object.fromEntries(f) as Record<string,string>; const x: Record<string,string> = {};
    if (!v.name?.trim()) x.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email ?? "")) x.email = "Enter a valid email address.";
    if ((v.message ?? "").trim().length < 10) x.message = "Message should be at least 10 characters.";
    setErr(x); setMsg(""); if (Object.keys(x).length) return;
    if (!ENDPOINT) return setMsg("Not sent: no backend is connected yet. Set NEXT_PUBLIC_FORM_ENDPOINT (e.g. Formspree) or add an API route. Meanwhile, please use the email link.");
    try { const r = await fetch(ENDPOINT, { method:"POST", headers:{ "Content-Type":"application/json", Accept:"application/json" }, body:JSON.stringify(v) });
      setMsg(r.ok ? "Message sent. Thank you!" : "Sending failed. Please email me directly."); if (r.ok) e.currentTarget.reset();
    } catch { setMsg("Network error. Please email me directly."); }
  }
  const field = "w-full border-b border-ink bg-transparent py-3 outline-none focus:border-accent";
  return <section id="contact" className="mx-auto max-w-7xl px-5 py-24 md:px-10"><Head n="06 / CONTACT" title={"LET’S BUILD\nSOMETHING USEFUL."} />
    <div className="grid gap-12 md:grid-cols-2">
      <Reveal><p className="max-w-md text-neutral-600">Interested in software development, intelligent applications, or new opportunities? Let’s connect.</p>
        <ul className="mt-8 space-y-4 font-head">
          <li className="flex gap-3"><Mail size={18}/><a className="hover:text-accent" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
          <li className="flex gap-3"><Phone size={18}/><a className="hover:text-accent" href={`tel:${person.phone}`}>{person.phone}</a></li>
          <li className="flex gap-3"><MapPin size={18}/>{person.location}</li></ul>
        <p className="label mt-6 flex gap-5">{person.github ? <a href={person.github} className="hover:text-accent">GitHub ↗</a> : <span className="text-neutral-400">GitHub: add URL</span>}
          {person.linkedin ? <a href={person.linkedin} className="hover:text-accent">LinkedIn ↗</a> : <span className="text-neutral-400">LinkedIn: add URL</span>}</p></Reveal>
      <form onSubmit={submit} noValidate className="space-y-6" aria-label="Contact form">
        {(["name","email"] as const).map(k => <div key={k}><label className="label" htmlFor={k}>{k}</label><input id={k} name={k} type={k==="email"?"email":"text"} className={field} aria-invalid={!!err[k]} />{err[k] && <p role="alert" className="mt-1 text-sm text-red-600">{err[k]}</p>}</div>)}
        <div><label className="label" htmlFor="message">message</label><textarea id="message" name="message" rows={4} className={field} aria-invalid={!!err.message} />{err.message && <p role="alert" className="mt-1 text-sm text-red-600">{err.message}</p>}</div>
        <button className="label bg-ink px-8 py-4 text-paper transition hover:bg-accent">Send message ↗</button>
        {msg && <p role="status" className="text-sm text-neutral-700">{msg}</p>}</form></div></section>;
}

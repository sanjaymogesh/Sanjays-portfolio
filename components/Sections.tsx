"use client";
import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin } from "lucide-react";
import { profile, skills, internship, certs, education, person } from "@/lib/data";
export function Reveal({ children, className="" }:{ children:React.ReactNode; className?:string }) {
  return <motion.div className={className} initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:"-60px" }} transition={{ duration:.6 }}>{children}</motion.div>;
}
export function Head({ n, title }:{ n:string; title:string }) {
  return <Reveal className="mb-12 border-t border-ink pt-4"><p className="label text-accent">{n}</p>
    <h2 className="mt-6 whitespace-pre-line font-head text-[clamp(2rem,5vw,4.2rem)] font-bold leading-[1.02] tracking-tight">{title}</h2></Reveal>;
}
const wrap = "mx-auto max-w-7xl px-5 py-24 md:px-10";
export function About() {
  return <section id="about" className={wrap}><Head n="01 / ABOUT" title={"CURIOUS ABOUT TECHNOLOGY.\nFOCUSED ON BUILDING."} />
    <div className="grid gap-12 md:grid-cols-2">
      <Reveal className="space-y-5 text-neutral-700"><p>I’m interested in software development, AI/ML, application development, and IoT — especially where they meet to solve everyday problems.</p>
        <p>I enjoy taking an idea from a rough problem statement to a working application, learning new tools along the way.</p></Reveal>
      <Reveal><dl className="divide-y divide-line border-y border-line">{profile.map(([k,v]) => <div key={k} className="flex justify-between gap-6 py-4"><dt className="label text-neutral-500">{k}</dt><dd className="text-right font-head font-medium">{v}</dd></div>)}</dl></Reveal></div></section>;
}
export function Skills() {
  return <section id="skills" className={wrap}><Head n="02 / TOOLKIT" title="TOOLS I WORK WITH." />
    <div className="divide-y divide-line border-y border-line">{skills.map((g,i) =>
      <Reveal key={g.label} className="grid gap-4 py-6 md:grid-cols-[1fr_2fr]"><p className="label text-neutral-500">{String(i+1).padStart(2,"0")} — {g.label}</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">{g.items.map(s => <li key={s} className="font-head text-2xl font-medium transition hover:text-accent">{s}</li>)}</ul></Reveal>)}</div></section>;
}
export function Experience() {
  return <section id="experience" className={wrap}><Head n="04 / EXPERIENCE" title="INTERNSHIP." />
    <Reveal className="grid gap-6 border-l-2 border-accent pl-6 md:grid-cols-[1fr_2fr]">
      <p className="label text-neutral-500">{internship.dates}</p>
      <div><h3 className="font-head text-2xl font-bold">{internship.role}</h3><p className="text-accent">{internship.company}</p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-neutral-500">{internship.points.map((p,i) => <li key={i}>{p}</li>)}</ul></div></Reveal></section>;
}
export function Certs() {
  return <section id="certifications" className={wrap}><Head n="05 / CERTIFICATIONS" title="CERTIFICATIONS." />
    <div className="divide-y divide-line border-y border-line">{certs.map(c =>
      <Reveal key={c.course+c.issuer} className="grid items-baseline gap-2 py-5 md:grid-cols-[1fr_2fr_1fr]">
        <p className="label text-neutral-500">{c.cat}</p><p className="font-head text-xl font-medium">{c.issuer} — {c.course}</p>
        {c.link ? <a href={c.link} className="label text-accent md:text-right">Credential ↗</a> : <span className="label text-neutral-400 md:text-right">Link: add in data.ts</span>}</Reveal>)}</div></section>;
}
export function Education() {
  const e = education;
  return <section id="education" className={wrap}><Head n="EDUCATION" title="EDUCATION." />
    <Reveal className="grid items-end gap-8 md:grid-cols-[1fr_1.5fr]">
      <p className="font-head text-[clamp(3.5rem,10vw,8rem)] font-bold leading-none tracking-tighter">{e.from}<span className="text-accent">–</span>{e.to}</p>
      <div className="border-t border-ink pt-4"><h3 className="font-head text-2xl font-bold">{e.school.toUpperCase()}</h3><p className="text-neutral-600">{e.degree}</p><p className="label mt-3">CGPA: {e.cgpa}</p></div></Reveal></section>;
}
export function Footer() {
  return <footer className="border-t border-ink"><div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10">
    <div><p className="font-head font-bold">SANJAY V. / SOFTWARE DEVELOPER</p><p className="text-sm text-neutral-500">Built with curiosity. Designed with purpose.</p></div>
    <div className="flex items-center gap-5">
      {person.github ? <a href={person.github} aria-label="GitHub"><Github size={18}/></a> : <span title="Add GitHub URL in lib/data.ts" className="text-neutral-400"><Github size={18}/></span>}
      {person.linkedin ? <a href={person.linkedin} aria-label="LinkedIn"><Linkedin size={18}/></a> : <span title="Add LinkedIn URL in lib/data.ts" className="text-neutral-400"><Linkedin size={18}/></span>}
      <span className="label text-neutral-500">© {new Date().getFullYear()}</span>
      <a href="#top" className="label inline-flex items-center gap-1 hover:text-accent">Back to top <ArrowUp size={14}/></a></div></div></footer>;
}

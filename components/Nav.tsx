"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, person } from "@/lib/data";
export default function Nav() {
  const [active, setActive] = useState(""); const [open, setOpen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin:"-45% 0px -50% 0px" });
    nav.forEach(id => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        <a href="#top" className="font-head font-bold tracking-tight">SANJAY V.</a>
        <span className="label hidden text-accent xl:block">● {person.status}</span>
        <nav aria-label="Primary" className="hidden gap-7 md:flex">
          {nav.map(id => <a key={id} href={`#${id}`} aria-current={active===id} className={`label relative py-1 ${active===id?"text-accent":"hover:text-accent"}`}>{id}
            {active===id && <span className="absolute -bottom-0.5 left-0 h-px w-full bg-accent" />}</a>)}
        </nav>
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="flex flex-col gap-4 border-t border-line px-5 py-5 md:hidden">
        <span className="label text-accent">● {person.status}</span>
        {nav.map(id => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="label">{id}</a>)}</nav>}
    </header>);
}

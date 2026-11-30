"use client";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
const lines = ["I BUILD DIGITAL","SOLUTIONS THAT","SOLVE REAL PROBLEMS."];
export default function Hero() {
  return (
    <section id="top" className="mx-auto grid min-h-[calc(100vh-64px)] max-w-7xl items-center gap-10 px-5 py-14 md:px-10 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <p className="label mb-6 text-neutral-500">Software Developer · Information Technology</p>
        <h1 className="font-head text-[clamp(2.2rem,6.2vw,5.6rem)] font-bold leading-[0.98] tracking-tight">
          {lines.map((l, i) => <span key={l} className="block overflow-hidden">
            <motion.span className={`block ${i===2?"text-accent":""}`} initial={{ y:"110%" }} animate={{ y:0 }} transition={{ duration:.8, delay:i*.12, ease:[.2,.8,.2,1] }}>{l}</motion.span></span>)}
        </h1>
        <p className="mt-8 max-w-xl text-neutral-600">I’m Sanjay V, an Information Technology student interested in full-stack development, intelligent applications, and connected systems. I enjoy turning practical problems into useful software.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="label inline-flex items-center gap-2 bg-ink px-6 py-4 text-paper transition hover:bg-accent">Explore my work <ArrowRight size={14}/></a>
          <a href="#contact" className="label inline-flex items-center gap-2 border border-ink px-6 py-4 transition hover:border-accent hover:text-accent">Get in touch <ArrowUpRight size={14}/></a>
        </div>
      </div>
      <motion.div initial={{ opacity:0, scale:.95 }} animate={{ opacity:1, scale:1 }} transition={{ delay:.3, duration:.8 }} className="relative mx-auto aspect-square w-full max-w-md">
        <div className="absolute inset-0 border border-line" /><div className="absolute inset-8 border border-ink/30" />
        <motion.div className="absolute right-6 top-6 h-24 w-24 bg-accent" animate={{ rotate:[0,90,0] }} transition={{ duration:14, repeat:Infinity }} />
        <div className="absolute inset-0 flex items-center justify-center font-head text-[9rem] font-bold leading-none tracking-tighter mix-blend-multiply md:text-[11rem]" aria-hidden>SV</div>
        <p className="label absolute bottom-3 left-3 text-neutral-500">Index — 01 About · 02 Toolkit · 03 Work</p>
      </motion.div>
      <a href="#about" className="label absolute bottom-6 hidden text-neutral-500 lg:block">Scroll ↓</a>
    </section>);
}

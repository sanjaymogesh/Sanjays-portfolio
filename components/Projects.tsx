
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../lib/data";
import { Head, Reveal } from "./Sections";
import type { ReactNode } from "react";

function Visual({ kind, dark }: { kind: Project["kind"]; dark: boolean }) {
  const s = "#C6F135";
  const ln = dark ? "#ffffff55" : "#11111155";

  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={`${kind} project illustration`}
      className="h-full w-full"
      fill="none"
      strokeWidth="1"
    >
      {kind === "nav" && (
        <g stroke={ln}>
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M${i * 50} 0V300M0 ${i * 38}H400`} />
          ))}
          <motion.path
            d="M40 250 L40 160 L150 160 L150 90 L300 90 L300 40"
            stroke={s}
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />
          <circle cx="40" cy="250" r="6" fill={s} />
          <path
            d="M300 20a14 14 0 0 1 14 14c0 12-14 26-14 26s-14-14-14-26a14 14 0 0 1 14-14z"
            fill={s}
          />
        </g>
      )}

      {kind === "waste" && (
        <g stroke={ln}>
          <rect x="30" y="30" width="340" height="240" />
          <path d="M30 70H370" />
          {[60, 110, 90, 150].map((h, i) => (
            <motion.rect
              key={i}
              x={60 + i * 40}
              width="24"
              fill={s}
              stroke="none"
              initial={{ height: 0, y: 240 }}
              whileInView={{ height: h, y: 240 - h }}
              transition={{ delay: i * 0.1 }}
            />
          ))}
          <circle cx="290" cy="130" r="40" />
          <path d="M250 130H330M290 90V170" />
          <circle cx="290" cy="130" r="6" fill={s} />
          <path d="M230 230h30l10 10h50" stroke={s} strokeWidth="2" />
        </g>
      )}

      {kind === "tank" && (
        <g stroke={ln}>
          <rect x="130" y="40" width="110" height="170" rx="6" />
          <path d="M130 70H240" strokeDasharray="3 4" />
          <motion.rect
            x="131"
            width="108"
            fill={s}
            fillOpacity=".35"
            stroke="none"
            initial={{ y: 160, height: 50 }}
            animate={{ y: [160, 90, 160], height: [50, 120, 50] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <rect x="20" y="60" width="70" height="40" stroke={s} />
          <text x="30" y="85" fontSize="11" fill={s} stroke="none">
            ESP32
          </text>
          <motion.circle
            cx="82"
            cy="68"
            r="4"
            fill={s}
            stroke="none"
            animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.25, 0.8] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <path d="M90 80H130M60 100V160H130" stroke={s} />
          <circle cx="60" cy="230" r="22" />
          <motion.path
            d="M48 230H72M60 218V242"
            stroke={s}
            strokeWidth="2"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{ originX: "60px", originY: "230px" }}
          />
          <path d="M82 230H190V210" stroke={s} />
          <text x="46" y="234" fontSize="10" fill={ln} stroke="none">
            PUMP
          </text>
          <rect x="280" y="100" width="90" height="60" />
          <text x="290" y="135" fontSize="11" fill={s} stroke="none">
            REMOTE
          </text>
          <motion.path
            d="M240 130H280"
            stroke={s}
            strokeWidth="2"
            strokeDasharray="5 5"
            animate={{ strokeDashoffset: [0, -20] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          />
        </g>
      )}
    </svg>
  );
}

const Link = ({
  href,
  children,
  dark,
}: {
  href: string;
  children: ReactNode;
  dark: boolean;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`label inline-flex items-center gap-1 border px-5 py-3 transition ${
      dark
        ? "border-white hover:bg-white hover:text-ink"
        : "border-ink hover:bg-accent hover:text-paper hover:border-accent"
    }`}
  >
    {children}
    <ArrowUpRight size={14} />
  </a>
);

function Flow() {
  return (
    <ol className="label mt-8 flex flex-wrap items-center gap-2 text-accent">
      {["Sensors", "ESP32", "Pump Control", "Water Tank Monitoring"].map(
        (t, i) => (
          <li key={t} className="flex items-center gap-2">
            <motion.span
              className="border border-accent px-3 py-2"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.6,
              }}
            >
              {t}
            </motion.span>
            {i < 3 && "→"}
          </li>
        )
      )}
    </ol>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-label="Projects">
      <div className="mx-auto max-w-7xl px-5 pt-24 md:px-10">
        <Head n="03 / SELECTED WORK" title="SELECTED WORK." />
      </div>

      {projects.map((p: Project) => (
        <article
          key={p.n}
          className={`${
            p.dark ? "bg-ink text-paper" : "bg-paper"
          } border-t ${p.dark ? "border-ink" : "border-line"}`}
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-10 lg:grid-cols-2">
            <Reveal>
              <p className="font-head text-[clamp(5rem,14vw,11rem)] font-bold leading-none tracking-tighter text-accent/90">
                {p.n}
              </p>

              {p.category && (
                <p className="label mt-2 text-neutral-500">{p.category}</p>
              )}

              <h3 className="mt-4 font-head text-3xl font-bold leading-tight md:text-4xl">
                {p.title}
              </h3>

              {p.subtitle && (
                <p className="label mt-2 text-accent">{p.subtitle}</p>
              )}

              {p.role && (
                <p className="label mt-3 text-sm opacity-70">
                  <span className="text-accent">ROLE / </span>
                  {p.role}
                </p>
              )}

              <p className="mt-6 text-sm opacity-80">
                <b className="label">Problem — </b>
                {p.problem}
              </p>

              <p className="mt-3 text-sm opacity-80">
                <b className="label">Solution — </b>
                {p.solution}
              </p>

              <ul className="mt-6 divide-y divide-current/10 border-y border-current/20 text-sm">
                {[...p.features, ...(p.extra ?? [])].map((f) => (
                  <li key={f} className="py-2">
                    {f}
                  </li>
                ))}
              </ul>

              {p.tech.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="label border border-current/30 px-3 py-1"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              {p.kind === "tank" && <Flow />}

              <div className="mt-8 flex flex-wrap gap-3">
                {p.kind === "tank" || p.kind === "waste" ? (
                  <Link
                    href={
                      p.kind === "tank"
                        ? "/Project%203.pdf"
                        : "/Thooimai_Thozhan_Screenshots_Reversed.pdf"
                    }
                    dark={p.dark}
                  >
                    VIEW PDF
                  </Link>
                ) : (
                  <Link
                    href={
                      p.n === "01"
                        ? "https://github.com/sanjaymogesh"
                        : p.github
                    }
                    dark={p.dark}
                  >
                    GitHub
                  </Link>
                )}
              </div>
            </Reveal>

            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className={`aspect-[4/3] self-center border p-4 ${
                p.dark ? "border-white/20" : "border-line bg-white"
              }`}
            >
              <Visual kind={p.kind} dark={p.dark} />
            </motion.div>
          </div>
        </article>
      ))}
    </section>
  );
}

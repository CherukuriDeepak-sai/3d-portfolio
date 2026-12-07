import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiPlus } from "react-icons/fi";
import { certs, faqs, projects, site } from "../content";
import { ProjectVisual } from "./ProjectVisual";

function Heart() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="absolute -right-2 -top-3 h-6 w-6 rotate-12 text-pink-500">
      <path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.2C.8 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3 1.7-1.8 3.2-3 5.3-3 3.7 0 5.9 3.8 4.3 7.3C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

function Star() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="absolute -left-3 top-1/2 h-7 w-7 -translate-y-1/2 -rotate-12 text-yellow-400">
      <path fill="currentColor" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" />
    </svg>
  );
}

const burst = [
  { x: -170, y: -150, r: -10 },
  { x: 150, y: -170, r: 8 },
  { x: -190, y: 110, r: 6 },
  { x: 170, y: 90, r: -7 },
  { x: -10, y: 210, r: 3 },
];

function Burst() {
  const tiles = [
    ...projects.map((p) => <ProjectVisual key={p.id} kind={p.visual} />),
    ...certs.slice(3, 5).map((c) => (
      <div
        key={c.title}
        className="grid h-full place-items-center font-mono text-3xl font-bold"
        style={{ background: c.bg, color: c.ink ?? "#fff" }}
      >
        {c.glyph}
      </div>
    )),
  ];

  return (
    <div aria-hidden className="relative mx-auto hidden h-[520px] w-[420px] lg:block">
      <div className="absolute left-1/2 top-1/2 h-72 w-56 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-heat">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(0,0,0,.28)_0_2px,transparent_2px_7px)]" />
        <span className="absolute inset-0 grid place-items-center font-mono text-8xl font-bold text-black/80">DS</span>
      </div>
      {burst.map((b, i) => (
        <motion.div
          key={i}
          initial={{ x: 0, y: 0, rotate: 0, scale: 0.4, opacity: 0 }}
          whileInView={{ x: b.x, y: b.y, rotate: b.r, scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.1 + i * 0.07 }}
          className="absolute left-1/2 top-1/2 -ml-[72px] -mt-[88px] h-44 w-36 overflow-hidden rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.6)] ring-4 ring-white/10"
        >
          {tiles[i]}
        </motion.div>
      ))}
    </div>
  );
}

export function Conversation() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="contact" className="px-4 py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-mono text-[clamp(2rem,5vw,3.6rem)] font-bold leading-tight">Start a conversation</h2>
        <p className="mt-4 text-lg leading-relaxed">
          Hiring for a placement, building internal tools, or working on AI governance? I'd like to hear about it.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold ring-1 ring-white/80 transition-colors hover:bg-white hover:text-black"
          >
            <FiLinkedin /> LinkedIn
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold ring-1 ring-white/80 transition-colors hover:bg-white hover:text-black"
          >
            <FiGithub /> GitHub
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold transition-colors hover:bg-[#1f63d6]"
          >
            <FiMail /> Email me
          </a>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <ul className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="relative rounded-[1.75rem] bg-panel px-6 py-4 text-left text-[17px] transition-colors hover:bg-[#26262a]"
                  >
                    {i === 0 && <Heart />}
                    {i === faqs.length - 1 && <Star />}
                    {f.q}
                  </button>
                  <motion.span
                    aria-hidden
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-white/60 ring-1 ring-white/40"
                  >
                    <FiPlus size={14} />
                  </motion.span>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      id={`faq-${i}`}
                      initial={{ opacity: 0, height: 0, y: -8 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="ml-10 mt-2 w-fit max-w-md overflow-hidden rounded-[1.75rem] rounded-tr-md bg-accent px-6 py-4 text-[16px] leading-relaxed"
                    >
                      {f.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
        <Burst />
      </div>

      <footer className="mx-auto mt-28 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/55">
        <p>© 2026 {site.name}</p>
        <a href={`mailto:${site.email}`} className="hover:text-white">
          {site.email}
        </a>
      </footer>
    </section>
  );
}

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import { projects, type Project } from "../content";
import { ProjectVisual } from "./ProjectVisual";

function Details({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        layoutId={`card-${project.id}`}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-panel p-5 ring-1 ring-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-48 overflow-hidden rounded-2xl">
          <ProjectVisual kind={project.visual} />
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 id="project-title" className="text-2xl font-semibold">
              {project.title}
            </h3>
            <p className="text-sm text-white/60">{project.when}</p>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close project details"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20"
          >
            <FiX />
          </button>
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-white/85">
          {project.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs">
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="px-4 py-28">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="font-mono text-[clamp(2rem,5vw,3.6rem)] font-bold leading-tight">Things I've built</h2>
        <p className="mt-3 text-lg">Three projects across AI, deep learning and cloud architecture.</p>
        <p className="mt-1 text-sm text-white/60">Open any card for the full write-up.</p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-3 md:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            layoutId={`card-${p.id}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex min-w-0 flex-col rounded-3xl bg-panel p-5"
          >
            <div className="h-36 overflow-hidden rounded-2xl">
              <ProjectVisual kind={p.visual} />
            </div>
            <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-white/80">{p.summary}</p>
            <button
              onClick={() => setOpen(p)}
              className="mt-4 self-start text-sm font-medium underline underline-offset-4 hover:text-accent"
            >
              View details
            </button>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>{open && <Details project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

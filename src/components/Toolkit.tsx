import { motion } from "framer-motion";
import { useState } from "react";
import { toolkit } from "../content";
import { WarpGrid } from "./WarpGrid";

const tints = ["#2f7bf5", "#f26b1d", "#3ecf8e", "#a78bfa", "#e11d48"];

export function Toolkit() {
  const [order, setOrder] = useState(toolkit.map((_, i) => i));
  const top = order[0];
  const next = () => setOrder(([first, ...rest]) => [...rest, first]);

  return (
    <section id="toolkit" className="relative overflow-hidden px-4 py-32">
      <WarpGrid />
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 className="font-mono text-[clamp(2rem,5vw,3.6rem)] font-bold leading-tight">Toolkit</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed">
            The tools I reach for, grouped by the kind of work. Technical skills from coursework and my internship,
            people skills from running a shop floor and representing a cohort.
          </p>
        </div>

        <div className="relative mx-auto h-[360px] w-full max-w-[300px]">
          {order.map((cat, pos) => {
            const t = toolkit[cat];
            return (
              <motion.div
                key={t.name}
                aria-hidden={pos !== 0}
                animate={{ x: pos * 14, y: pos * -4, rotate: pos * 4, scale: 1 - pos * 0.04, opacity: pos > 3 ? 0 : 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                style={{ zIndex: toolkit.length - pos, transformOrigin: "bottom left" }}
                className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl bg-panel ring-1 ring-white/10"
              >
                <div className="flex h-24 shrink-0 items-end gap-2 px-5 pb-3" style={{ background: tints[cat] }}>
                  <span className="font-mono text-5xl font-bold leading-none text-black/80">{t.items.length}</span>
                  <span className="pb-1 text-sm font-medium text-black/70">skills</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold">{t.name}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {t.items.map((s) => (
                      <li key={s} className="rounded-full bg-white/10 px-2.5 py-1 text-xs">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
          <button
            onClick={next}
            className="absolute -bottom-16 left-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-transform active:scale-95"
          >
            Next group
            <span className="ml-2 font-normal text-black/55">
              {top + 1} of {toolkit.length}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

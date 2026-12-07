import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { roles, site } from "../content";
import { LiquidPortrait } from "./LiquidPortrait";

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-4 pt-28">
      <h1 className="relative z-10 text-center text-[clamp(2.4rem,7vw,5rem)] font-semibold leading-[1.05] tracking-tight">
        <span className="sr-only">
          Hi, I'm {site.short}: {roles.join(", ")}.
        </span>
        <span aria-hidden className="block">
          Hi, I'm {site.short}
        </span>
        <span aria-hidden className="relative block h-[1.15em] overflow-hidden text-accent">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={roles[i]}
              className="block"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {roles[i]}
            </motion.span>
          </AnimatePresence>
        </span>
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative -mt-6 aspect-[3/4] w-full max-w-[560px]"
      >
        <LiquidPortrait />
      </motion.div>

      <p className="relative z-10 -mt-24 max-w-md text-center text-lg text-white/75">
        MSc Computer Science student in London, building with Python, AWS and deep learning.
      </p>
    </section>
  );
}

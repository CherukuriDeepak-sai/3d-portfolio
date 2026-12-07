import {
  AnimatePresence,
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import face from "../assets/hero-face.webp";
import masked from "../assets/hero-masked.webp";
import { roles, site } from "../content";
import { WarpGrid } from "./WarpGrid";

const HOVER_RADIUS = 170;

// Masked portrait on the bottom; the unmasked photo (aligned to the same frame) shows through a circle.
function Portrait() {
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const r = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 });
  const sy = useSpring(y, { stiffness: 260, damping: 28 });
  const mask = useMotionTemplate`radial-gradient(circle ${r}px at ${sx}px ${sy}px, #000 55%, transparent 100%)`;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (reduce) {
      r.set(10000);
      return;
    }
    if (hovering) return;
    // Idle: reveal from the centre and close again, so touch screens see the effect too.
    x.set(el.clientWidth / 2);
    y.set(el.clientHeight * 0.47);
    const full = el.clientHeight * 0.95;
    const loop = animate(r, [null, 0, full, full, 0], {
      duration: 6,
      times: [0, 0.2, 0.5, 0.78, 1],
      ease: "easeInOut",
      repeat: Infinity,
    });
    return () => loop.stop();
  }, [hovering, reduce, r, x, y]);

  const fromMouse = (e: PointerEvent) => e.pointerType === "mouse" || e.pointerType === "pen";
  const track = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={box}
      onPointerEnter={(e) => {
        if (!fromMouse(e) || reduce) return;
        track(e);
        sx.jump(x.get());
        sy.jump(y.get());
        setHovering(true);
        animate(r, HOVER_RADIUS, { type: "spring", stiffness: 180, damping: 22 });
      }}
      onPointerMove={(e) => fromMouse(e) && track(e)}
      onPointerLeave={(e) => fromMouse(e) && !reduce && setHovering(false)}
      className="portrait-fade relative h-full w-full"
    >
      <img
        src={masked}
        width={1086}
        height={1448}
        alt={`${site.name}, portrait`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <motion.img
        src={face}
        width={1086}
        height={1448}
        alt=""
        aria-hidden
        style={{ maskImage: mask, WebkitMaskImage: mask }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <WarpGrid cell={44} />
    </div>
  );
}

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen flex-col items-center overflow-hidden px-4 pt-28">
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
        <Portrait />
      </motion.div>

      <p className="relative z-10 -mt-24 max-w-md text-center text-lg text-white/75">
        MSc Computer Science student in London, building with Python, AWS and deep learning.
      </p>
    </section>
  );
}

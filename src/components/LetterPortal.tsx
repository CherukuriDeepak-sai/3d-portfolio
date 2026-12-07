import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type PointerEvent } from "react";
// A brightened copy of the hero photo; CSS filters would break the letter clipping in Chrome.
import fallback from "../assets/portal-default.webp";
import { site } from "../content";

// Drop src/assets/portal.(jpg|jpeg|png|webp) in to choose the photo seen through the letters.
const custom = Object.values(
  import.meta.glob<string>("../assets/portal.{jpg,jpeg,png,webp}", { eager: true, import: "default" }),
)[0];
const photo = custom ?? fallback;

// Huge letters act as windows onto a photo. Scrolling pans the photo up through the letters and
// grows them slightly; a mouse or pen nudges the photo the other way, so the letters feel like glass.
const word = site.short.split(" ")[0];

export function LetterPortal() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const panY = useTransform(scrollYProgress, [0, 1], still ? [40, 40] : [15, 70]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], still ? [1, 1, 1] : [0.86, 1, 1.04]);
  const mx = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 });
  const x = useTransform(mx, (v) => 50 - v * 12);
  const y = useTransform([panY, my], ([p, m]: number[]) => p - m * 8);
  const backgroundPosition = useMotionTemplate`${x}% ${y}%`;

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || still) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section aria-label={`${site.short}`} className="relative overflow-hidden py-16 sm:py-24">
      <div ref={ref} onPointerMove={move} onPointerLeave={reset} className="mx-auto max-w-[1600px] px-2">
        <motion.div style={{ scale }} className="relative">
          <motion.p
            aria-hidden
            style={{ backgroundImage: `url(${photo})`, backgroundPosition }}
            className="portal-size portal-text select-none text-center"
          >
            {word}
          </motion.p>
          {/* A faint white copy on top, blended with "screen", lifts the darkest parts of the photo so
              every letter stays readable against the black page. */}
          <p aria-hidden className="portal-size pointer-events-none absolute inset-0 select-none text-center text-white/[0.16] mix-blend-screen">
            {word}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

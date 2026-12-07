import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { journey, type Stop } from "../content";

const SPREAD = 190; // gap between fanned cards on wide screens
const CARD = 288;

function FanCard({
  stop,
  offset,
  gap,
  spread,
  lifted,
  onLift,
  onTap,
  z,
}: {
  stop: Stop;
  offset: number;
  gap: number;
  spread: MotionValue<number>;
  lifted: boolean;
  onLift: (on: boolean) => void;
  onTap: () => void;
  z: number;
}) {
  const x = useTransform(spread, (s) => offset * gap * s);
  const rotate = useTransform(spread, (s) => offset * 7 * s);
  const y = useTransform(spread, (s) => Math.abs(offset) * 14 * s);

  return (
    <motion.div style={{ x, rotate, y, zIndex: lifted ? 50 : z }} className="absolute left-1/2 top-8 -ml-36 h-80 w-72">
      <motion.article
        tabIndex={0}
        onHoverStart={() => onLift(true)}
        onHoverEnd={() => onLift(false)}
        // Touch screens have no hover, so a tap lifts the card and a second tap (or a tap elsewhere) drops it.
        onTap={(e) => (e as PointerEvent).pointerType !== "mouse" && onTap()}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && onLift(true)}
        onBlur={() => onLift(false)}
        animate={lifted ? { y: -48, rotate: -offset * 7, scale: 1.06 } : { y: 0, rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        data-fan-card
        className="h-full w-full cursor-pointer rounded-3xl bg-[#232326] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
      >
        <Body stop={stop} />
      </motion.article>
    </motion.div>
  );
}

function Body({ stop }: { stop: Stop }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="text-lg font-bold leading-tight" style={{ color: stop.color }}>
          {stop.org}
        </p>
        <p className="shrink-0 text-right text-xs text-white/60">{stop.when}</p>
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug">{stop.role}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/70">{stop.text}</p>
    </>
  );
}

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const [lifted, setLifted] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const spread = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const mid = (journey.length - 1) / 2;
  const [gap, setGap] = useState(SPREAD);

  // Narrow the fan so the outer cards stay on screen at iPad widths (1024px and up).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setGap(Math.min(SPREAD, (el.clientWidth - CARD - 112) / (2 * mid))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [mid]);

  // A tap outside the fan drops a lifted card.
  useEffect(() => {
    if (lifted === null) return;
    const drop = (e: globalThis.PointerEvent) =>
      !(e.target as Element).closest?.("[data-fan-card]") && setLifted(null);
    document.addEventListener("pointerdown", drop);
    return () => document.removeEventListener("pointerdown", drop);
  }, [lifted]);

  return (
    <section id="journey" className="overflow-hidden px-4 py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-mono text-[clamp(2rem,5vw,3.6rem)] font-bold leading-tight">My journey</h2>
        <p className="mt-4 text-lg leading-relaxed">
          From a computer applications degree in Tirupati to an MSc in London, with Python development, retail
          operations and student representation along the way.{" "}
          <strong className="font-semibold">I like work where technical and organisational skills both count.</strong>
        </p>
        <p className="mt-2 hidden text-sm text-white/60 lg:block">Hover or tap a card to bring it forward.</p>
      </div>

      <div ref={ref} className="relative mx-auto mt-10 hidden h-[460px] max-w-6xl lg:block">
        {journey.map((stop, i) => (
          <FanCard
            key={stop.org + stop.role}
            stop={stop}
            offset={i - mid}
            gap={gap}
            spread={spread}
            z={10 + i}
            lifted={lifted === i}
            onLift={(on) => setLifted((cur) => (on ? i : cur === i ? null : cur))}
            onTap={() => setLifted((cur) => (cur === i ? null : i))}
          />
        ))}
      </div>

      <ol className="mx-auto mt-10 grid max-w-md gap-4 lg:hidden">
        {journey.map((stop, i) => (
          <motion.li
            key={stop.org + stop.role}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-[#232326] p-6 ring-1 ring-white/10"
          >
            <Body stop={stop} />
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

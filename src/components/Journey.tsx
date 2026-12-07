import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiBookOpen, FiBriefcase, FiCamera, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { gallery, journey, type Snapshot, type Stop } from "../content";

const SPREAD = 250; // gap between fanned cards on wide screens (narrowed on smaller ones)
const CARD = 288;

// Any image in src/assets/journey/ whose name matches a snapshot's `photo` replaces its placeholder.
const photos = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>("../assets/journey/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" }),
  ).map(([path, url]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), url]),
);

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
      <h4 className="mt-3 text-lg font-semibold leading-snug">{stop.role}</h4>
      <p className="mt-2 text-sm leading-relaxed text-white/70">{stop.text}</p>
    </>
  );
}

// One labelled fan of cards (large screens) or a stacked list (small screens).
function Group({ title, icon: Icon, stops }: { title: string; icon: typeof FiBookOpen; stops: Stop[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lifted, setLifted] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const spread = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const mid = (stops.length - 1) / 2;
  const [gap, setGap] = useState(SPREAD);

  // Narrow the fan so the outer cards stay on screen at iPad widths (1024px and up).
  useEffect(() => {
    const el = ref.current;
    if (!el || mid === 0) return;
    const ro = new ResizeObserver(() => setGap(Math.min(SPREAD, (el.clientWidth - CARD - 112) / (2 * mid))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [mid]);

  // A tap outside this fan drops a lifted card.
  useEffect(() => {
    if (lifted === null) return;
    const drop = (e: globalThis.PointerEvent) =>
      !ref.current?.contains(e.target as Node) && setLifted(null);
    document.addEventListener("pointerdown", drop);
    return () => document.removeEventListener("pointerdown", drop);
  }, [lifted]);

  return (
    <div className="mt-16">
      <h3 className="flex items-center justify-center gap-3 font-mono text-2xl font-bold">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
          <Icon size={18} />
        </span>
        {title}
      </h3>

      <div ref={ref} className="relative mx-auto hidden h-[420px] max-w-6xl lg:block">
        {stops.map((stop, i) => (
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

      <ol className="mx-auto mt-6 grid max-w-md gap-4 lg:hidden">
        {stops.map((stop, i) => (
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
    </div>
  );
}

function PhotoCard({ snap, i }: { snap: Snapshot; i: number }) {
  const src = photos[snap.photo];
  const tilt = [-4, 3, -2, 5, -3, 2, -5, 4][i % 8];

  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, y: -10, scale: 1.05 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", stiffness: 200, damping: 18, delay: (i % 4) * 0.05 }}
      className="w-44 shrink-0 snap-center rounded-2xl bg-white p-2 pb-3 text-black shadow-[0_20px_40px_rgba(0,0,0,0.55)] sm:w-48"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl">
        {src ? (
          <img src={src} alt={snap.caption} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div
            aria-hidden
            className="flex h-full w-full flex-col justify-between p-3"
            style={{ background: `linear-gradient(150deg, ${snap.color}, #111 115%)` }}
          >
            <FiCamera className="text-white/70" size={18} />
            <div>
              <p className="font-mono text-4xl font-bold leading-none text-white/90">{snap.year}</p>
              <p className="mt-1 text-xs font-medium leading-tight text-white/80">{snap.place}</p>
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-2 px-1">
        <p className="text-[13px] font-semibold leading-snug">{snap.caption}</p>
        <p className="text-[11px] text-black/55">
          {snap.place} · {snap.year}
        </p>
      </figcaption>
    </motion.figure>
  );
}

function Gallery() {
  const strip = useRef<HTMLUListElement>(null);
  const scroll = (dir: number) => strip.current?.scrollBy({ left: dir * 420, behavior: "smooth" });

  return (
    <div className="mt-20">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-2">
        <div>
          <h3 className="flex items-center gap-3 font-mono text-2xl font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
              <FiCamera size={18} />
            </span>
            Snapshots
          </h3>
          <p className="mt-2 text-sm text-white/60">Moments from Tirupati to London. Swipe or scroll sideways.</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button
            onClick={() => scroll(-1)}
            aria-label="Previous photos"
            className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/40 transition-colors hover:bg-white hover:text-black"
          >
            <FiChevronLeft />
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Next photos"
            className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/40 transition-colors hover:bg-white hover:text-black"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>

      <ul
        ref={strip}
        tabIndex={0}
        aria-label="Journey photos"
        className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-[max(1rem,calc((100vw-72rem)/2))] pb-10 pt-6"
      >
        {gallery.map((snap, i) => (
          <li key={snap.photo} className="shrink-0">
            <PhotoCard snap={snap} i={i} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Journey() {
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

      <Group title="Education" icon={FiBookOpen} stops={journey.filter((s) => s.kind === "education")} />
      <Group title="Work experience" icon={FiBriefcase} stops={journey.filter((s) => s.kind === "work")} />
      <Gallery />
    </section>
  );
}

import { AnimatePresence, animate, motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import fallback from "../assets/portal-default.webp";
import { site } from "../content";

// Drop src/assets/portal.(jpg|jpeg|png|webp) in to choose the photo seen through the letters.
const custom = Object.values(
  import.meta.glob<string>("../assets/portal.{jpg,jpeg,png,webp}", { eager: true, import: "default" }),
)[0];
const photo = custom ?? fallback;
const word = site.short.split(" ")[0].toUpperCase();
const FONT = "Anton, Impact, sans-serif";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Opening screen: the name in huge letters with a photo inside them. The photo then fades so the
// letters become windows onto the site underneath, and the camera flies through one letter into it.
export function Intro() {
  // Skip the intro when the page opens on a section link such as #projects.
  const [show, setShow] = useState(() => !window.location.hash);
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  const [ready, setReady] = useState(false);
  const textRef = useRef<SVGTextElement>(null);
  const origin = useRef({ x: size.w / 2, y: size.h / 2 });
  const skipped = useRef(false);
  // Where the photo sits: about 1.5x the word's width, centred on the face, so every letter gets
  // part of the picture even on wide screens.
  const [art, setArt] = useState({ x: 0, y: 0, w: size.w, h: size.w * (1448 / 1086) });

  const zoom = useMotionValue(1);
  const ox = useMotionValue(size.w / 2);
  const oy = useMotionValue(size.h / 2);
  const transform = useMotionTemplate`translate(${ox} ${oy}) scale(${zoom}) translate(-${ox} -${oy})`;
  const lettersIn = useMotionValue(0); // photo-filled letters fading in
  const cover = useMotionValue(1); // black + photo inside the letters; 0 = the site shows through
  const panY = useMotionValue(-0.12 * size.h); // photo offset in px, slides down through the letters
  const photoShift = useMotionTemplate`translate(0 ${panY})`;

  // SVG transform attributes are written directly as the values change (Framer Motion only animates
  // CSS transforms on SVG, which can't scale a mask about an arbitrary point reliably).
  const wordG = useRef<SVGGElement>(null);
  const image = useRef<SVGImageElement>(null);
  useLayoutEffect(() => {
    const apply = () => {
      const t = transform.get();
      wordG.current?.setAttribute("transform", t);
      image.current?.setAttribute("transform", photoShift.get());
    };
    apply();
    const offs = [transform.on("change", apply), photoShift.on("change", apply)];
    return () => offs.forEach((off) => off());
  });
  const fade = useMotionValue(1);

  const fontSize = Math.min(size.w * 0.3, size.h * 0.55);

  useEffect(() => {
    if (!show) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    // Draw the letters only once the font has loaded, so they don't jump from a fallback face.
    let live = true;
    Promise.race([document.fonts.load(`400 100px Anton`), wait(1500)]).then(() => live && setReady(true));
    return () => {
      live = false;
      html.style.overflow = prev;
      window.removeEventListener("resize", onResize);
    };
  }, [show]);

  // Fly through the stem of "P" (or the middle letter): a point well inside a solid stroke, so the
  // letter grows until it covers the whole screen.
  useLayoutEffect(() => {
    const t = textRef.current;
    if (!ready || !t) return;
    const i = word.indexOf("P") >= 0 ? word.indexOf("P") : Math.floor(word.length / 2);
    const box = t.getExtentOfChar(i);
    origin.current = { x: box.x + box.width * 0.2, y: box.y + box.height * 0.72 };
    const all = t.getBBox();
    const aw = all.width * 1.1;
    const ah = aw * (1448 / 1086);
    setArt({ x: all.x + all.width / 2 - aw / 2, y: all.y + all.height / 2 - ah * 0.36, w: aw, h: ah });
    ox.set(origin.current.x);
    oy.set(origin.current.y);
  }, [ready, size, ox, oy]);

  useEffect(() => {
    if (!show || !ready) return;
    let live = true;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    (async () => {
      if (still) {
        lettersIn.set(1);
        await wait(1400);
        if (!live || skipped.current) return;
        await animate(fade, 0, { duration: 0.5 });
        if (live) setShow(false);
        return;
      }
      animate(lettersIn, 1, { duration: 0.7, ease: "easeOut" });
      animate(panY, [-0.12 * window.innerHeight, 0.1 * window.innerHeight], { duration: 2.4, ease: [0.25, 0.1, 0.25, 1] });
      await wait(1500);
      if (!live || skipped.current) return;
      await animate(cover, 0, { duration: 0.6, ease: "easeInOut" });
      if (!live || skipped.current) return;
      await wait(150);
      // The last stretch of the flight cross-fades into the site.
      animate(fade, 0, { delay: 0.85, duration: 0.4, ease: "easeIn" });
      await animate(zoom, 120, { duration: 1.25, ease: [0.7, 0, 0.84, 0] });
      if (live) setShow(false);
    })();
    return () => {
      live = false;
    };
  }, [show, ready, lettersIn, panY, cover, zoom, fade]);

  const skip = async () => {
    if (skipped.current) return;
    skipped.current = true;
    await animate(fade, 0, { duration: 0.35 });
    setShow(false);
  };

  useEffect(() => {
    if (!show) return;
    const onKey = () => skip();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const { w, h } = size;
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          role="dialog"
          aria-label={`${site.name}: intro`}
          style={{ opacity: fade }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          onClick={skip}
          className="fixed inset-0 z-[100] cursor-pointer"
        >
          <svg width={w} height={h} className="absolute inset-0 block" aria-hidden>
            <defs>
              {/* The word is drawn once and reused by both masks, so the holes and the photo line up. */}
              <g id="intro-word" ref={wordG}>
                {ready && (
                  <text
                    ref={textRef}
                    x={w / 2}
                    y={h / 2}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontFamily={FONT}
                    fontSize={fontSize}
                    letterSpacing={fontSize * 0.06}
                  >
                    {word}
                  </text>
                )}
              </g>
              <mask id="intro-holes" maskUnits="userSpaceOnUse" x={0} y={0} width={w} height={h}>
                <rect width={w} height={h} fill="#fff" />
                <use href="#intro-word" fill="#000" />
              </mask>
              <mask id="intro-fill" maskUnits="userSpaceOnUse" x={0} y={0} width={w} height={h}>
                <use href="#intro-word" fill="#fff" />
              </mask>
            </defs>

            {/* Black everywhere except the letters. */}
            <rect width={w} height={h} fill="#000" mask="url(#intro-holes)" />

            {/* Inside the letters: black, then the photo on top; both fade to reveal the site. */}
            <g mask="url(#intro-fill)">
              <motion.g style={{ opacity: cover }}>
                <rect width={w} height={h} fill="#000" />
                <motion.g style={{ opacity: lettersIn }}>
                  <image
                    ref={image}
                    href={photo}
                    x={art.x}
                    y={art.y}
                    width={art.w}
                    height={art.h}
                    preserveAspectRatio="xMidYMid slice"
                  />
                  {/* Faint white keeps dark parts of the photo readable as letters. */}
                  <rect width={w} height={h} fill="#fff" opacity={0.14} />
                </motion.g>
              </motion.g>
            </g>
          </svg>

          <button
            onClick={(e) => {
              e.stopPropagation();
              skip();
            }}
            className="absolute bottom-6 right-6 rounded-full px-4 py-2 text-sm text-white/70 ring-1 ring-white/30 transition-colors hover:bg-white hover:text-black"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

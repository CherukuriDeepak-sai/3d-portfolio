import { animate, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import face from "../assets/hero-face.webp";
import masked from "../assets/hero-masked.webp";
import { site } from "../content";

const HOVER_RADIUS = 125;
const MASK_SCALE = 0.25; // metaball field is computed at quarter resolution, then smoothed up
const LOW = 110; // field alpha where the liquid edge starts
const HIGH = 150; // ...and where it is fully solid

type Drop = { x: number; y: number; r: number; vy: number; life: number };

// The masked photo sits underneath; the unmasked photo is painted through a gooey metaball mask
// built from a wobbling head blob at the cursor plus a trail of drops that drip and shrink.
export function LiquidPortrait() {
  const box = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0, inside: false });
  const radius = useMotionValue(0);
  const reduce = useReducedMotion();
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || hovering) return;
    // With reduced motion only the self-playing loop stops; the hover reveal answers the visitor, so it stays.
    if (reduce) {
      const settle = animate(radius, 0, { duration: 0.35 });
      return () => settle.stop();
    }
    // Idle: the liquid swells from the centre to show the face, then drains away.
    const full = el.clientHeight * 0.75;
    const loop = animate(radius, [null, 0, full, full, 0], {
      duration: 6.5,
      times: [0, 0.2, 0.5, 0.78, 1],
      ease: "easeInOut",
      repeat: Infinity,
    });
    return () => loop.stop();
  }, [hovering, reduce, radius]);

  useEffect(() => {
    const el = box.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    const ctx = canvas.getContext("2d");
    const field = document.createElement("canvas");
    const fctx = field.getContext("2d", { willReadFrequently: true });
    if (!ctx || !fctx) return;

    const img = new Image();
    img.src = face;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    const head = { x: 0, y: 0 };
    const drops: Drop[] = [];
    let spawnedAt = { x: -1e4, y: -1e4 };

    const resize = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      field.width = Math.ceil(w * MASK_SCALE);
      field.height = Math.ceil(h * MASK_SCALE);
      head.x = w / 2;
      head.y = h * 0.47;
    };

    // Radial falloff to zero at 2r; summed fields cross the threshold at roughly r for a lone blob.
    const blob = (x: number, y: number, r: number) => {
      if (r < 1) return;
      const cx = x * MASK_SCALE;
      const cy = y * MASK_SCALE;
      const reach = 2 * r * MASK_SCALE;
      const g = fctx.createRadialGradient(cx, cy, 0, cx, cy, reach);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      fctx.fillStyle = g;
      fctx.beginPath();
      fctx.arc(cx, cy, reach, 0, Math.PI * 2);
      fctx.fill();
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible || !img.complete) return;

      const t = now / 1000;
      const p = pointer.current;
      const R = radius.get();
      head.x += ((p.inside ? p.x : w / 2) - head.x) * 0.2;
      head.y += ((p.inside ? p.y : h * 0.47) - head.y) * 0.2;

      if (p.inside && Math.hypot(head.x - spawnedAt.x, head.y - spawnedAt.y) > 9) {
        drops.push({ x: head.x, y: head.y, r: R * (0.42 + Math.random() * 0.2), vy: 0, life: 1 });
        spawnedAt = { x: head.x, y: head.y };
        if (drops.length > 48) drops.shift();
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      if (R < 1 && drops.length === 0) return;

      fctx.globalCompositeOperation = "source-over";
      fctx.clearRect(0, 0, field.width, field.height);
      fctx.globalCompositeOperation = "lighter";
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.life -= dt * 0.85;
        d.vy += dt * 70;
        d.y += d.vy * dt;
        if (d.life <= 0) drops.splice(i, 1);
        else blob(d.x, d.y, d.r * d.life);
      }
      blob(head.x, head.y, R * 0.7);
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 + t * 0.7;
        const dist = R * 0.34 * (0.55 + 0.45 * Math.sin(t * 1.9 + i * 1.7));
        blob(head.x + Math.cos(a) * dist, head.y + Math.sin(a) * dist, R * 0.48);
      }

      const data = fctx.getImageData(0, 0, field.width, field.height);
      const px = data.data;
      for (let i = 3; i < px.length; i += 4) {
        const a = px[i];
        px[i - 3] = px[i - 2] = px[i - 1] = 255;
        px[i] = a <= LOW ? 0 : a >= HIGH ? 255 : ((a - LOW) / (HIGH - LOW)) * 255;
      }
      fctx.putImageData(data, 0, 0);

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(field, 0, 0, field.width, field.height, 0, 0, field.width / MASK_SCALE, field.height / MASK_SCALE);
      ctx.globalCompositeOperation = "source-in";
      ctx.drawImage(img, 0, 0, w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [radius]);

  const fromMouse = (e: PointerEvent) => e.pointerType === "mouse" || e.pointerType === "pen";
  const track = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointer.current.x = e.clientX - rect.left;
    pointer.current.y = e.clientY - rect.top;
  };

  return (
    <div
      ref={box}
      onPointerEnter={(e) => {
        if (!fromMouse(e)) return;
        track(e);
        pointer.current.inside = true;
        setHovering(true);
        animate(radius, HOVER_RADIUS, { type: "spring", stiffness: 160, damping: 18 });
      }}
      onPointerMove={(e) => fromMouse(e) && track(e)}
      onPointerLeave={(e) => {
        if (!fromMouse(e)) return;
        pointer.current.inside = false;
        setHovering(false);
      }}
      className="portrait-fade relative h-full w-full"
    >
      <img
        src={masked}
        width={1086}
        height={1448}
        alt={`${site.name}, portrait`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
    </div>
  );
}

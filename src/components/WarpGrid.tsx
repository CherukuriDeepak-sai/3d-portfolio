import { useEffect, useRef } from "react";

const RADIUS = 170;
const PUSH = 30;

// Grid lines bend away from the pointer; drawn on canvas so it stays cheap at full-section size.
export function WarpGrid({ className = "", cell = 56 }: { className?: string; cell?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let target: { x: number; y: number } | null = null;
    let cur: { x: number; y: number } | null = null;
    const step = cell / 4;

    const warp = (x: number, y: number): [number, number] => {
      if (!cur) return [x, y];
      const dx = x - cur.x;
      const dy = y - cur.y;
      const d = Math.hypot(dx, dy);
      if (d > RADIUS || d === 0) return [x, y];
      const f = (1 - d / RADIUS) ** 2 * PUSH;
      return [x + (dx / d) * f, y + (dy / d) * f];
    };

    const stroke = (style: string | CanvasGradient, width: number) => {
      ctx.strokeStyle = style;
      ctx.lineWidth = width;
      ctx.beginPath();
      for (let y = 0; y <= h; y += cell) {
        for (let x = 0; x <= w + step; x += step) {
          const [px, py] = warp(x, y);
          if (x === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
      for (let x = 0; x <= w; x += cell) {
        for (let y = 0; y <= h + step; y += step) {
          const [px, py] = warp(x, y);
          if (y === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      stroke("rgba(255,255,255,0.07)", 1);
      if (cur) {
        const g = ctx.createRadialGradient(cur.x, cur.y, 0, cur.x, cur.y, RADIUS);
        g.addColorStop(0, "rgba(47,123,245,0.95)");
        g.addColorStop(1, "rgba(47,123,245,0)");
        stroke(g, 1.4);
      }
    };

    const tick = () => {
      raf = 0;
      if (!target || !cur) return draw();
      cur.x += (target.x - cur.x) * 0.18;
      cur.y += (target.y - cur.y) * 0.18;
      draw();
      if (Math.hypot(target.x - cur.x, target.y - cur.y) > 0.5) raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const onMove = (e: PointerEvent) => {
      if (still) return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) {
        if (target) {
          target = cur = null;
          draw();
        }
        return;
      }
      target = { x, y };
      if (!cur) cur = { x, y };
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [cell]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}

import { motion } from "framer-motion";
import type { Visual } from "../content";

function Recipe() {
  return (
    <div className="flex h-full items-center justify-center gap-3 bg-gradient-to-br from-amber-300 via-orange-400 to-rose-500 p-4">
      <div className="relative grid h-24 w-24 place-items-center rounded-2xl bg-white/90 shadow-lg">
        <div className="h-16 w-16 rounded-full border-[6px] border-stone-200 bg-[conic-gradient(#16a34a_0_25%,#f59e0b_0_45%,#dc2626_0_70%,#fde68a_0)]" />
        <span className="absolute -bottom-2 rounded-full bg-black px-2 py-0.5 text-[10px] text-white">photo</span>
      </div>
      <svg width="28" height="14" viewBox="0 0 28 14" aria-hidden className="text-black/70">
        <path d="M0 7h24M19 1l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
      <div className="w-32 rounded-2xl bg-black/85 p-3 text-[10px] leading-tight text-white shadow-lg">
        <p className="font-semibold">Step 2 of 6</p>
        <p className="mt-1 text-white/70">Toast the spices for 30 seconds</p>
        <div className="mt-2 flex gap-1">
          <span className="rounded-full bg-emerald-500/90 px-1.5 py-0.5">nut-free</span>
          <span className="rounded-full bg-white/20 px-1.5 py-0.5">voice</span>
        </div>
      </div>
    </div>
  );
}

const models = [
  { name: "ResNet50", acc: 99.81 },
  { name: "DenseNet121", acc: 99.14 },
  { name: "Custom CNN", acc: 83.8 },
];

function Classifier() {
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 bg-[#0c1a3a] px-5">
      {models.map((m, i) => (
        <div key={m.name} className="text-[11px] text-white/80">
          <div className="mb-1 flex justify-between">
            <span>{m.name}</span>
            <span className="font-mono">{m.acc.toFixed(2)}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={{ width: 0 }}
              whileInView={{ width: `${m.acc}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.9, ease: "easeOut" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

const nodes = [
  { id: "S3", x: 22, y: 26 },
  { id: "Lambda", x: 50, y: 22 },
  { id: "RDS", x: 78, y: 26 },
  { id: "EC2", x: 50, y: 62 },
  { id: "IAM", x: 18, y: 76 },
  { id: "CloudWatch", x: 82, y: 76 },
];

function Aws() {
  return (
    <div className="relative h-full bg-[#141a24]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect x="6" y="10" width="88" height="80" rx="4" fill="none" stroke="#ff9900" strokeDasharray="2 2" strokeWidth="0.5" />
        {nodes.slice(0, 3).map((n) => (
          <line key={n.id} x1={n.x} y1={n.y} x2="50" y2="62" stroke="rgba(255,255,255,.25)" strokeWidth="0.5" />
        ))}
        <line x1="50" y1="62" x2="18" y2="76" stroke="rgba(255,255,255,.25)" strokeWidth="0.5" />
        <line x1="50" y1="62" x2="82" y2="76" stroke="rgba(255,255,255,.25)" strokeWidth="0.5" />
      </svg>
      <span className="absolute left-[8%] top-[4%] text-[9px] text-[#ff9900]">VPC</span>
      {nodes.map((n) => (
        <span
          key={n.id}
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] text-white ring-1 ring-white/20"
        >
          {n.id}
        </span>
      ))}
    </div>
  );
}

export function ProjectVisual({ kind }: { kind: Visual }) {
  if (kind === "recipe") return <Recipe />;
  if (kind === "classifier") return <Classifier />;
  return <Aws />;
}

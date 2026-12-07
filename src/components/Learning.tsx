import { motion } from "framer-motion";
import { useRef } from "react";
import { FiGithub } from "react-icons/fi";
import { certs, site, type Cert } from "../content";

// Scattered positions (percent of the section) for large screens; extra cards are status widgets.
const spots = [
  { l: 3, t: 6, r: -8 },
  { l: 19, t: 1, r: 9 },
  { l: 39, t: 4, r: -4 },
  { l: 62, t: 2, r: 7 },
  { l: 81, t: 9, r: -9 },
  { l: 2, t: 60, r: 8 },
  { l: 80, t: 58, r: -6 },
];

const widgets = [
  { title: "Studying", body: "MSc Computer Science, University of East London", l: 17, t: 80, r: -3 },
  { title: "Building", body: "Recipe Genie, an AI recipe app, with a team of four", l: 60, t: 82, r: 4 },
];

function CertCard({ cert }: { cert: Cert }) {
  return (
    <div className="w-48 rounded-3xl bg-white p-2 text-black shadow-[0_20px_40px_rgba(0,0,0,0.55)]">
      <div
        className="grid h-28 place-items-center rounded-2xl font-mono text-4xl font-bold"
        style={{ background: cert.bg, color: cert.ink ?? "#fff" }}
      >
        {cert.glyph}
      </div>
      <p className="mt-2 px-1 text-xs text-black/55">{cert.issuer}</p>
      <p className="px-1 pb-1 text-sm font-semibold leading-snug">{cert.title}</p>
    </div>
  );
}

function Widget({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex w-72 items-center gap-3 rounded-2xl bg-[#26262a] p-3 shadow-[0_20px_40px_rgba(0,0,0,0.55)] ring-1 ring-white/10">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent font-mono text-sm font-bold">
        DS
      </span>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs leading-snug text-white/65">{body}</p>
      </div>
    </div>
  );
}

export function Learning() {
  const area = useRef<HTMLDivElement>(null);

  const heading = (
    <div className="relative z-10 mx-auto max-w-xl text-center">
      <h2 className="relative inline-block font-mono text-[clamp(3rem,9vw,6rem)] font-bold leading-none">
        <span
          aria-hidden
          className="absolute -top-[0.55em] left-[18%] -rotate-6 font-script text-[0.75em] font-normal text-white"
        >
          Always
        </span>
        <span className="sr-only">Always </span>Learning
      </h2>
      <p className="mt-6 text-lg">Certificates I've earned alongside my degree. Drag the cards around.</p>
      <a
        href={site.github}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold ring-1 ring-white/80 transition-colors hover:bg-white hover:text-black"
      >
        <FiGithub /> See my GitHub
      </a>
    </div>
  );

  return (
    <section id="learning" className="grid-bg relative overflow-hidden px-4 py-28">
      <div ref={area} className="relative mx-auto hidden h-[880px] max-w-[1400px] lg:block">
        {certs.map((c, i) => (
          <motion.div
            key={c.title}
            drag
            dragConstraints={area}
            dragElastic={0.15}
            whileDrag={{ scale: 1.06, zIndex: 40 }}
            initial={{ opacity: 0, scale: 0.6, rotate: spots[i].r * 3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: spots[i].r }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 140, damping: 16, delay: i * 0.06 }}
            style={{ left: `${spots[i].l}%`, top: `${spots[i].t}%` }}
            className="absolute cursor-grab active:cursor-grabbing"
          >
            <CertCard cert={c} />
          </motion.div>
        ))}
        {widgets.map((w, i) => (
          <motion.div
            key={w.title}
            drag
            dragConstraints={area}
            dragElastic={0.15}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0, rotate: w.r }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.4 + i * 0.1 }}
            style={{ left: `${w.l}%`, top: `${w.t}%` }}
            className="absolute cursor-grab active:cursor-grabbing"
          >
            <Widget title={w.title} body={w.body} />
          </motion.div>
        ))}
        <div className="absolute inset-x-0 top-[40%]">{heading}</div>
      </div>

      <div className="lg:hidden">
        {heading}
        <div className="mt-12 flex flex-wrap justify-center gap-5">
          {certs.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: spots[i].r / 2 }}
              viewport={{ once: true }}
            >
              <CertCard cert={c} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

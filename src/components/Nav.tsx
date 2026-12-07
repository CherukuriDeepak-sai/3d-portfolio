import { useEffect, useState } from "react";
import { FiAward, FiBriefcase, FiFolder, FiHome, FiMessageCircle, FiZap } from "react-icons/fi";
import { site } from "../content";

const items = [
  { id: "home", label: "Home", icon: FiHome },
  { id: "projects", label: "Projects", icon: FiFolder },
  { id: "journey", label: "Journey", icon: FiBriefcase },
  { id: "learning", label: "Certifications", icon: FiAward },
  { id: "toolkit", label: "Toolkit", icon: FiZap },
  { id: "contact", label: "Contact", icon: FiMessageCircle },
];

export function Nav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="fixed left-1/2 top-4 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-2xl bg-panel/90 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.7)] ring-1 ring-white/10 backdrop-blur">
        <a href="#home" className="flex items-center gap-2 rounded-xl py-1 pl-1 pr-2 text-sm font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-white font-mono text-[11px] font-bold text-black">
            DS
          </span>
          <span className="hidden sm:inline">{site.short}</span>
        </a>
        <span aria-hidden className="mx-1 h-5 w-0.5 rounded bg-white/80" />
        {items.map(({ id, label, icon: Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={active === id ? "location" : undefined}
            className={`group relative grid h-9 w-9 place-items-center rounded-xl transition-colors ${
              active === id ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon size={18} />
            <span className="pointer-events-none absolute top-full mt-2 whitespace-nowrap rounded-md bg-white px-2 py-1 text-xs font-medium text-black opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {label}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}

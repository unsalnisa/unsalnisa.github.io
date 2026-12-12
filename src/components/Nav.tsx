import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Magnetic from "./Magnetic";
import { goToSection } from "../router";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "expertise", label: "Expertise" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

function useLocalTime() {
  const fmt = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 15000); return () => clearInterval(id); }, []);
  return t;
}

export default function Nav({ onHome, night = false }: { onHome: boolean; night?: boolean }) {
  const [active, setActive] = useState<string>("");
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const time = useLocalTime();

  useEffect(() => {
    setHover(null);
    if (!onHome) { setActive(""); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [onHome]);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const go = (id: string) => { setOpen(false); goToSection(id); };
  const indicator = hover ?? (onHome ? active : null);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color] duration-500 ${
          open ? "border-b border-transparent text-paper" : night ? "border-b border-parch/15 bg-night/80 text-parch backdrop-blur-md" : scrolled || !onHome ? "border-b border-line/70 bg-paper/75 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <Magnetic strength={0.25}>
            <a href="#top" onClick={(e) => { e.preventDefault(); if (onHome) window.scrollTo({ top: 0, behavior: "smooth" }); else window.location.hash = ""; }}
              className="font-display text-2xl leading-none tracking-tight" data-cursor-label="HOME">
              Nisa <em className="italic">Ünsal</em><span className="text-coral">.</span>
            </a>
          </Magnetic>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="relative flex items-center gap-1" onPointerLeave={() => setHover(null)}>
              {links.map((l) => (
                <li key={l.id}>
                  <Magnetic strength={0.2}>
                    <a
                      href={`#${l.id}`}
                      onClick={(e) => { e.preventDefault(); go(l.id); }}
                      onPointerEnter={() => setHover(l.id)}
                      aria-current={active === l.id ? "true" : undefined}
                      className={`relative block px-4 py-2 text-sm transition-colors ${indicator === l.id ? (night ? "text-night" : "text-paper") : night ? "text-parch/80" : "text-ink/80"}`}
                    >
                      {indicator === l.id && (
                        <motion.span layoutId="nav-pill" className={`absolute inset-0 -z-10 rounded-full ${night ? "bg-parch" : "bg-ink"}`}
                          transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                      )}
                      {l.label}
                    </a>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-mint" /></span>
            <span lang="tr" className="label text-mute">Türkiye · {time}</span>
          </div>

          <button className="label rounded-full border border-ink/20 px-4 py-2 md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 text-paper md:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="space-y-2">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); go(l.id); }} className="flex items-baseline gap-4 font-display text-6xl">
                    <span className="label text-moss">0{i + 1}</span>{l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p lang="tr" className="label text-paper/50">Türkiye · {time}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

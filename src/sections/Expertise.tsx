import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { expertise } from "../data/site";
import { useFinePointer } from "../hooks/useMedia";

export default function Expertise() {
  const [active, setActive] = useState<string>(expertise[0].key);
  const fine = useFinePointer();
  const current = expertise.find((c) => c.key === active)!;

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
      <div className="label mb-16 flex items-center gap-4 text-mute">
        <span>( 03 )</span><span className="h-px w-16 bg-line" /><span id="expertise-title">What I explore</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <ul>
          {expertise.map((cat, i) => {
            const on = active === cat.key;
            return (
              <li key={cat.key} className="border-b border-line">
                <button
                  type="button"
                  onPointerEnter={() => fine && setActive(cat.key)}
                  onFocus={() => setActive(cat.key)}
                  onClick={() => setActive(cat.key)}
                  aria-expanded={on}
                  className="group flex w-full items-baseline gap-5 py-4 text-left md:py-5"
                >
                  <span className="label w-8 text-mute">0{i + 1}</span>
                  <span
                    className={`font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-[1.02] tracking-tight transition-all duration-500 ${
                      on ? "italic" : "text-ink/20 group-hover:text-ink/50"
                    }`}
                    style={on ? { color: cat.color } : undefined}
                  >
                    {cat.label}
                  </span>
                </button>
                {/* On small screens the items sit right under their category */}
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.ul className="flex flex-wrap gap-2 overflow-hidden pb-6 pl-13 lg:hidden"
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      {cat.items.map((s) => <li key={s} className="rounded-full px-3 py-1 text-sm text-white" style={{ background: cat.color }}>{s}</li>)}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <div className="relative hidden lg:block" aria-live="polite">
          <div className="sticky top-32">
            <AnimatePresence mode="wait">
              <motion.ul key={active} className="space-y-1">
                {current.items.map((s, i) => (
                  <motion.li
                    key={s}
                    className="clip-y"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  >
                    <motion.span
                      className="group/skill flex items-center gap-4 font-display text-4xl leading-tight xl:text-5xl"
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                    >
                      <span className="h-px w-0 transition-all duration-500 group-hover/skill:w-10" style={{ background: current.color }} />
                      <span className="transition-colors duration-300 group-hover/skill:italic group-hover/skill:[color:var(--c)]" style={{ "--c": current.color } as React.CSSProperties}>{s}</span>
                    </motion.span>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
            <p className="label mt-10 text-mute">Only tools I've actually shipped with.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

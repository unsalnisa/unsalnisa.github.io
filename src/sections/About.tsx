import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SplitText from "../components/SplitText";
import Reveal from "../components/Reveal";
import { thinking } from "../data/site";

// Each step of the thinking list morphs a single shape into a new form.
const shapes = [
  { borderRadius: "50%", rotate: 0, scale: 1, background: "#F03172" },           // observe: an open eye / circle
  { borderRadius: "50% 50% 10% 50%", rotate: 45, scale: 1.05, background: "#FFAE00" }, // imagine: a drop of an idea
  { borderRadius: "8%", rotate: 12, scale: 0.92, background: "#273287" },       // develop: a solid block
  { borderRadius: "38% 62% 55% 45% / 45% 40% 60% 55%", rotate: -8, scale: 1, background: "#E990A2" }, // refine: organic
];

export default function About() {
  const [active, setActive] = useState(0);

  return (
    <section id="about" className="relative mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
      <div className="label mb-16 flex items-center gap-4 text-mute">
        <span>( 01 )</span><span className="h-px w-16 bg-line" /><span>How I think</span>
      </div>

      <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.95] tracking-tight" data-cursor="text">
            <SplitText text="I don't just build interfaces." inView stagger={0.015} />
            <span className="block italic"><SplitText text="I think about experiences." inView delay={0.3} stagger={0.015} colors={["#F03172", "#FFAE00", "#273287"]} /></span>
          </h2>

          <div className="relative mt-14 hidden h-56 w-56 lg:block" aria-hidden>
            <motion.div className="absolute inset-0" animate={shapes[active]} transition={{ type: "spring", stiffness: 120, damping: 16 }} />
            <AnimatePresence mode="wait">
              <motion.span key={active} className="label absolute -right-24 bottom-4 text-mute"
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                {thinking[active].n} — {thinking[active].title}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div>
          <Reveal>
            <p className="text-xl leading-relaxed text-ink/85 md:text-2xl">
              I'm studying Software Engineering at Adana Alparslan Türkeş Science and Technology University, in a 100% English curriculum.
              I like the moment where engineering and design stop being separate jobs.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-mute">
              A good algorithm is invisible if the interface around it is confusing, and a beautiful screen is useless if it doesn't work.
              So I design in Figma, build with React and TypeScript, and reach for machine learning when it makes a product genuinely smarter —
              not just to say it does.
            </p>
          </Reveal>

          <ol className="mt-16 border-t border-line" onPointerLeave={() => undefined}>
            {thinking.map((t, i) => {
              const on = active === i;
              return (
                <li key={t.n} className="border-b border-line">
                  <button
                    type="button"
                    className="group flex w-full items-start gap-6 py-6 text-left"
                    onPointerEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    data-cursor="link"
                  >
                    <span className="label mt-3 transition-colors" style={{ color: on ? shapes[i].background : "#66677F" }}>{t.n}</span>
                    <span className="flex-1">
                      <span className={`block font-display text-4xl transition-all duration-500 md:text-5xl ${on ? "translate-x-3 italic" : "text-ink/60"}`} style={on ? { color: shapes[i].background } : undefined}>
                        {t.title}
                      </span>
                      <motion.span
                        className="block overflow-hidden text-mute"
                        initial={false}
                        animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <span className="block max-w-md pt-3 pl-3">{t.text}</span>
                      </motion.span>
                    </span>
                    <motion.span className="mt-3 text-xl" animate={{ rotate: on ? 45 : 0 }} aria-hidden>+</motion.span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

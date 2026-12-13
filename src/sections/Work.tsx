import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import DermWorld from "./DermWorld";
import BitLoreWorld from "./BitLoreWorld";
import LabWorld from "./LabWorld";
import Reveal from "../components/Reveal";
import { otherWork, projects } from "../data/projects";

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["4%", reduce ? "4%" : "-22%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-18%", reduce ? "-18%" : "6%"]);
  const [derm, bit, lab] = projects;

  return (
    <section id="work" aria-labelledby="work-title" className="relative pb-10">
      <div ref={ref} className="overflow-hidden py-16 md:py-24">
        <div className="label mx-auto mb-10 flex max-w-[1440px] items-center gap-4 px-5 text-mute md:px-10">
          <span>( 02 )</span><span className="h-px w-16 bg-line" /><span>Selected work · 3 worlds</span>
        </div>
        <h2 id="work-title" className="sr-only">Selected work</h2>
        <motion.div aria-hidden style={{ x: x1 }} className="whitespace-nowrap font-display text-[clamp(4rem,13vw,13rem)] leading-[0.9] tracking-tight">
          Selected <em className="text-coral">work</em> — Selected <em className="text-sky">work</em>
        </motion.div>
        <motion.div aria-hidden style={{ x: x2 }} className="whitespace-nowrap font-display text-[clamp(4rem,13vw,13rem)] italic leading-[0.9] tracking-tight text-transparent [-webkit-text-stroke:1.5px_#E990A2]">
          Project worlds · Project worlds · Project worlds
        </motion.div>
      </div>

      <DermWorld project={derm} />
      <BitLoreWorld project={bit} />
      <LabWorld project={lab} />

      <div className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10">
        <p className="label mb-6 text-mute">Also explored</p>
        <ul className="border-t border-line">
          {otherWork.map((w, i) => {
            const inner = (
              <>
                <span className="label w-10 text-mute">0{i + 4}</span>
                <span className="flex-1">
                  <span className="block font-display text-3xl transition-transform duration-500 group-hover:translate-x-3 md:text-5xl">{w.name}</span>
                  <span className="mt-2 block max-w-2xl text-mute">{w.text}</span>
                </span>
                <span className="label hidden text-mute md:block">{w.tag}</span>
                {w.href && <span className="text-2xl transition-transform duration-500 group-hover:-rotate-45">→</span>}
              </>
            );
            return (
              <Reveal as="li" key={w.name} delay={i * 0.08} className="border-b border-line">
                {w.href ? (
                  <a href={w.href} target="_blank" rel="noopener" data-cursor-label="GITHUB" className="group flex items-start gap-6 py-8">{inner}</a>
                ) : (
                  <div className="group flex items-start gap-6 py-8">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
